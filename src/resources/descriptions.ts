/**
 * Descriptions resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type {
  DescriptionSummary,
  DescriptionDetail,
  DescriptionCreate,
  DescriptionUpdate,
  PaginatedData,
  ConditionSummary,
  AssetDetail,
} from '../types';
import { PaginatedResponse, AsyncPaginator } from '../pagination';
import { BaseResource } from './base';

export interface ListDescriptionsOptions {
  limit?: number;
  skip?: number;
  repository?: string;
  level?: string;
  parent?: string;
  sector?: string;
  sort?: string;
  sortDirection?: string;
}

export interface PaginateDescriptionsOptions {
  pageSize?: number;
  maxPages?: number;
  repository?: string;
  level?: string;
  parent?: string;
  sector?: string;
}

export class DescriptionsResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * List descriptions with pagination.
   */
  async list(options: ListDescriptionsOptions = {}): Promise<PaginatedResponse<DescriptionSummary>> {
    const params = {
      limit: Math.min(options.limit ?? 10, 100),
      skip: options.skip ?? 0,
      repository: options.repository,
      level: options.level,
      parent: options.parent,
      sector: options.sector,
      sort: options.sort ?? 'updated',
      sort_direction: options.sortDirection ?? 'desc',
    };

    const data = await this.request<PaginatedData<DescriptionSummary>>('/descriptions', { params });
    return this.buildPaginatedResponse(data);
  }

  /**
   * Get a description by slug.
   */
  async get(slug: string, full = true): Promise<DescriptionDetail> {
    const params = { full: full ? '1' : '0' };
    return this.request<DescriptionDetail>(`/descriptions/${slug}`, { params });
  }

  /**
   * Create a new description.
   */
  async create(data: DescriptionCreate): Promise<DescriptionDetail> {
    return this.request<DescriptionDetail>('/descriptions', {
      method: 'POST',
      data,
    });
  }

  /**
   * Update a description.
   */
  async update(slug: string, data: DescriptionUpdate): Promise<DescriptionDetail> {
    return this.request<DescriptionDetail>(`/descriptions/${slug}`, {
      method: 'PUT',
      data,
    });
  }

  /**
   * Delete a description.
   */
  async delete(slug: string): Promise<{ deleted: boolean }> {
    return this.request<{ deleted: boolean }>(`/descriptions/${slug}`, {
      method: 'DELETE',
    });
  }

  /**
   * Create a paginator for listing descriptions.
   */
  paginate(options: PaginateDescriptionsOptions = {}): AsyncPaginator<DescriptionSummary> {
    return this.paginate<DescriptionSummary>('/descriptions', options);
  }

  /**
   * Get condition assessments for a description.
   */
  async getConditions(slug: string): Promise<ConditionSummary[]> {
    return this.request<ConditionSummary[]>(`/descriptions/${slug}/conditions`);
  }

  /**
   * Get the heritage asset for a description.
   */
  async getAsset(slug: string): Promise<AssetDetail> {
    return this.request<AssetDetail>(`/descriptions/${slug}/asset`);
  }
}
