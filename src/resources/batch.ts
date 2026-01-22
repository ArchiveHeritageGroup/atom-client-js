/**
 * Batch operations resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type { BatchOperation, BatchResult } from '../types';
import { BaseResource } from './base';

const MAX_OPERATIONS = 100;

export class BatchResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * Execute batch operations.
   */
  async execute(operations: BatchOperation[]): Promise<BatchResult[]> {
    if (operations.length > MAX_OPERATIONS) {
      throw new Error(`Maximum ${MAX_OPERATIONS} operations per batch, got ${operations.length}`);
    }

    return this.request<BatchResult[]>('/batch', {
      method: 'POST',
      data: { operations },
    });
  }

  /**
   * Get multiple descriptions by slug.
   */
  async getMany(slugs: string[]): Promise<BatchResult[]> {
    const operations: BatchOperation[] = slugs.map(slug => ({
      method: 'GET',
      path: `/descriptions/${slug}`,
    }));
    return this.execute(operations);
  }

  /**
   * Create multiple descriptions.
   */
  async createMany(items: Record<string, unknown>[]): Promise<BatchResult[]> {
    const operations: BatchOperation[] = items.map(item => ({
      method: 'POST',
      path: '/descriptions',
      body: item,
    }));
    return this.execute(operations);
  }

  /**
   * Update multiple descriptions.
   */
  async updateMany(updates: Array<{ slug: string } & Record<string, unknown>>): Promise<BatchResult[]> {
    const operations: BatchOperation[] = updates.map(({ slug, ...data }) => ({
      method: 'PUT',
      path: `/descriptions/${slug}`,
      body: data,
    }));
    return this.execute(operations);
  }

  /**
   * Delete multiple descriptions.
   */
  async deleteMany(slugs: string[]): Promise<BatchResult[]> {
    const operations: BatchOperation[] = slugs.map(slug => ({
      method: 'DELETE',
      path: `/descriptions/${slug}`,
    }));
    return this.execute(operations);
  }
}
