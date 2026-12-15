import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runA4Normalization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    inputFilePath: {
      displayName: 'InputFilePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jobId: {
      displayName: 'JobId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jobStatus: {
      displayName: 'JobStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outputFilePath: {
      displayName: 'OutputFilePath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Triggers the normalize-a4-docx.sh script to produce an A4-compliant document.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputFilePath: ActionParam.PrimitiveType<'string'>;

    readonly jobId: ActionParam.PrimitiveType<'string'>;

    readonly jobStatus: ActionParam.PrimitiveType<'string'>;

    readonly outputFilePath: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers the normalize-a4-docx.sh script to produce an A4-compliant document.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runA4Normalization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runA4Normalization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers the normalize-a4-docx.sh script to produce an A4-compliant document.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [documentId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inputFilePath
 * @param {ActionParam.PrimitiveType<"string">} jobId
 * @param {ActionParam.PrimitiveType<"string">} jobStatus
 * @param {ActionParam.PrimitiveType<"string">} outputFilePath
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runA4Normalization extends ActionDefinition<runA4Normalization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runA4Normalization';
    description: 'Triggers the normalize-a4-docx.sh script to produce an A4-compliant document.';
    displayName: 'Run A4 Normalization';
    modifiedEntities: {
      A4NormalizationJob: {
        created: true;
        modified: false;
      };
    };
    parameters: runA4Normalization.ParamsDefinition;
    rid: 'ri.action.run-a4-normalization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-a4-normalization';

    signatures: runA4Normalization.Signatures;
  };
  apiName: 'runA4Normalization';
  type: 'action';
  unsanitizedApiName: 'run-a4-normalization';
  osdkMetadata: typeof $osdkMetadata;
}

export const runA4Normalization: runA4Normalization = {
  apiName: 'runA4Normalization',
  type: 'action',
  unsanitizedApiName: 'run-a4-normalization',
  osdkMetadata: $osdkMetadata,
};
