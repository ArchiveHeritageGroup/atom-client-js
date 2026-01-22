/**
 * Uploads resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type { UploadResult } from '../types';
import { BaseResource } from './base';

export interface UploadOptions {
  filename: string;
  mimeType?: string;
  fileData: string; // Base64 encoded
}

export class UploadsResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * Upload a file (base64 encoded).
   */
  async upload(options: UploadOptions): Promise<UploadResult> {
    const data = {
      filename: options.filename,
      mime_type: options.mimeType ?? 'application/octet-stream',
      file_data: options.fileData,
    };

    return this.request<UploadResult>('/upload', {
      method: 'POST',
      data,
    });
  }

  /**
   * Upload a file and attach it to a description.
   */
  async uploadToDescription(slug: string, options: UploadOptions): Promise<UploadResult> {
    const data = {
      filename: options.filename,
      mime_type: options.mimeType ?? 'application/octet-stream',
      file_data: options.fileData,
    };

    return this.request<UploadResult>(`/descriptions/${slug}/upload`, {
      method: 'POST',
      data,
    });
  }
}

/**
 * Helper to convert a File/Blob to base64.
 * Note: This is for browser environments only.
 */
export function fileToBase64(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      // Remove the data URL prefix (e.g., "data:image/png;base64,")
      const base64 = result.split(',')[1];
      resolve(base64);
    };
    reader.onerror = error => reject(error);
  });
}
