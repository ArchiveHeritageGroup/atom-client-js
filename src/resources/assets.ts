/**
 * Heritage assets resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type {
  AssetSummary,
  AssetDetail,
  AssetCreate,
  AssetUpdate,
  Valuation,
  PaginatedData,
} from '../types';
import { PaginatedResponse, AsyncPaginator } from '../pagination';
import { BaseResource } from './base';

export interface ListAssetsOptions {
  limit?: number;
  skip?: number;
  assetClassId?: number;
  objectSlug?: string;
}

export interface PaginateAssetsOptions {
  pageSize?: number;
  maxPages?: number;
  assetClassId?: number;
}

export class AssetsResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * List heritage assets with pagination.
   */
  async list(options: ListAssetsOptions = {}): Promise<PaginatedResponse<AssetSummary>> {
    const params = {
      limit: Math.min(options.limit ?? 10, 100),
      skip: options.skip ?? 0,
      asset_class_id: options.assetClassId,
      object_slug: options.objectSlug,
    };

    const data = await this.request<PaginatedData<AssetSummary>>('/assets', { params });
    return this.buildPaginatedResponse(data);
  }

  /**
   * Get a heritage asset by ID.
   */
  async get(assetId: number): Promise<AssetDetail> {
    return this.request<AssetDetail>(`/assets/${assetId}`);
  }

  /**
   * Create a new heritage asset.
   */
  async create(data: AssetCreate): Promise<AssetDetail> {
    return this.request<AssetDetail>('/assets', {
      method: 'POST',
      data,
    });
  }

  /**
   * Update a heritage asset.
   */
  async update(assetId: number, data: AssetUpdate): Promise<AssetDetail> {
    return this.request<AssetDetail>(`/assets/${assetId}`, {
      method: 'PUT',
      data,
    });
  }

  /**
   * Get the heritage asset for a description.
   */
  async getForDescription(slug: string): Promise<AssetDetail> {
    return this.request<AssetDetail>(`/descriptions/${slug}/asset`);
  }

  /**
   * Get valuation history for an asset.
   */
  async getValuations(assetId: number): Promise<Valuation[]> {
    return this.request<Valuation[]>(`/assets/${assetId}/valuations`);
  }

  /**
   * Create a paginator for listing assets.
   */
  paginate(options: PaginateAssetsOptions = {}): AsyncPaginator<AssetSummary> {
    return this.paginate<AssetSummary>('/assets', {
      ...options,
      asset_class_id: options.assetClassId,
    });
  }
}
