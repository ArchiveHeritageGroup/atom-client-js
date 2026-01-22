/**
 * AtoM SDK Error Classes
 */

/**
 * Base error class for all AtoM SDK errors
 */
export class AtomError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'AtomError';
    Object.setPrototypeOf(this, AtomError.prototype);
  }
}

/**
 * Error for API communication failures
 */
export class AtomAPIError extends AtomError {
  public readonly statusCode?: number;
  public readonly response?: unknown;

  constructor(message: string, statusCode?: number, response?: unknown) {
    super(message);
    this.name = 'AtomAPIError';
    this.statusCode = statusCode;
    this.response = response;
    Object.setPrototypeOf(this, AtomAPIError.prototype);
  }
}

/**
 * Error for authentication/authorization failures
 */
export class AtomAuthError extends AtomError {
  constructor(message: string = 'Authentication failed') {
    super(message);
    this.name = 'AtomAuthError';
    Object.setPrototypeOf(this, AtomAuthError.prototype);
  }
}

/**
 * Error when a resource is not found (404)
 */
export class AtomNotFoundError extends AtomError {
  constructor(message: string = 'Resource not found') {
    super(message);
    this.name = 'AtomNotFoundError';
    Object.setPrototypeOf(this, AtomNotFoundError.prototype);
  }
}

/**
 * Error for validation failures
 */
export class AtomValidationError extends AtomError {
  public readonly errors?: Record<string, string[]>;

  constructor(message: string, errors?: Record<string, string[]>) {
    super(message);
    this.name = 'AtomValidationError';
    this.errors = errors;
    Object.setPrototypeOf(this, AtomValidationError.prototype);
  }
}

/**
 * Error when rate limit is exceeded
 */
export class AtomRateLimitError extends AtomAPIError {
  public readonly retryAfter?: number;

  constructor(message: string = 'Rate limit exceeded', retryAfter?: number) {
    super(message, 429);
    this.name = 'AtomRateLimitError';
    this.retryAfter = retryAfter;
    Object.setPrototypeOf(this, AtomRateLimitError.prototype);
  }
}
