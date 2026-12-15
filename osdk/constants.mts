export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yuubin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yuubin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yuubinwebposting" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYuubin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yuubin Web Postal Posting Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the yuubin actor that automates judicial and administrative document posting via Japan Post Web Yuubin, e-content-proof, and Letter Pack services." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yuubin-web-posting-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "YuubinDocument": "documentId",
  "PostalDispatch": "dispatchId",
  "YuubinActor": "actorId",
  "A4NormalizationJob": "jobId",
  "XrpcEndpoint": "endpointId",
  "YuubinRelease": "releaseId"
} as const;
export const ACTION_BINDINGS = {
  "submit-document-for-dispatch": {
    "objectType": "YuubinDocument",
    "primaryKey": "documentId"
  },
  "run-a4-normalization": {
    "objectType": "A4NormalizationJob",
    "primaryKey": "jobId"
  },
  "retry-failed-dispatch": {
    "objectType": "PostalDispatch",
    "primaryKey": "dispatchId"
  },
  "verify-actor-dns-resolution": {
    "objectType": "YuubinActor",
    "primaryKey": "actorId"
  },
  "mark-release-buildable": {
    "objectType": "YuubinRelease",
    "primaryKey": "releaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
