/**
 * AtoM Client JS/TS SDK
 *
 * TypeScript/JavaScript client for the AtoM (Access to Memory) REST API.
 * Developed by The Archive and Heritage Group (Pty) Ltd.
 *
 * @packageDocumentation
 */

export { AtomClient } from './client';
export { AtomError, AtomAPIError, AtomAuthError, AtomNotFoundError } from './errors';
export type {
  AtomClientConfig,
  Description,
  Authority,
  Repository,
  DigitalObject,
  Taxonomy,
  Term,
  SearchResult,
  PaginatedResponse,
  RequestOptions,
} from './types';
