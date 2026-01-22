/**
 * Sync resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type { SyncChange, SyncResult } from '../types';
import { BaseResource } from './base';

export interface GetChangesOptions {
  since?: string;
  entityType?: string;
  limit?: number;
}

export interface PushBatchOptions {
  deviceId?: string;
}

export interface PushBatchResult {
  processed: number;
  errors: Array<{ index: number; error: string }>;
  conflicts: Array<{ entity_type: string; entity_id: number }>;
}

export class SyncResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * Get changes since a given timestamp.
   */
  async getChanges(options: GetChangesOptions = {}): Promise<SyncResult> {
    const params = {
      since: options.since,
      entity_type: options.entityType,
      limit: Math.min(options.limit ?? 100, 1000),
    };

    return this.request<SyncResult>('/sync/changes', { params });
  }

  /**
   * Push a batch of changes from mobile device.
   */
  async pushBatch(changes: SyncChange[], options: PushBatchOptions = {}): Promise<PushBatchResult> {
    const data = {
      changes,
      device_id: options.deviceId,
    };

    return this.request<PushBatchResult>('/sync/batch', {
      method: 'POST',
      data,
    });
  }

  /**
   * Perform a full sync of all data.
   */
  async fullSync(
    entityTypes?: string[],
    batchSize = 100
  ): Promise<SyncChange[]> {
    const allData: SyncChange[] = [];
    let syncToken: string | undefined;
    let hasMore = true;

    while (hasMore) {
      const result = await this.getChanges({
        since: syncToken,
        entityType: entityTypes && entityTypes.length === 1 ? entityTypes[0] : undefined,
        limit: batchSize,
      });

      allData.push(...result.changes);
      syncToken = result.sync_token;
      hasMore = result.has_more;
    }

    return allData;
  }
}
