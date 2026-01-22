/**
 * Configuration classes for the AtoM AHG SDK.
 */

import type { ClientConfig, RetryConfig } from './types';

export const DEFAULT_RETRY_CONFIG: Required<RetryConfig> = {
  maxRetries: 3,
  retryOnStatus: [429, 500, 502, 503, 504],
  baseDelay: 1000,
  maxDelay: 60000,
  exponentialBase: 2,
};

export const DEFAULT_CLIENT_CONFIG: Required<Omit<ClientConfig, 'baseUrl' | 'apiKey' | 'bearerToken'>> & { baseUrl: string } = {
  baseUrl: '',
  timeout: 30000,
  culture: 'en',
  retry: DEFAULT_RETRY_CONFIG,
  headers: {},
};

/**
 * Normalize and validate client configuration.
 */
export function normalizeConfig(config: ClientConfig): Required<ClientConfig> {
  const normalized: Required<ClientConfig> = {
    baseUrl: config.baseUrl.replace(/\/$/, ''),
    apiKey: config.apiKey,
    bearerToken: config.bearerToken,
    timeout: config.timeout ?? DEFAULT_CLIENT_CONFIG.timeout,
    culture: config.culture ?? DEFAULT_CLIENT_CONFIG.culture,
    retry: {
      ...DEFAULT_RETRY_CONFIG,
      ...config.retry,
    },
    headers: {
      ...DEFAULT_CLIENT_CONFIG.headers,
      ...config.headers,
    },
  };

  return normalized;
}

/**
 * Get the API v2 base URL.
 */
export function getApiBaseUrl(baseUrl: string): string {
  return `${baseUrl}/api/v2`;
}
