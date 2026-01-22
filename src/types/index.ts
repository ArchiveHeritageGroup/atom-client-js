/**
 * Type definitions for the AtoM AHG SDK.
 */

// =============================================================================
// Common Types
// =============================================================================

export interface ApiResponse<T> {
  success: boolean;
  data: T;
}

export interface ErrorResponse {
  success: false;
  error: string;
  message: string;
}

export interface PaginatedData<T> {
  total: number;
  limit: number;
  skip: number;
  results: T[];
}

// =============================================================================
// Description Types
// =============================================================================

export interface DescriptionSummary {
  id: number;
  slug: string;
  title?: string;
  level_of_description?: string;
  sector: string;
  repository_id?: number;
  parent_id?: number;
}

export interface DigitalObject {
  id: number;
  name?: string;
  mime_type?: string;
  byte_size?: number;
  checksum?: string;
  thumbnail_url?: string;
  master_url?: string;
}

export interface DateEvent {
  event_type?: string;
  date_display?: string;
  start_date?: string;
  end_date?: string;
  description?: string;
}

export interface AccessPoint {
  id: number;
  name: string;
}

export interface RelatedActor {
  id: number;
  slug?: string;
  name: string;
  relation_type?: string;
}

export interface Note {
  type?: string;
  content?: string;
}

export interface HierarchyItem {
  id: number;
  slug?: string;
  title?: string;
}

export interface DisplayStandard {
  id: number;
  code?: string;
  name?: string;
}

export interface DescriptionDetail {
  id: number;
  slug: string;
  identifier?: string;
  title?: string;
  level_of_description?: string;
  display_standard?: DisplayStandard;
  sector: string;
  scope_and_content?: string;
  extent_and_medium?: string;
  archival_history?: string;
  acquisition?: string;
  arrangement?: string;
  access_conditions?: string;
  reproduction_conditions?: string;
  repository_id?: number;
  parent_id?: number;
  dates?: DateEvent[];
  digital_objects?: DigitalObject[];
  subjects?: AccessPoint[];
  places?: AccessPoint[];
  names?: RelatedActor[];
  notes?: Note[];
  properties?: Record<string, string>;
  hierarchy?: HierarchyItem[];
  children_count?: number;
}

export interface DescriptionCreate {
  title: string;
  identifier?: string;
  level_of_description_id?: number;
  repository_id?: number;
  parent_id?: number;
  scope_and_content?: string;
  extent_and_medium?: string;
}

export interface DescriptionUpdate {
  title?: string;
  identifier?: string;
  level_of_description_id?: number;
  scope_and_content?: string;
  extent_and_medium?: string;
}

// =============================================================================
// Authority Types
// =============================================================================

export interface AuthoritySummary {
  id: number;
  slug: string;
  authorized_form_of_name: string;
  entity_type?: string;
}

export interface AuthorityDetail extends AuthoritySummary {
  dates_of_existence?: string;
  history?: string;
  places?: string;
  functions?: string;
}

// =============================================================================
// Repository Types
// =============================================================================

export interface RepositorySummary {
  id: number;
  slug: string;
  name: string;
  identifier?: string;
}

// =============================================================================
// Taxonomy Types
// =============================================================================

export interface TaxonomySummary {
  id: number;
  name: string;
  usage?: string;
}

export interface TaxonomyTerm {
  id: number;
  name: string;
  code?: string;
  parent_id?: number;
}

// =============================================================================
// Condition Types
// =============================================================================

export interface ConditionPhoto {
  id: number;
  photo_type?: string;
  caption?: string;
  description?: string;
  location_on_object?: string;
  filename: string;
  file_path: string;
  mime_type?: string;
  file_size?: number;
  width?: number;
  height?: number;
  photographer?: string;
  photo_date?: string;
  is_primary: boolean;
  thumbnail_url?: string;
  full_url?: string;
}

export interface ConditionSummary {
  id: number;
  object_id: number;
  object_slug?: string;
  object_title?: string;
  condition_reference: string;
  check_date: string;
  check_reason?: string;
  checked_by: string;
  overall_condition?: string;
  condition_note?: string;
  treatment_priority?: string;
  next_check_date?: string;
}

export interface ConditionDetail extends ConditionSummary {
  completeness_note?: string;
  hazard_note?: string;
  technical_assessment?: string;
  recommended_treatment?: string;
  environment_recommendation?: string;
  handling_recommendation?: string;
  display_recommendation?: string;
  storage_recommendation?: string;
  packing_recommendation?: string;
  photos?: ConditionPhoto[];
}

export interface ConditionCreate {
  object_id: number;
  checked_by: string;
  check_date?: string;
  check_reason?: string;
  overall_condition?: string;
  condition_note?: string;
  treatment_priority?: string;
  next_check_date?: string;
}

export interface ConditionUpdate {
  check_date?: string;
  check_reason?: string;
  checked_by?: string;
  overall_condition?: string;
  condition_note?: string;
  treatment_priority?: string;
  next_check_date?: string;
}

// =============================================================================
// Asset Types (Heritage Assets)
// =============================================================================

export interface AssetSummary {
  id: number;
  object_id: number;
  object_slug?: string;
  object_title?: string;
  recognition_status?: string;
  asset_class?: string;
  acquisition_date?: string;
  acquisition_cost?: number;
  current_carrying_amount?: number;
  fair_value_at_acquisition?: number;
  nominal_value?: number;
  measurement_basis?: string;
  acquisition_method?: string;
  donor_name?: string;
}

