import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CellPlan } from './CellPlan.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace IdentityRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'didValue'
    | 'disagreementType'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'identityId'
    | 'localDid'
    | 'manifestDid'
    | 'resolvedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly identityRecords: CellPlan.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidValue'
     */
    readonly didValue: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisagreementType'
     */
    readonly disagreementType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IdentityId'
     */
    readonly identityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LocalDid'
     */
    readonly localDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestDid'
     */
    readonly manifestDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResolvedAt'
     */
    readonly resolvedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<IdentityRecord, IdentityRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IdentityRecord.Props = keyof IdentityRecord.Props,
  > = $Osdk.Instance<IdentityRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IdentityRecord.Props = keyof IdentityRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IdentityRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IdentityRecord';
  primaryKeyApiName: 'identityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IdentityRecord.ObjectSet;
    props: IdentityRecord.Props;
    linksType: IdentityRecord.Links;
    strictProps: IdentityRecord.StrictProps;
    requiredProps: 'identityId';
    apiName: 'IdentityRecord';
    description: 'A record capturing one of the three-way identity disagreements documented in ADR-0001, tracking DID, actor manifest, and local identity resolution.';
    displayName: 'Identity Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      identityRecords: $ObjectMetadata.Link<CellPlan, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'identityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidValue'
       */
      didValue: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisagreementType'
       */
      disagreementType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IdentityId'
       */
      identityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LocalDid'
       */
      localDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestDid'
       */
      manifestDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResolvedAt'
       */
      resolvedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.IdentityRecord';
    status: 'ACTIVE';
    titleProperty: 'identityId';
    type: 'object';
    visibility: undefined;
  };
}

export const IdentityRecord = {
  type: 'object',
  apiName: 'IdentityRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'identityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IdentityRecord',
  },
} satisfies IdentityRecord & { internalDoNotUseMetadata: { rid: string } } as IdentityRecord;
