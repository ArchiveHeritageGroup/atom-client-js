/**
 * Privacy/Compliance resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type {
  DsarSummary,
  DsarDetail,
  DsarCreate,
  DsarUpdate,
  BreachSummary,
  BreachCreate,
  PaginatedData,
} from '../types';
import { PaginatedResponse, AsyncPaginator } from '../pagination';
import { BaseResource } from './base';

export interface ListDsarsOptions {
  limit?: number;
  skip?: number;
  status?: string;
  requestType?: string;
  jurisdiction?: string;
}

export interface ListBreachesOptions {
  limit?: number;
  skip?: number;
  status?: string;
  severity?: string;
}

export interface PaginateDsarsOptions {
  pageSize?: number;
  maxPages?: number;
  status?: string;
  requestType?: string;
}

export interface PaginateBreachesOptions {
  pageSize?: number;
  maxPages?: number;
  status?: string;
  severity?: string;
}

export class PrivacyResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  // ==========================================================================
  // DSAR Operations
  // ==========================================================================

  /**
   * List DSARs with pagination.
   */
  async listDsars(options: ListDsarsOptions = {}): Promise<PaginatedResponse<DsarSummary>> {
    const params = {
      limit: Math.min(options.limit ?? 10, 100),
      skip: options.skip ?? 0,
      status: options.status,
      request_type: options.requestType,
      jurisdiction: options.jurisdiction,
    };

    const data = await this.request<PaginatedData<DsarSummary>>('/privacy/dsars', { params });
    return this.buildPaginatedResponse(data);
  }

  /**
   * Get a DSAR by ID.
   */
  async getDsar(dsarId: number): Promise<DsarDetail> {
    return this.request<DsarDetail>(`/privacy/dsars/${dsarId}`);
  }

  /**
   * Create a new DSAR.
   */
  async createDsar(data: DsarCreate): Promise<DsarDetail> {
    return this.request<DsarDetail>('/privacy/dsars', {
      method: 'POST',
      data,
    });
  }

  /**
   * Update a DSAR.
   */
  async updateDsar(dsarId: number, data: DsarUpdate): Promise<DsarDetail> {
    return this.request<DsarDetail>(`/privacy/dsars/${dsarId}`, {
      method: 'PUT',
      data,
    });
  }

  /**
   * Create a paginator for listing DSARs.
   */
  paginateDsars(options: PaginateDsarsOptions = {}): AsyncPaginator<DsarSummary> {
    return this.paginate<DsarSummary>('/privacy/dsars', {
      ...options,
      request_type: options.requestType,
    });
  }

  // ==========================================================================
  // Breach Operations
  // ==========================================================================

  /**
   * List breach reports with pagination.
   */
  async listBreaches(options: ListBreachesOptions = {}): Promise<PaginatedResponse<BreachSummary>> {
    const params = {
      limit: Math.min(options.limit ?? 10, 100),
      skip: options.skip ?? 0,
      status: options.status,
      severity: options.severity,
    };

    const data = await this.request<PaginatedData<BreachSummary>>('/privacy/breaches', { params });
    return this.buildPaginatedResponse(data);
  }

  /**
   * Create a breach report.
   */
  async createBreach(data: BreachCreate): Promise<BreachSummary> {
    return this.request<BreachSummary>('/privacy/breaches', {
      method: 'POST',
      data,
    });
  }

  /**
   * Create a paginator for listing breaches.
   */
  paginateBreaches(options: PaginateBreachesOptions = {}): AsyncPaginator<BreachSummary> {
    return this.paginate<BreachSummary>('/privacy/breaches', options);
  }
}
