/**
 * Conditions resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type {
  ConditionSummary,
  ConditionDetail,
  ConditionCreate,
  ConditionUpdate,
  ConditionPhoto,
  PaginatedData,
} from '../types';
import { PaginatedResponse, AsyncPaginator } from '../pagination';
import { BaseResource } from './base';

export interface ListConditionsOptions {
  limit?: number;
  skip?: number;
  objectId?: number;
  objectSlug?: string;
  overallCondition?: string;
  checkedBy?: string;
}

export interface PaginateConditionsOptions {
  pageSize?: number;
  maxPages?: number;
  objectId?: number;
  objectSlug?: string;
  overallCondition?: string;
}

export interface UploadPhotoOptions {
  photoType?: string;
  caption?: string;
  description?: string;
  locationOnObject?: string;
  photographer?: string;
}

export class ConditionsResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * List condition assessments with pagination.
   */
  async list(options: ListConditionsOptions = {}): Promise<PaginatedResponse<ConditionSummary>> {
    const params = {
      limit: Math.min(options.limit ?? 10, 100),
      skip: options.skip ?? 0,
      object_id: options.objectId,
      object_slug: options.objectSlug,
      overall_condition: options.overallCondition,
      checked_by: options.checkedBy,
    };

    const data = await this.request<PaginatedData<ConditionSummary>>('/conditions', { params });
    return this.buildPaginatedResponse(data);
  }

  /**
   * Get a condition assessment by ID.
   */
  async get(conditionId: number): Promise<ConditionDetail> {
    return this.request<ConditionDetail>(`/conditions/${conditionId}`);
  }

  /**
   * Create a new condition assessment.
   */
  async create(data: ConditionCreate): Promise<ConditionDetail> {
    return this.request<ConditionDetail>('/conditions', {
      method: 'POST',
      data,
    });
  }

  /**
   * Update a condition assessment.
   */
  async update(conditionId: number, data: ConditionUpdate): Promise<ConditionDetail> {
    return this.request<ConditionDetail>(`/conditions/${conditionId}`, {
      method: 'PUT',
      data,
    });
  }

  /**
   * Delete a condition assessment.
   */
  async delete(conditionId: number): Promise<{ deleted: boolean }> {
    return this.request<{ deleted: boolean }>(`/conditions/${conditionId}`, {
      method: 'DELETE',
    });
  }

  /**
   * Create a paginator for listing conditions.
   */
  paginate(options: PaginateConditionsOptions = {}): AsyncPaginator<ConditionSummary> {
    return this.paginate<ConditionSummary>('/conditions', {
      ...options,
      object_id: options.objectId,
      object_slug: options.objectSlug,
      overall_condition: options.overallCondition,
    });
  }

  /**
   * Get photos for a condition assessment.
   */
  async getPhotos(conditionId: number): Promise<ConditionPhoto[]> {
    return this.request<ConditionPhoto[]>(`/conditions/${conditionId}/photos`);
  }

  /**
   * Upload a photo to a condition assessment (base64 encoding).
   */
  async uploadPhoto(
    conditionId: number,
    filename: string,
    fileData: string,
    options: UploadPhotoOptions = {}
  ): Promise<ConditionPhoto> {
    const data = {
      filename,
      file_data: fileData,
      photo_type: options.photoType ?? 'detail',
      caption: options.caption,
      description: options.description,
      location_on_object: options.locationOnObject,
      photographer: options.photographer,
    };

    return this.request<ConditionPhoto>(`/conditions/${conditionId}/photos`, {
      method: 'POST',
      data,
    });
  }

  /**
   * Delete a photo from a condition assessment.
   */
  async deletePhoto(conditionId: number, photoId: number): Promise<{ deleted: boolean }> {
    return this.request<{ deleted: boolean }>(
      `/conditions/${conditionId}/photos/${photoId}`,
      { method: 'DELETE' }
    );
  }
}
