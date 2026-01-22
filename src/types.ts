/**
 * AtoM SDK Types
 */

/**
 * Client configuration options
 */
export interface AtomClientConfig {
  /** Base URL of the AtoM instance */
  baseUrl: string;
  /** API key for authentication (optional for public endpoints) */
  apiKey?: string;
  /** Request timeout in milliseconds (default: 30000) */
  timeout?: number;
  /** Custom headers to include in all requests */
  headers?: Record<string, string>;
  /** Custom fetch implementation (for Node.js or custom handling) */
  fetch?: typeof fetch;
}

/**
 * Request options for API calls
 */
export interface RequestOptions {
  /** Query parameters */
  params?: Record<string, string | number | boolean | undefined>;
  /** Request body */
  body?: unknown;
  /** Additional headers */
  headers?: Record<string, string>;
  /** Abort signal for cancellation */
  signal?: AbortSignal;
}

/**
 * Paginated API response
 */
export interface PaginatedResponse<T> {
  /** Total number of results */
  total: number;
  /** Results for current page */
  results: T[];
  /** Current limit */
  limit: number;
  /** Current offset */
  offset: number;
}

/**
 * Information Object / Archival Description
 */
export interface Description {
  id?: number;
  slug?: string;
  title?: string;
  identifier?: string;
  referenceCode?: string;
  levelOfDescription?: string;
  extentAndMedium?: string;
  scopeAndContent?: string;
  dates?: DateRange[];
  creators?: ActorReference[];
  repository?: RepositoryReference;
  parent?: DescriptionReference;
  digitalObjects?: DigitalObjectReference[];
  createdAt?: string;
  updatedAt?: string;
  [key: string]: unknown;
}

/**
 * Authority Record (Person, Corporate Body, Family)
 */
export interface Authority {
  id?: number;
  slug?: string;
  authorizedFormOfName?: string;
  entityType?: 'person' | 'corporateBody' | 'family';
  descriptionIdentifier?: string;
  datesOfExistence?: string;
  history?: string;
  places?: string;
  functions?: string;
  mandates?: string;
  internalStructures?: string;
  [key: string]: unknown;
}

/**
 * Repository / Archival Institution
 */
export interface Repository {
  id?: number;
  slug?: string;
  identifier?: string;
  authorizedFormOfName?: string;
  description?: string;
  contactInformation?: ContactInformation;
  holdings?: string;
  openingTimes?: string;
  [key: string]: unknown;
}

/**
 * Digital Object
 */
export interface DigitalObject {
  id?: number;
  name?: string;
  mediaType?: string;
  mimeType?: string;
  byteSize?: number;
  checksum?: string;
  checksumType?: string;
  thumbnailPath?: string;
  referencePath?: string;
  masterPath?: string;
  [key: string]: unknown;
}

/**
 * Taxonomy (controlled vocabulary)
 */
export interface Taxonomy {
  id?: number;
  slug?: string;
  name?: string;
  note?: string;
  usage?: string;
}

/**
 * Term within a taxonomy
 */
export interface Term {
  id?: number;
  slug?: string;
  name?: string;
  taxonomyId?: number;
  parentId?: number;
  scopeNote?: string;
  sourceNote?: string;
}

/**
 * Search result item
 */
export interface SearchResult {
  id?: number;
  slug?: string;
  title?: string;
  entityType?: string;
  referenceCode?: string;
  levelOfDescription?: string;
  repository?: string;
  dates?: string;
  creators?: string[];
  hasDigitalObject?: boolean;
  score?: number;
}

// Reference types for nested objects
export interface DateRange {
  date?: string;
  startDate?: string;
  endDate?: string;
  type?: string;
}

export interface ActorReference {
  id?: number;
  slug?: string;
  authorizedFormOfName?: string;
}

export interface RepositoryReference {
  id?: number;
  slug?: string;
  authorizedFormOfName?: string;
}

export interface DescriptionReference {
  id?: number;
  slug?: string;
  title?: string;
}

export interface DigitalObjectReference {
  id?: number;
  name?: string;
  thumbnailPath?: string;
}

export interface ContactInformation {
  primaryContact?: string;
  streetAddress?: string;
  city?: string;
  region?: string;
  postalCode?: string;
  country?: string;
  telephone?: string;
  fax?: string;
  email?: string;
  website?: string;
}

/**
 * List options for paginated endpoints
 */
export interface ListOptions {
  /** Maximum number of results (default: 10) */
  limit?: number;
  /** Offset for pagination (default: 0) */
  offset?: number;
  /** Sort field (prefix with - for descending) */
  sort?: string;
  /** Additional filters */
  [key: string]: string | number | boolean | undefined;
}

/**
 * Search options
 */
export interface SearchOptions extends ListOptions {
  /** Entity type filter */
  entityType?: 'informationObject' | 'actor' | 'repository' | 'term';
  /** Repository filter */
  repository?: string;
}
