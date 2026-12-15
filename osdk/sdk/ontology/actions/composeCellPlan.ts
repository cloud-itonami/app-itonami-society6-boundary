import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace composeCellPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    identityId: {
      displayName: 'IdentityId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    isExecutable: {
      displayName: 'IsExecutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planVersion: {
      displayName: 'PlanVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testId: {
      displayName: 'TestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalCells: {
      displayName: 'TotalCells';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalGates: {
      displayName: 'TotalGates';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Composes a new cell plan by collecting all active CellSpecs and their required CommonGates into an ordered effect plan. Does not execute — only plans.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly isExecutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planId: ActionParam.PrimitiveType<'string'>;

    readonly planVersion: ActionParam.PrimitiveType<'string'>;

    readonly testId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalCells: ActionParam.PrimitiveType<'integer'>;

    readonly totalGates: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Composes a new cell plan by collecting all active CellSpecs and their required CommonGates into an ordered effect plan. Does not execute — only plans.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: composeCellPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<composeCellPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Composes a new cell plan by collecting all active CellSpecs and their required CommonGates into an ordered effect plan. Does not execute — only plans.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [identityId]
 * @param {ActionParam.PrimitiveType<"boolean">} [isExecutable]
 * @param {ActionParam.PrimitiveType<"string">} planId
 * @param {ActionParam.PrimitiveType<"string">} planVersion
 * @param {ActionParam.PrimitiveType<"string">} [testId]
 * @param {ActionParam.PrimitiveType<"integer">} totalCells
 * @param {ActionParam.PrimitiveType<"integer">} totalGates
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface composeCellPlan extends ActionDefinition<composeCellPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'composeCellPlan';
    description: 'Composes a new cell plan by collecting all active CellSpecs and their required CommonGates into an ordered effect plan. Does not execute — only plans.';
    displayName: 'Compose Cell Plan';
    modifiedEntities: {
      CellPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: composeCellPlan.ParamsDefinition;
    rid: 'ri.action.compose-cell-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compose-cell-plan';

    signatures: composeCellPlan.Signatures;
  };
  apiName: 'composeCellPlan';
  type: 'action';
  unsanitizedApiName: 'compose-cell-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const composeCellPlan: composeCellPlan = {
  apiName: 'composeCellPlan',
  type: 'action',
  unsanitizedApiName: 'compose-cell-plan',
  osdkMetadata: $osdkMetadata,
};
