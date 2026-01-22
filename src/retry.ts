/**
 * Retry logic with exponential backoff for the AtoM AHG SDK.
 */

import type { RetryConfig } from './types';
import { AtomAPIError, AtomRateLimitError, AtomServerError, AtomNetworkError, AtomTimeoutError } from './errors';
import { DEFAULT_RETRY_CONFIG } from './config';

/**
 * Calculate the delay before the next retry attempt.
 */
export function calculateDelay(
  attempt: number,
  config: Required<RetryConfig>,
  retryAfter?: number
): number {
  if (retryAfter !== undefined) {
    return Math.min(retryAfter * 1000, config.maxDelay);
  }

  // Exponential backoff with jitter
  const delay = config.baseDelay * Math.pow(config.exponentialBase, attempt);
  const jitter = delay * (0.5 + Math.random() * 0.5);

  return Math.min(jitter, config.maxDelay);
}

/**
 * Determine if a request should be retried.
 */
export function shouldRetry(
  error: Error,
  attempt: number,
  config: Required<RetryConfig>
): boolean {
  if (attempt >= config.maxRetries) {
    return false;
  }

  // Always retry on network errors and timeouts
  if (error instanceof AtomNetworkError || error instanceof AtomTimeoutError) {
    return true;
  }

  // Retry on rate limit errors
  if (error instanceof AtomRateLimitError) {
    return true;
  }

  // Retry on specific server errors
  if (error instanceof AtomServerError) {
    return config.retryOnStatus.includes(error.statusCode ?? 500);
  }

  // Retry on specific status codes from generic API errors
  if (error instanceof AtomAPIError && error.statusCode) {
    return config.retryOnStatus.includes(error.statusCode);
  }

  return false;
}

/**
 * Get retry-after value from an error.
 */
export function getRetryAfter(error: Error): number | undefined {
  if (error instanceof AtomRateLimitError) {
    return error.retryAfter;
  }
  return undefined;
}

/**
 * Sleep for a specified duration.
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Execute a function with retry logic.
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  config: RetryConfig = {}
): Promise<T> {
  const fullConfig: Required<RetryConfig> = {
    ...DEFAULT_RETRY_CONFIG,
    ...config,
  };

  let lastError: Error | undefined;

  for (let attempt = 0; attempt <= fullConfig.maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      if (!(error instanceof Error)) {
        throw error;
      }

      lastError = error;

      if (!shouldRetry(error, attempt, fullConfig)) {
        throw error;
      }

      const retryAfter = getRetryAfter(error);
      const delay = calculateDelay(attempt, fullConfig, retryAfter);

      await sleep(delay);
    }
  }

  throw lastError || new Error('Retry loop exited unexpectedly');
}
