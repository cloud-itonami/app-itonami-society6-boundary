import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyDocClaim {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    claimId: {
      displayName: 'ClaimId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    claimText: {
      displayName: 'ClaimText';
      multiplicity: false;
      nullable: false;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    sourceFile: {
      displayName: 'SourceFile';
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
    verificationTool: {
      displayName: 'VerificationTool';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Executes verification of a documentation claim against the current state of cell-specs and gates, updating isVerified status.
   */
  export interface Params {
    readonly claimId: ActionParam.PrimitiveType<'string'>;

    readonly claimText: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly sourceFile: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationTool?: ActionParam.PrimitiveType<'string'> | null;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes verification of a documentation claim against the current state of cell-specs and gates, updating isVerified status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyDocClaim.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyDocClaim.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes verification of a documentation claim against the current state of cell-specs and gates, updating isVerified status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} claimId
 * @param {ActionParam.PrimitiveType<"string">} claimText
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isVerified
 * @param {ActionParam.PrimitiveType<"string">} sourceFile
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [verificationTool]
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyDocClaim extends ActionDefinition<verifyDocClaim.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyDocClaim';
    description: 'Executes verification of a documentation claim against the current state of cell-specs and gates, updating isVerified status.';
    displayName: 'Verify Document Claim';
    modifiedEntities: {
      DocClaim: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyDocClaim.ParamsDefinition;
    rid: 'ri.action.verify-doc-claim';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-doc-claim';

    signatures: verifyDocClaim.Signatures;
  };
  apiName: 'verifyDocClaim';
  type: 'action';
  unsanitizedApiName: 'verify-doc-claim';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyDocClaim: verifyDocClaim = {
  apiName: 'verifyDocClaim',
  type: 'action',
  unsanitizedApiName: 'verify-doc-claim',
  osdkMetadata: $osdkMetadata,
};
