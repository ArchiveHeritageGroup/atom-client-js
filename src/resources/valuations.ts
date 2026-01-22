/**
 * Valuations resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type { Valuation, ValuationCreate, PaginatedData } from '../types';
import { PaginatedResponse, AsyncPaginator } from '../pagination';
import { BaseResource } from './base';

export interface ListValuationsOptions {
  limit?: number;
  skip?: number;
  assetId?: number;
}

export interface PaginateValuationsOptions {
  pageSize?: number;
  maxPages?: number;
  assetId?: number;
}

export class ValuationsResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * List valuations with pagination.
   */
  async list(options: ListValuationsOptions = {}): Promise<PaginatedResponse<Valuation>> {
    const params = {
      limit: Math.min(options.limit ?? 10, 100),
      skip: options.skip ?? 0,
      asset_id: options.assetId,
    };

    const data = await this.request<PaginatedData<Valuation>>('/valuations', { params });
    return this.buildPaginatedResponse(data);
  }

  /**
   * Create a new valuation record.
   */
  async create(data: ValuationCreate): Promise<Valuation> {
    return this.request<Valuation>('/valuations', {
      method: 'POST',
      data,
    });
  }

  /**
   * Get all valuations for an asset.
   */
  async getForAsset(assetId: number): Promise<Valuation[]> {
    return this.request<Valuation[]>(`/assets/${assetId}/valuations`);
  }

  /**
   * Create a paginator for listing valuations.
   */
  paginate(options: PaginateValuationsOptions = {}): AsyncPaginator<Valuation> {
    return this.paginate<Valuation>('/valuations', {
      ...options,
      asset_id: options.assetId,
    });
  }
}
