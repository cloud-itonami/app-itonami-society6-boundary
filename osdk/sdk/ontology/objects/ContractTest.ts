import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CellPlan } from './CellPlan.js';
import type { DocClaim } from './DocClaim.js';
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

export namespace ContractTest {
  export type PropertyKeys =
    | 'assertionCount'
    | 'claimId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'introspectsCellSpecs'
    | 'isPassing'
    | 'lastRun'
    | 'testId'
    | 'testName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly validatingTests: CellPlan.ObjectSet;
    readonly verifyingTest: $SingleLinkAccessor<DocClaim>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssertionCount'
     */
    readonly assertionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ClaimId'
     */
    readonly claimId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'IntrospectsCellSpecs'
     */
    readonly introspectsCellSpecs: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPassing'
     */
    readonly isPassing: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRun'
     */
    readonly lastRun: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestId'
     */
    readonly testId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TestName'
     */
    readonly testName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ContractTest, ContractTest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContractTest.Props = keyof ContractTest.Props,
  > = $Osdk.Instance<ContractTest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContractTest.Props = keyof ContractTest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ContractTest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ContractTest';
  primaryKeyApiName: 'testId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ContractTest.ObjectSet;
    props: ContractTest.Props;
    linksType: ContractTest.Links;
    strictProps: ContractTest.StrictProps;
    requiredProps: 'testId';
    apiName: 'ContractTest';
    description: 'A contract test that introspects cell-specs and verifies boundary invariants without requiring JVM execution.';
    displayName: 'Contract Test';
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
      validatingTests: $ObjectMetadata.Link<CellPlan, true>;
      verifyingTest: $ObjectMetadata.Link<DocClaim, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'testId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssertionCount'
       */
      assertionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ClaimId'
       */
      claimId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'IntrospectsCellSpecs'
       */
      introspectsCellSpecs: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPassing'
       */
      isPassing: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRun'
       */
      lastRun: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestId'
       */
      testId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestName'
       */
      testName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ContractTest';
    status: 'ACTIVE';
    titleProperty: 'testId';
    type: 'object';
    visibility: undefined;
  };
}

export const ContractTest = {
  type: 'object',
  apiName: 'ContractTest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'testId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ContractTest',
  },
} satisfies ContractTest & { internalDoNotUseMetadata: { rid: string } } as ContractTest;
