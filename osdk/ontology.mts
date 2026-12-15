import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-yuubin under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objYuubinDocument = defineObject({
  apiName: "YuubinDocument",
  displayName: "Yuubin Document",
  pluralDisplayName: "Yuubin Documents",
  description: "A judicial or administrative document (court filing, seizure order, content-proof letter) prepared for postal dispatch.",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    documentType: str(),
    title: str(),
    pageCount: int(),
    isNormalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPostalDispatch = defineObject({
  apiName: "PostalDispatch",
  displayName: "Postal Dispatch",
  pluralDisplayName: "Postal Dispatchs",
  description: "A single postal dispatch event tracking the submission of a document through Web Yuubin, e-content-proof, or Letter Pack.",
  primaryKeyPropertyApiName: "dispatchId",
  titlePropertyApiName: "dispatchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    dispatchId: str(),
    channel: str(),
    trackingNumber: str(),
    dispatchStatus: str(),
    dispatchedAt: ts(),
    retryCount: int(),
    documentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYuubinActor = defineObject({
  apiName: "YuubinActor",
  displayName: "Yuubin Actor",
  pluralDisplayName: "Yuubin Actors",
  description: "The yuubin actor entity responsible for orchestrating document preparation and postal dispatch automation.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    isDeployed: bool(),
    dnsResolved: bool(),
    lastHealthCheck: ts(),
    releaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objA4NormalizationJob = defineObject({
  apiName: "A4NormalizationJob",
  displayName: "A4 Normalization Job",
  pluralDisplayName: "A4 Normalization Jobs",
  description: "A job record tracking the A4 document normalization process using normalize-a4-docx.sh.",
  primaryKeyPropertyApiName: "jobId",
  titlePropertyApiName: "jobId",
  implementsInterfaces: interfaceMapping,
  properties: {
    jobId: str(),
    inputFilePath: str(),
    outputFilePath: str(),
    jobStatus: str(),
    startedAt: ts(),
    completedAt: ts(),
    documentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcEndpoint = defineObject({
  apiName: "XrpcEndpoint",
  displayName: "XRPC Endpoint",
  pluralDisplayName: "XRPC Endpoints",
  description: "An XRPC endpoint definition used by the yuubin actor for postal service interactions.",
  primaryKeyPropertyApiName: "endpointId",
  titlePropertyApiName: "endpointId",
  implementsInterfaces: interfaceMapping,
  properties: {
    endpointId: str(),
    endpointPath: str(),
    nsid: str(),
    isReachable: bool(),
    responseTimeMs: dbl(),
    actorId: str(),
    dispatchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYuubinRelease = defineObject({
  apiName: "YuubinRelease",
  displayName: "Yuubin Release",
  pluralDisplayName: "Yuubin Releases",
  description: "A versioned release of the yuubin actor containing build artifacts and deployment metadata.",
  primaryKeyPropertyApiName: "releaseId",
  titlePropertyApiName: "releaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    releaseId: str(),
    version: str(),
    isBuildable: bool(),
    releasedAt: ts(),
    buildDurationSeconds: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDocumentDispatchedAs = defineLink({
  apiName: "documentDispatchedAs",
  one: {
    object: objYuubinDocument,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPostalDispatch,
    metadata: {
      apiName: "sourceDocument",
      displayName: "sourceDocument",
      pluralDisplayName: "sourceDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkActorOperatesEndpoint = defineLink({
  apiName: "actorOperatesEndpoint",
  one: {
    object: objYuubinActor,
    metadata: {
      apiName: "endpoints",
      displayName: "endpoints",
      pluralDisplayName: "endpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "operatingActor",
      displayName: "operatingActor",
      pluralDisplayName: "operatingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkDocumentNormalizedBy = defineLink({
  apiName: "documentNormalizedBy",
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
      apiName: "normalizedDocument",
      displayName: "normalizedDocument",
      pluralDisplayName: "normalizedDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkReleaseContainsActor = defineLink({
  apiName: "releaseContainsActor",
  one: {
    object: objYuubinRelease,
    metadata: {
      apiName: "actors",
      displayName: "actors",
      pluralDisplayName: "actors",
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
  manyForeignKeyProperty: "releaseId",
});

export const linkDispatchTargetsEndpoint = defineLink({
  apiName: "dispatchTargetsEndpoint",
  one: {
    object: objPostalDispatch,
    metadata: {
      apiName: "targetEndpoints",
      displayName: "targetEndpoints",
      pluralDisplayName: "targetEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcEndpoint,
    metadata: {
      apiName: "servingDispatches",
      displayName: "servingDispatches",
      pluralDisplayName: "servingDispatches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "dispatchId",
});

export const actionSubmitDocumentForDispatch = defineCreateObjectAction({
  objectType: objYuubinDocument,
  apiName: "submit-document-for-dispatch",
  displayName: "Submit Document for Dispatch",
  description: "Initiates a postal dispatch for a normalized Yuubin document through the selected channel.",
  status: "active",
  parameterConfiguration: {
    documentId: reqStr(),
    documentType: reqStr(),
    title: reqStr(),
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
  description: "Triggers the normalize-a4-docx.sh script to produce an A4-compliant document.",
  status: "active",
  parameterConfiguration: {
    jobId: reqStr(),
    inputFilePath: reqStr(),
    outputFilePath: reqStr(),
    jobStatus: reqStr(),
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
  description: "Re-attempts a failed postal dispatch with incremented retry count.",
  status: "active",
  parameterConfiguration: {
    dispatchId: reqStr(),
    channel: reqStr(),
    trackingNumber: reqStr(),
    dispatchStatus: reqStr(),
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
  description: "Checks whether the actor's DNS records (yuubin.etzhayyim.com, y00b1nx9.etzhayyim.com) resolve correctly.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    actorName: reqStr(),
    isDeployed: reqBool(),
    dnsResolved: reqBool(),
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
  description: "Updates the buildable flag after verifying that workspace dependencies resolve correctly.",
  status: "active",
  parameterConfiguration: {
    releaseId: reqStr(),
    version: reqStr(),
    isBuildable: reqBool(),
    releasedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