export interface Valuation {
  id: number;
  asset_id: number;
  valuation_date: string;
  valuation_amount: number;
  valuation_method?: string;
  valuer_name?: string;
  valuer_organization?: string;
  valuation_notes?: string;
  currency_code: string;
  created_at: string;
}

export interface AssetDetail extends AssetSummary {
  asset_number: string;
  current_value?: number;
  last_valuation_date?: string;
  valuation_method?: string;
  currency_code: string;
  is_insured: boolean;
  insurance_value?: number;
  insurance_policy?: string;
  notes?: string;
  valuations?: Valuation[];
}

export interface AssetCreate {
  object_id: number;
  asset_number?: string;
  asset_class_id?: number;
  acquisition_date?: string;
  acquisition_cost?: number;
  acquisition_method?: string;
  current_value?: number;
  currency_code?: string;
}

export interface AssetUpdate {
  asset_class_id?: number;
  acquisition_date?: string;
  acquisition_cost?: number;
  current_value?: number;
  is_insured?: boolean;
  insurance_value?: number;
}

export interface ValuationCreate {
  asset_id: number;
  valuation_amount: number;
  valuation_date?: string;
  valuation_method?: string;
  valuer_name?: string;
  valuer_organization?: string;
  valuation_notes?: string;
  currency_code?: string;
}

// =============================================================================
// Privacy Types
// =============================================================================

export interface DsarSummary {
  id: number;
  reference_number: string;
  jurisdiction?: string;
  request_type: string;
  status: string;
  priority?: string;
  requestor_name: string;
  requestor_email?: string;
  requestor_phone?: string;
  is_verified: boolean;
  received_date: string;
  due_date: string;
  completed_date?: string;
  assigned_to?: string;
}

export interface DsarLog {
  id: number;
  dsar_id: number;
  action: string;
  details?: string;
  user_id?: number;
  created_at: string;
}

export interface DsarDetail extends DsarSummary {
  subject_matter?: string;
  notes?: string;
  logs?: DsarLog[];
}

export interface DsarCreate {
  requester_name: string;
  request_type?: string;
  requester_email?: string;
  requester_phone?: string;
  requester_address?: string;
  date_received?: string;
  date_due?: string;
  assigned_to?: string;
  subject_matter?: string;
  notes?: string;
}

export interface DsarUpdate {
  status?: string;
  date_due?: string;
  date_completed?: string;
  assigned_to?: string;
  subject_matter?: string;
  notes?: string;
}

export interface BreachSummary {
  id: number;
  reference_number: string;
  breach_date: string;
  discovery_date: string;
  severity: string;
  status: string;
  breach_type?: string;
  affected_count?: number;
  description?: string;
  impact_assessment?: string;
}

export interface BreachCreate {
  breach_date?: string;
  discovery_date?: string;
  severity?: string;
  breach_type?: string;
  affected_count?: number;
  reported_by?: string;
  description?: string;
  impact_assessment?: string;
  containment_actions?: string;
  remediation_steps?: string;
}

// =============================================================================
// Batch/Sync Types
// =============================================================================

export interface BatchOperation {
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  path: string;
  body?: Record<string, unknown>;
}

export interface BatchResult {
  status: number;
  body: unknown;
}

export interface SyncChange {
  entity_type: string;
  entity_id: number;
  action: 'create' | 'update' | 'delete';
  changed_at: string;
  data?: Record<string, unknown>;
}

export interface SyncResult {
  changes: SyncChange[];
  sync_token: string;
  has_more: boolean;
}

// =============================================================================
// Search Types
// =============================================================================

export interface SearchParams {
  q: string;
  type?: string;
  repository?: string;
  level?: string;
  sector?: string;
  date_from?: string;
  date_to?: string;
  limit?: number;
  skip?: number;
}

export interface SearchResult {
  id: number;
  slug: string;
  title: string;
  type: string;
  level_of_description?: string;
  repository?: string;
  dates?: string;
  highlights?: Record<string, string[]>;
}

// =============================================================================
// Upload Types
// =============================================================================

export interface UploadResult {
  id: number;
  filename: string;
  file_path: string;
  mime_type: string;
  file_size: number;
}

// =============================================================================
// API Key Types
// =============================================================================

export interface ApiKeyInfo {
  id: number;
  name: string;
  api_key_prefix: string;
  scopes: string[];
  rate_limit: number;
  is_active: boolean;
  created_at: string;
  last_used_at?: string;
  expires_at?: string;
}

export interface ApiKeyCreate {
  name: string;
  scopes?: string[];
  rate_limit?: number;
}

export interface ApiKeyCreated {
  id: number;
  api_key: string;
  name: string;
  scopes: string[];
}

// =============================================================================
// Client Configuration
// =============================================================================

export interface RetryConfig {
  maxRetries?: number;
  retryOnStatus?: number[];
  baseDelay?: number;
  maxDelay?: number;
  exponentialBase?: number;
}

export interface ClientConfig {
  baseUrl: string;
  apiKey?: string;
  bearerToken?: string;
  timeout?: number;
  culture?: string;
  retry?: RetryConfig;
  headers?: Record<string, string>;
}
