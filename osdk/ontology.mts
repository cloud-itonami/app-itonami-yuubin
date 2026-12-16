import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objYuubinDocument = defineObject({
  apiName: "YuubinDocument",
  displayName: "Yuubin Document",
  pluralDisplayName: "Yuubin Documents",
  description: "A judicial or administrative document (court filing, attachment order petition, registered mail) prepared for postal dispatch through Web Yuubin.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentType: str(),
    sourceFilePath: str(),
    pageCount: int(),
    contentDigest: str(),
    dispatchStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objA4NormalizationJob = defineObject({
  apiName: "A4NormalizationJob",
  displayName: "A4 Normalization Job",
  pluralDisplayName: "A4 Normalization Jobs",
  description: "A processing job that normalizes a source document to A4 paper format using WeasyPrint or local scripts before dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inputDigest: str(),
    outputDigest: str(),
    renderEngine: str(),
    isCompleted: bool(),
    startedAt: ts(),
    completedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPostalDispatch = defineObject({
  apiName: "PostalDispatch",
  displayName: "Postal Dispatch Record",
  pluralDisplayName: "Postal Dispatch Records",
  description: "A record tracking the dispatch of a normalized document through Japan Post Web Yuubin or e-content-proof channels.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    dispatchChannel: str(),
    recipientAddress: str(),
    dispatchAttemptCount: int(),
    isDelivered: bool(),
    dispatchedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "An XRPC (AT Protocol) endpoint used by the yuubin actor for document submission, status polling, and actor identity resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointUrl: str(),
    nsid: str(),
    isReachable: bool(),
    responseLatencyMs: dbl(),
    lastHealthCheck: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYuubinActor = defineObject({
  apiName: "YuubinActor",
  displayName: "Yuubin Actor",
  pluralDisplayName: "Yuubin Actors",
  description: "The yuubin actor identity registered on the AT Protocol network, responsible for automated document posting and XRPC handler routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    dnsResolved: bool(),
    handlerPath: str(),
    registrationDate: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYuubinRelease = defineObject({
  apiName: "YuubinRelease",
  displayName: "Yuubin Release",
  pluralDisplayName: "Yuubin Releases",
  description: "A versioned release artifact of the yuubin actor bundle, tracked for buildability, deployment readiness, and CI validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseVersion: str(),
    isBuildable: bool(),
    bundleSizeBytes: int(),
    ciRunId: str(),
    releasedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDocumentHasNormalizationJob = defineLink({
  apiName: "documentHasNormalizationJob",
  one: {
    object: objYuubinDocument,
    metadata: {
      apiName: "normalizationJobs",
      displayName: "normalizationJobs",
      pluralDisplayName: "normalizationJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objA4NormalizationJob,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentDispatchedVia = defineLink({
  apiName: "documentDispatchedVia",
  one: {
    object: objYuubinDocument,
    metadata: {
      apiName: "dispatchRecords",
      displayName: "dispatchRecords",
      pluralDisplayName: "dispatchRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPostalDispatch,
    metadata: {
      apiName: "dispatchedDocument",
      displayName: "dispatchedDocument",
      pluralDisplayName: "dispatchedDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchRoutedThroughEndpoint = defineLink({
  apiName: "dispatchRoutedThroughEndpoint",
  one: {
    object: objPostalDispatch,
    metadata: {
      apiName: "routedEndpoints",
      displayName: "routedEndpoints",
      pluralDisplayName: "routedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "routingEndpoint",
      displayName: "routingEndpoint",
      pluralDisplayName: "routingEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEndpointServesActor = defineLink({
  apiName: "endpointServesActor",
  one: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "servedActors",
      displayName: "servedActors",
      pluralDisplayName: "servedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYuubinActor,
    metadata: {
      apiName: "servingEndpoint",
      displayName: "servingEndpoint",
      pluralDisplayName: "servingEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReleaseContainsActor = defineLink({
  apiName: "releaseContainsActor",
  one: {
    object: objYuubinRelease,
    metadata: {
      apiName: "containedActors",
      displayName: "containedActors",
      pluralDisplayName: "containedActors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYuubinActor,
    metadata: {
      apiName: "containingRelease",
      displayName: "containingRelease",
      pluralDisplayName: "containingRelease",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yuubinWebPostalDispatchToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yuubinWebPostalDispatchGovernedRecords",
      displayName: "yuubinWebPostalDispatchGovernedRecords",
      pluralDisplayName: "yuubinWebPostalDispatchGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYuubinDocument,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yuubinWebPostalDispatchToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yuubinWebPostalDispatchDomainItems",
      displayName: "yuubinWebPostalDispatchDomainItems",
      pluralDisplayName: "yuubinWebPostalDispatchDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYuubinDocument,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionSubmitDocumentForDispatch = defineCreateObjectAction({
  objectType: objYuubinDocument,
  apiName: "submit-document-for-dispatch",
  displayName: "Submit Document for Dispatch",
  description: "Transitions a document from pending state to normalized state, triggering A4 normalization and preparing it for postal dispatch through Web Yuubin.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentType: reqStr(),
    sourceFilePath: reqStr(),
    pageCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunA4Normalization = defineCreateObjectAction({
  objectType: objA4NormalizationJob,
  apiName: "run-a4-normalization",
  displayName: "Run A4 Normalization",
  description: "Executes the A4 paper format normalization pipeline using WeasyPrint or local scripts, producing a print-ready PDF output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inputDigest: reqStr(),
    outputDigest: reqStr(),
    renderEngine: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetryFailedDispatch = defineCreateObjectAction({
  objectType: objPostalDispatch,
  apiName: "retry-failed-dispatch",
  displayName: "Retry Failed Dispatch",
  description: "Re-attempts a failed postal dispatch by re-validating the tracking number, recipient address, and endpoint reachability before resubmission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    dispatchChannel: reqStr(),
    recipientAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyActorDnsResolution = defineCreateObjectAction({
  objectType: objYuubinActor,
  apiName: "verify-actor-dns-resolution",
  displayName: "Verify Actor DNS Resolution",
  description: "Checks whether the actor's DID and associated domain names (yuubin.etzhayyim.com, y00b1nx9.etzhayyim.com) resolve correctly across multiple DNS resolvers.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    dnsResolved: reqBool(),
    handlerPath: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkReleaseBuildable = defineCreateObjectAction({
  objectType: objYuubinRelease,
  apiName: "mark-release-buildable",
  displayName: "Mark Release Buildable",
  description: "Marks a release artifact as buildable after successful CI validation, recording the bundle size and CI run identifier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseVersion: reqStr(),
    isBuildable: reqBool(),
    bundleSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
