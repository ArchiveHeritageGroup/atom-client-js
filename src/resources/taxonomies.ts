/**
 * Taxonomies resource for the AtoM AHG SDK.
 */

import type { AtomClient } from '../client';
import type { TaxonomySummary, TaxonomyTerm } from '../types';
import { BaseResource } from './base';

export class TaxonomiesResource extends BaseResource {
  constructor(client: AtomClient) {
    super(client);
  }

  /**
   * List all taxonomies.
   */
  async list(): Promise<TaxonomySummary[]> {
    return this.request<TaxonomySummary[]>('/taxonomies');
  }

  /**
   * Get terms for a taxonomy.
   */
  async getTerms(taxonomyId: number): Promise<TaxonomyTerm[]> {
    return this.request<TaxonomyTerm[]>(`/taxonomies/${taxonomyId}/terms`);
  }

  /**
   * Get levels of description terms.
   */
  async getLevelsOfDescription(): Promise<TaxonomyTerm[]> {
    return this.getTerms(34);
  }

  /**
   * Get subject access point terms.
   */
  async getSubjectAccessPoints(): Promise<TaxonomyTerm[]> {
    return this.getTerms(35);
  }

  /**
   * Get place access point terms.
   */
  async getPlaceAccessPoints(): Promise<TaxonomyTerm[]> {
    return this.getTerms(42);
  }
}
