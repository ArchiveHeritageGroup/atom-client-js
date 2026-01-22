/**
 * Pagination helpers for the AtoM AHG SDK.
 */

import type { PaginatedData } from './types';

/**
 * A paginated response from the API.
 */
export class PaginatedResponse<T> {
  public readonly results: T[];
  public readonly total: number;
  public readonly limit: number;
  public readonly skip: number;

  constructor(data: PaginatedData<T>) {
    this.results = data.results;
    this.total = data.total;
    this.limit = data.limit;
    this.skip = data.skip;
  }

  /**
   * Check if there are more pages available.
   */
  get hasMore(): boolean {
    return this.skip + this.results.length < this.total;
  }

  /**
   * Get the current page number (1-indexed).
   */
  get pageNumber(): number {
    if (this.limit === 0) return 1;
    return Math.floor(this.skip / this.limit) + 1;
  }

  /**
   * Get the total number of pages.
   */
  get totalPages(): number {
    if (this.limit === 0) return 1;
    return Math.ceil(this.total / this.limit);
  }

  /**
   * Create a PaginatedResponse from API response data.
   */
  static fromResponse<T>(data: PaginatedData<T>): PaginatedResponse<T> {
    return new PaginatedResponse(data);
  }
}

/**
 * Options for pagination.
 */
export interface PaginateOptions {
  pageSize?: number;
  maxPages?: number;
}

/**
 * Async iterator for paginated API responses.
 */
export class AsyncPaginator<T> {
  private fetchFunc: (limit: number, skip: number) => Promise<PaginatedResponse<T>>;
  private pageSize: number;
  private maxPages?: number;
  private currentSkip = 0;
  private pagesFetched = 0;
  private exhausted = false;

  constructor(
    fetchFunc: (limit: number, skip: number) => Promise<PaginatedResponse<T>>,
    options: PaginateOptions = {}
  ) {
    this.fetchFunc = fetchFunc;
    this.pageSize = options.pageSize ?? 10;
    this.maxPages = options.maxPages;
  }

  /**
   * Make the paginator an async iterable.
   */
  async *[Symbol.asyncIterator](): AsyncGenerator<PaginatedResponse<T>> {
    this.reset();

    while (!this.exhausted) {
      if (this.maxPages !== undefined && this.pagesFetched >= this.maxPages) {
        break;
      }

      const page = await this.fetchFunc(this.pageSize, this.currentSkip);

      this.pagesFetched++;
      this.currentSkip += page.results.length;

      if (!page.hasMore) {
        this.exhausted = true;
      }

      if (page.results.length === 0) {
        break;
      }

      yield page;
    }
  }

  /**
   * Reset the paginator state.
   */
  private reset(): void {
    this.currentSkip = 0;
    this.pagesFetched = 0;
    this.exhausted = false;
  }
}

/**
 * Fetch all items from a paginated endpoint.
 */
export async function paginateAll<T>(
  fetchFunc: (limit: number, skip: number) => Promise<PaginatedResponse<T>>,
  options: PaginateOptions & { maxItems?: number } = {}
): Promise<T[]> {
  const allItems: T[] = [];
  const pageSize = options.pageSize ?? 100;
  const maxItems = options.maxItems;

  const paginator = new AsyncPaginator(fetchFunc, { pageSize, maxPages: options.maxPages });

  for await (const page of paginator) {
    allItems.push(...page.results);

    if (maxItems !== undefined && allItems.length >= maxItems) {
      return allItems.slice(0, maxItems);
    }
  }

  return allItems;
}
