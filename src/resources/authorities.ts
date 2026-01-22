/**
 * Authorities resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type { AuthoritySummary, AuthorityDetail, PaginatedData } from '../types';
import { PaginatedResponse, AsyncPaginator } from '../pagination';
import { BaseResource } from './base';

export interface ListAuthoritiesOptions {
  limit?: number;
  skip?: number;
  entityType?: string;
}

export interface PaginateAuthoritiesOptions {
  pageSize?: number;
  maxPages?: number;
  entityType?: string;
}

export class AuthoritiesResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * List authority records with pagination.
   */
  async list(options: ListAuthoritiesOptions = {}): Promise<PaginatedResponse<AuthoritySummary>> {
    const params = {
      limit: Math.min(options.limit ?? 10, 100),
      skip: options.skip ?? 0,
      entity_type: options.entityType,
    };

    const data = await this.request<PaginatedData<AuthoritySummary>>('/authorities', { params });
    return this.buildPaginatedResponse(data);
  }

  /**
   * Get an authority record by slug.
   */
  async get(slug: string): Promise<AuthorityDetail> {
    return this.request<AuthorityDetail>(`/authorities/${slug}`);
  }

  /**
   * Create a paginator for listing authorities.
   */
  paginate(options: PaginateAuthoritiesOptions = {}): AsyncPaginator<AuthoritySummary> {
    return this.paginate<AuthoritySummary>('/authorities', {
      ...options,
      entity_type: options.entityType,
    });
  }
}
