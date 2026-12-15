import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace retryFailedDispatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    channel: {
      displayName: 'Channel';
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
    dispatchedAt: {
      displayName: 'DispatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchStatus: {
      displayName: 'DispatchStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentId: {
      displayName: 'DocumentId';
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
    retryCount: {
      displayName: 'RetryCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    trackingNumber: {
      displayName: 'TrackingNumber';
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
   * Re-attempts a failed postal dispatch with incremented retry count.
   */
  export interface Params {
    readonly channel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly dispatchStatus: ActionParam.PrimitiveType<'string'>;

    readonly documentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly retryCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly trackingNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-attempts a failed postal dispatch with incremented retry count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: retryFailedDispatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<retryFailedDispatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-attempts a failed postal dispatch with incremented retry count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} channel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dispatchedAt]
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"string">} dispatchStatus
 * @param {ActionParam.PrimitiveType<"string">} [documentId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [retryCount]
 * @param {ActionParam.PrimitiveType<"string">} trackingNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface retryFailedDispatch extends ActionDefinition<retryFailedDispatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'retryFailedDispatch';
    description: 'Re-attempts a failed postal dispatch with incremented retry count.';
    displayName: 'Retry Failed Dispatch';
    modifiedEntities: {
      PostalDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: retryFailedDispatch.ParamsDefinition;
    rid: 'ri.action.retry-failed-dispatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'retry-failed-dispatch';

    signatures: retryFailedDispatch.Signatures;
  };
  apiName: 'retryFailedDispatch';
  type: 'action';
  unsanitizedApiName: 'retry-failed-dispatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const retryFailedDispatch: retryFailedDispatch = {
  apiName: 'retryFailedDispatch',
  type: 'action',
  unsanitizedApiName: 'retry-failed-dispatch',
  osdkMetadata: $osdkMetadata,
};
