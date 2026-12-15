import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace markReleaseBuildable {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    buildDurationSeconds: {
      displayName: 'BuildDurationSeconds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isBuildable: {
      displayName: 'IsBuildable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    releasedAt: {
      displayName: 'ReleasedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    releaseId: {
      displayName: 'ReleaseId';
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
    version: {
      displayName: 'Version';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Updates the buildable flag after verifying that workspace dependencies resolve correctly.
   */
  export interface Params {
    readonly buildDurationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBuildable: ActionParam.PrimitiveType<'boolean'>;

    readonly releasedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly releaseId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly version: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the buildable flag after verifying that workspace dependencies resolve correctly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: markReleaseBuildable.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<markReleaseBuildable.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the buildable flag after verifying that workspace dependencies resolve correctly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [buildDurationSeconds]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isBuildable
 * @param {ActionParam.PrimitiveType<"timestamp">} releasedAt
 * @param {ActionParam.PrimitiveType<"string">} releaseId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} version
 */
export interface markReleaseBuildable extends ActionDefinition<markReleaseBuildable.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markReleaseBuildable';
    description: 'Updates the buildable flag after verifying that workspace dependencies resolve correctly.';
    displayName: 'Mark Release Buildable';
    modifiedEntities: {
      YuubinRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: markReleaseBuildable.ParamsDefinition;
    rid: 'ri.action.mark-release-buildable';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mark-release-buildable';

    signatures: markReleaseBuildable.Signatures;
  };
  apiName: 'markReleaseBuildable';
  type: 'action';
  unsanitizedApiName: 'mark-release-buildable';
  osdkMetadata: typeof $osdkMetadata;
}

export const markReleaseBuildable: markReleaseBuildable = {
  apiName: 'markReleaseBuildable',
  type: 'action',
  unsanitizedApiName: 'mark-release-buildable',
  osdkMetadata: $osdkMetadata,
};
