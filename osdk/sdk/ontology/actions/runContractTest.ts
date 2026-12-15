import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runContractTest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assertionCount: {
      displayName: 'AssertionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    introspectsCellSpecs: {
      displayName: 'IntrospectsCellSpecs';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    isPassing: {
      displayName: 'IsPassing';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRun: {
      displayName: 'LastRun';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    testId: {
      displayName: 'TestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testName: {
      displayName: 'TestName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records the result of a contract test run, updating isPassing and lastRun fields. Introspects cell-specs dynamically.
   */
  export interface Params {
    readonly assertionCount: ActionParam.PrimitiveType<'integer'>;

    readonly claimId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly introspectsCellSpecs: ActionParam.PrimitiveType<'boolean'>;

    readonly isPassing?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRun?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly testId: ActionParam.PrimitiveType<'string'>;

    readonly testName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the result of a contract test run, updating isPassing and lastRun fields. Introspects cell-specs dynamically.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runContractTest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runContractTest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the result of a contract test run, updating isPassing and lastRun fields. Introspects cell-specs dynamically.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} assertionCount
 * @param {ActionParam.PrimitiveType<"string">} [claimId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} introspectsCellSpecs
 * @param {ActionParam.PrimitiveType<"boolean">} [isPassing]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRun]
 * @param {ActionParam.PrimitiveType<"string">} testId
 * @param {ActionParam.PrimitiveType<"string">} testName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runContractTest extends ActionDefinition<runContractTest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runContractTest';
    description: 'Records the result of a contract test run, updating isPassing and lastRun fields. Introspects cell-specs dynamically.';
    displayName: 'Run Contract Test';
    modifiedEntities: {
      ContractTest: {
        created: true;
        modified: false;
      };
    };
    parameters: runContractTest.ParamsDefinition;
    rid: 'ri.action.run-contract-test';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-contract-test';

    signatures: runContractTest.Signatures;
  };
  apiName: 'runContractTest';
  type: 'action';
  unsanitizedApiName: 'run-contract-test';
  osdkMetadata: typeof $osdkMetadata;
}

export const runContractTest: runContractTest = {
  apiName: 'runContractTest',
  type: 'action',
  unsanitizedApiName: 'run-contract-test',
  osdkMetadata: $osdkMetadata,
};
