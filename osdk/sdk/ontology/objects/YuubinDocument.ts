import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PostalDispatch } from './PostalDispatch.js';
import type { A4NormalizationJob } from './A4NormalizationJob.js';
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

export namespace YuubinDocument {
  export type PropertyKeys =
    | 'createdAt'
    | 'documentId'
    | 'documentType'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isNormalized'
    | 'pageCount'
    | 'title'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dispatches: PostalDispatch.ObjectSet;
    readonly normalizationJobs: A4NormalizationJob.ObjectSet;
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
     *   display name: 'DocumentId'
     */
    readonly documentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DocumentType'
     */
    readonly documentType: $PropType['string'] | undefined;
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
     *   display name: 'IsNormalized'
     */
    readonly isNormalized: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PageCount'
     */
    readonly pageCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<YuubinDocument, YuubinDocument.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof YuubinDocument.Props = keyof YuubinDocument.Props,
  > = $Osdk.Instance<YuubinDocument, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof YuubinDocument.Props = keyof YuubinDocument.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface YuubinDocument extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'YuubinDocument';
  primaryKeyApiName: 'documentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: YuubinDocument.ObjectSet;
    props: YuubinDocument.Props;
    linksType: YuubinDocument.Links;
    strictProps: YuubinDocument.StrictProps;
    requiredProps: 'documentId';
    apiName: 'YuubinDocument';
    description: 'A judicial or administrative document (court filing, seizure order, content-proof letter) prepared for postal dispatch.';
    displayName: 'Yuubin Document';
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
      dispatches: $ObjectMetadata.Link<PostalDispatch, true>;
      normalizationJobs: $ObjectMetadata.Link<A4NormalizationJob, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'documentId';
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
       *   display name: 'DocumentId'
       */
      documentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocumentType'
       */
      documentType: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsNormalized'
       */
      isNormalized: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PageCount'
       */
      pageCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.YuubinDocument';
    status: 'ACTIVE';
    titleProperty: 'documentId';
    type: 'object';
    visibility: undefined;
  };
}

export const YuubinDocument = {
  type: 'object',
  apiName: 'YuubinDocument',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'documentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.YuubinDocument',
  },
} satisfies YuubinDocument & { internalDoNotUseMetadata: { rid: string } } as YuubinDocument;
