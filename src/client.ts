/**
 * AtoM API Client
 *
 * Main client class for interacting with the AtoM REST API.
 */

import { AtomAPIError, AtomAuthError, AtomNotFoundError, AtomRateLimitError } from './errors';
import type {
  AtomClientConfig,
  Description,
  Authority,
  Repository,
  DigitalObject,
  Taxonomy,
  Term,
  SearchResult,
  PaginatedResponse,
  RequestOptions,
  ListOptions,
  SearchOptions,
} from './types';

/**
 * AtoM API Client
 *
 * @example
 * ```typescript
 * const client = new AtomClient({
 *   baseUrl: 'https://atom.example.com',
 *   apiKey: 'your-api-key'
 * });
 *
 * const descriptions = await client.descriptions.list({ limit: 10 });
 * ```
 */
export class AtomClient {
  private readonly baseUrl: string;
  private readonly apiKey?: string;
  private readonly timeout: number;
  private readonly headers: Record<string, string>;
  private readonly fetchImpl: typeof fetch;

  /** Resource for Information Objects / Archival Descriptions */
  public readonly descriptions: DescriptionsResource;
  /** Resource for Authority Records */
  public readonly authorities: AuthoritiesResource;
  /** Resource for Repositories */
  public readonly repositories: RepositoriesResource;
  /** Resource for Taxonomies */
  public readonly taxonomies: TaxonomiesResource;
  /** Resource for Digital Objects */
  public readonly digitalObjects: DigitalObjectsResource;

  constructor(config: AtomClientConfig) {
    this.baseUrl = config.baseUrl.replace(/\/$/, '');
    this.apiKey = config.apiKey;
    this.timeout = config.timeout ?? 30000;
    this.fetchImpl = config.fetch ?? globalThis.fetch;

    this.headers = {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'User-Agent': '@archiveheritagegroup/atom-client/1.0.0',
      ...config.headers,
    };

    if (this.apiKey) {
      this.headers['X-API-Key'] = this.apiKey;
    }

    // Initialize resources
    this.descriptions = new DescriptionsResource(this);
    this.authorities = new AuthoritiesResource(this);
    this.repositories = new RepositoriesResource(this);
    this.taxonomies = new TaxonomiesResource(this);
    this.digitalObjects = new DigitalObjectsResource(this);
  }

  /**
   * Make an HTTP request to the API
   */
  async request<T>(
    method: string,
    path: string,
    options: RequestOptions = {}
  ): Promise<T> {
    const url = new URL(path, this.baseUrl);

    // Add query parameters
    if (options.params) {
      for (const [key, value] of Object.entries(options.params)) {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      }
    }

    // Create abort controller for timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await this.fetchImpl(url.toString(), {
        method,
        headers: { ...this.headers, ...options.headers },
        body: options.body ? JSON.stringify(options.body) : undefined,
        signal: options.signal ?? controller.signal,
      });

      clearTimeout(timeoutId);

      // Handle error responses
      if (!response.ok) {
        await this.handleErrorResponse(response, path);
      }

      // Parse JSON response
      const contentType = response.headers.get('content-type');
      if (contentType?.includes('application/json')) {
        return await response.json();
      }

      return undefined as T;
    } catch (error) {
      clearTimeout(timeoutId);

      if (error instanceof AtomAPIError) {
        throw error;
      }

      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new AtomAPIError('Request timed out', 408);
        }
        throw new AtomAPIError(`Request failed: ${error.message}`);
      }

      throw new AtomAPIError('Unknown error occurred');
    }
  }

  private async handleErrorResponse(response: Response, path: string): Promise<never> {
    let errorMessage = `HTTP ${response.status}`;
    let errorData: unknown;

    try {
      errorData = await response.json();
      if (typeof errorData === 'object' && errorData !== null && 'message' in errorData) {
        errorMessage = (errorData as { message: string }).message;
      }
    } catch {
      errorMessage = response.statusText || errorMessage;
    }

    switch (response.status) {
      case 401:
        throw new AtomAuthError('Authentication failed. Check your API key.');
      case 403:
        throw new AtomAuthError('Access denied. Insufficient permissions.');
      case 404:
        throw new AtomNotFoundError(`Resource not found: ${path}`);
      case 429:
        const retryAfter = response.headers.get('Retry-After');
        throw new AtomRateLimitError(
          'Rate limit exceeded',
          retryAfter ? parseInt(retryAfter, 10) : undefined
        );
      default:
        throw new AtomAPIError(errorMessage, response.status, errorData);
    }
  }

  /** Make a GET request */
  get<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>('GET', path, options);
  }

  /** Make a POST request */
  post<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>('POST', path, { ...options, body });
  }

  /** Make a PUT request */
  put<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>('PUT', path, { ...options, body });
  }

  /** Make a PATCH request */
  patch<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>('PATCH', path, { ...options, body });
  }

  /** Make a DELETE request */
  delete<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>('DELETE', path, options);
  }

  /**
   * Search across all resources
   */
  async search(query: string, options: SearchOptions = {}): Promise<PaginatedResponse<SearchResult>> {
    const { limit = 10, offset = 0, entityType, ...filters } = options;
    return this.get<PaginatedResponse<SearchResult>>('/api/v2/search', {
      params: {
        q: query,
        type: entityType,
        limit,
        skip: offset,
        ...filters,
      },
    });
  }

  /**
   * Check API health status
   */
  async healthCheck(): Promise<{ status: string; version?: string }> {
    return this.get('/api/v2/health');
  }

  /**
   * Get AtoM version
   */
  async getVersion(): Promise<string> {
    const response = await this.get<{ version: string }>('/api/v2/version');
    return response.version;
  }
}

