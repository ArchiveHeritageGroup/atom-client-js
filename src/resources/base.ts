/**
 * Base resource class for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type { PaginatedData } from '../types';
import { PaginatedResponse, AsyncPaginator, type PaginateOptions } from '../pagination';

export abstract class BaseResource {
  protected client: AtomClient;

  constructor(client: AtomClient) {
    this.client = client;
  }

  /**
   * Make a request through the client.
   */
  protected request<T>(
    path: string,
    options?: {
      method?: string;
      params?: Record<string, unknown>;
      data?: Record<string, unknown>;
      headers?: Record<string, string>;
    }
  ): Promise<T> {
    return this.client.request<T>(path, options);
  }

  /**
   * Build a PaginatedResponse from API response data.
   */
  protected buildPaginatedResponse<T>(data: PaginatedData<T>): PaginatedResponse<T> {
    return PaginatedResponse.fromResponse(data);
  }

  /**
   * Create an async paginator for a list endpoint.
   */
  protected paginate<T>(
    path: string,
    options: PaginateOptions & Record<string, unknown> = {}
  ): AsyncPaginator<T> {
    const { pageSize, maxPages, ...params } = options;

    const fetchFunc = async (limit: number, skip: number): Promise<PaginatedResponse<T>> => {
      const data = await this.request<PaginatedData<T>>(path, {
        params: { limit, skip, ...params },
      });
      return this.buildPaginatedResponse(data);
    };

    return new AsyncPaginator(fetchFunc, { pageSize, maxPages });
  }
}
