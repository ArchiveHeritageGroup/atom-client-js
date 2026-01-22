/**
 * Search resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type { SearchResult, SearchParams, PaginatedData } from '../types';
import { PaginatedResponse, AsyncPaginator } from '../pagination';
import { BaseResource } from './base';

export interface SearchOptions {
  query: string;
  entityType?: string;
  repository?: string;
  level?: string;
  sector?: string;
  dateFrom?: string;
  dateTo?: string;
  limit?: number;
  skip?: number;
}

export interface PaginateSearchOptions {
  query: string;
  pageSize?: number;
  maxPages?: number;
  entityType?: string;
  repository?: string;
  level?: string;
  sector?: string;
}

export class SearchResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * Search across the archive.
   */
  async search(options: SearchOptions): Promise<PaginatedResponse<SearchResult>> {
    const params = {
      q: options.query,
      type: options.entityType,
      repository: options.repository,
      level: options.level,
      sector: options.sector,
      date_from: options.dateFrom,
      date_to: options.dateTo,
      limit: Math.min(options.limit ?? 10, 100),
      skip: options.skip ?? 0,
    };

    const data = await this.request<PaginatedData<SearchResult>>('/search', { params });
    return this.buildPaginatedResponse(data);
  }

  /**
   * Search using POST method (for complex queries).
   */
  async searchPost(params: SearchParams): Promise<PaginatedResponse<SearchResult>> {
    const data = await this.request<PaginatedData<SearchResult>>('/search', {
      method: 'POST',
      data: params,
    });
    return this.buildPaginatedResponse(data);
  }

  /**
   * Create a paginator for search results.
   */
  paginate(options: PaginateSearchOptions): AsyncPaginator<SearchResult> {
    const { query, pageSize, maxPages, ...filters } = options;

    const fetchFunc = async (limit: number, skip: number): Promise<PaginatedResponse<SearchResult>> => {
      return this.search({
        query,
        ...filters,
        limit,
        skip,
      });
    };

    return new AsyncPaginator(fetchFunc, { pageSize, maxPages });
  }
}