/**
 * Base class for API resources
 */
class BaseResource {
  constructor(protected readonly client: AtomClient) {}
}

/**
 * Descriptions Resource
 */
class DescriptionsResource extends BaseResource {
  async list(options: ListOptions = {}): Promise<PaginatedResponse<Description>> {
    const { limit = 10, offset = 0, sort, ...filters } = options;
    return this.client.get<PaginatedResponse<Description>>('/api/v2/descriptions', {
      params: { limit, skip: offset, sort, ...filters },
    });
  }

  async get(slugOrId: string, full = false): Promise<Description> {
    return this.client.get<Description>(`/api/v2/descriptions/${slugOrId}`, {
      params: full ? { full: 'true' } : undefined,
    });
  }

  async create(data: Partial<Description>): Promise<Description> {
    return this.client.post<Description>('/api/v2/descriptions', data);
  }

  async update(slugOrId: string, data: Partial<Description>): Promise<Description> {
    return this.client.put<Description>(`/api/v2/descriptions/${slugOrId}`, data);
  }

  async delete(slugOrId: string): Promise<void> {
    await this.client.delete(`/api/v2/descriptions/${slugOrId}`);
  }

  /**
   * Async generator for iterating over all descriptions
   */
  async *iterAll(batchSize = 100, options: ListOptions = {}): AsyncGenerator<Description> {
    let offset = 0;
    while (true) {
      const response = await this.list({ ...options, limit: batchSize, offset });
      for (const item of response.results) {
        yield item;
      }
      if (offset + response.results.length >= response.total) {
        break;
      }
      offset += batchSize;
    }
  }
}

/**
 * Authorities Resource
 */
class AuthoritiesResource extends BaseResource {
  async list(options: ListOptions = {}): Promise<PaginatedResponse<Authority>> {
    const { limit = 10, offset = 0, ...filters } = options;
    return this.client.get<PaginatedResponse<Authority>>('/api/v2/authorities', {
      params: { limit, skip: offset, ...filters },
    });
  }

  async get(slugOrId: string): Promise<Authority> {
    return this.client.get<Authority>(`/api/v2/authorities/${slugOrId}`);
  }

  async create(data: Partial<Authority>): Promise<Authority> {
    return this.client.post<Authority>('/api/v2/authorities', data);
  }

  async update(slugOrId: string, data: Partial<Authority>): Promise<Authority> {
    return this.client.put<Authority>(`/api/v2/authorities/${slugOrId}`, data);
  }

  async delete(slugOrId: string): Promise<void> {
    await this.client.delete(`/api/v2/authorities/${slugOrId}`);
  }
}

/**
 * Repositories Resource
 */
class RepositoriesResource extends BaseResource {
  async list(options: ListOptions = {}): Promise<PaginatedResponse<Repository>> {
    const { limit = 10, offset = 0, ...filters } = options;
    return this.client.get<PaginatedResponse<Repository>>('/api/v2/repositories', {
      params: { limit, skip: offset, ...filters },
    });
  }

  async get(slugOrId: string): Promise<Repository> {
    return this.client.get<Repository>(`/api/v2/repositories/${slugOrId}`);
  }
}

/**
 * Taxonomies Resource
 */
class TaxonomiesResource extends BaseResource {
  async list(options: ListOptions = {}): Promise<PaginatedResponse<Taxonomy>> {
    const { limit = 10, offset = 0 } = options;
    return this.client.get<PaginatedResponse<Taxonomy>>('/api/v2/taxonomies', {
      params: { limit, skip: offset },
    });
  }

  async get(slugOrId: string): Promise<Taxonomy> {
    return this.client.get<Taxonomy>(`/api/v2/taxonomies/${slugOrId}`);
  }

  async getTerms(taxonomySlug: string, limit = 100): Promise<Term[]> {
    const response = await this.client.get<PaginatedResponse<Term>>(
      `/api/v2/taxonomies/${taxonomySlug}/terms`,
      { params: { limit } }
    );
    return response.results;
  }
}

/**
 * Digital Objects Resource
 */
class DigitalObjectsResource extends BaseResource {
  async get(id: number): Promise<DigitalObject> {
    return this.client.get<DigitalObject>(`/api/v2/digital-objects/${id}`);
  }
}
