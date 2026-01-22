/**
 * Resource exports for the AtoM AHG SDK.
 */

export { BaseResource } from './base';
export { DescriptionsResource } from './descriptions';
export { AuthoritiesResource } from './authorities';
export { RepositoriesResource } from './repositories';
export { TaxonomiesResource } from './taxonomies';
export { SearchResource } from './search';
export { BatchResource } from './batch';
export { ConditionsResource } from './conditions';
export { AssetsResource } from './assets';
export { ValuationsResource } from './valuations';
export { PrivacyResource } from './privacy';
export { UploadsResource, fileToBase64 } from './uploads';
export { SyncResource } from './sync';

// Export option types
export type { ListDescriptionsOptions, PaginateDescriptionsOptions } from './descriptions';
export type { ListAuthoritiesOptions, PaginateAuthoritiesOptions } from './authorities';
export type { ListRepositoriesOptions, PaginateRepositoriesOptions } from './repositories';
export type { SearchOptions, PaginateSearchOptions } from './search';
export type { ListConditionsOptions, PaginateConditionsOptions, UploadPhotoOptions } from './conditions';
export type { ListAssetsOptions, PaginateAssetsOptions } from './assets';
export type { ListValuationsOptions, PaginateValuationsOptions } from './valuations';
export type { ListDsarsOptions, ListBreachesOptions, PaginateDsarsOptions, PaginateBreachesOptions } from './privacy';
export type { UploadOptions } from './uploads';
export type { GetChangesOptions, PushBatchOptions, PushBatchResult } from './sync';
