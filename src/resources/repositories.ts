/**
 * Repositories resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type { RepositorySummary, PaginatedData } from '../types';
import { PaginatedResponse, AsyncPaginator } from '../pagination';
import { BaseResource } from './base';

export interface ListRepositoriesOptions {
  limit?: number;
  skip?: number;
}

export interface PaginateRepositoriesOptions {
  pageSize?: number;
  maxPages?: number;
}

export class RepositoriesResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * List repositories with pagination.
   */
  async list(options: ListRepositoriesOptions = {}): Promise<PaginatedResponse<RepositorySummary>> {
    const params = {
      limit: Math.min(options.limit ?? 10, 100),
      skip: options.skip ?? 0,
    };

    const data = await this.request<PaginatedData<RepositorySummary>>('/repositories', { params });
    return this.buildPaginatedResponse(data);
  }

  /**
   * Create a paginator for listing repositories.
   */
  paginate(options: PaginateRepositoriesOptions = {}): AsyncPaginator<RepositorySummary> {
    return this.paginate<RepositorySummary>('/repositories', options);
  }
}
