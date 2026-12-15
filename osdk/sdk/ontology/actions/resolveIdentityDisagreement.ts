import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveIdentityDisagreement {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didValue: {
      displayName: 'DidValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disagreementType: {
      displayName: 'DisagreementType';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
      nullable: false;
      type: 'string';
    };
    localDid: {
      displayName: 'LocalDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestDid: {
      displayName: 'ManifestDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resolvedAt: {
      displayName: 'ResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Marks an identity record as resolved by recording the authoritative DID source and timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didValue: ActionParam.PrimitiveType<'string'>;

    readonly disagreementType?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identityId: ActionParam.PrimitiveType<'string'>;

    readonly localDid: ActionParam.PrimitiveType<'string'>;

    readonly manifestDid: ActionParam.PrimitiveType<'string'>;

    readonly resolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an identity record as resolved by recording the authoritative DID source and timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveIdentityDisagreement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveIdentityDisagreement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an identity record as resolved by recording the authoritative DID source and timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didValue
 * @param {ActionParam.PrimitiveType<"string">} [disagreementType]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} identityId
 * @param {ActionParam.PrimitiveType<"string">} localDid
 * @param {ActionParam.PrimitiveType<"string">} manifestDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [resolvedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveIdentityDisagreement extends ActionDefinition<resolveIdentityDisagreement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveIdentityDisagreement';
    description: 'Marks an identity record as resolved by recording the authoritative DID source and timestamp.';
    displayName: 'Resolve Identity Disagreement';
    modifiedEntities: {
      IdentityRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveIdentityDisagreement.ParamsDefinition;
    rid: 'ri.action.resolve-identity-disagreement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-identity-disagreement';

    signatures: resolveIdentityDisagreement.Signatures;
  };
  apiName: 'resolveIdentityDisagreement';
  type: 'action';
  unsanitizedApiName: 'resolve-identity-disagreement';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveIdentityDisagreement: resolveIdentityDisagreement = {
  apiName: 'resolveIdentityDisagreement',
  type: 'action',
  unsanitizedApiName: 'resolve-identity-disagreement',
  osdkMetadata: $osdkMetadata,
};
