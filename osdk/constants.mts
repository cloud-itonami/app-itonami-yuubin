export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yuubin" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yuubin-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yuubinwebpostaldispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYuubin" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yuubin Web Postal Dispatch Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the yuubin actor that automates judicial and administrative document dispatch via Japan Post Web Yuubin, covering document lifecycle, A4 normalization, XRPC endpoint health, acto" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "yuubinWebPostalDispatchToRepositoryAnchor",
    "fromObject": "YuubinDocument",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "yuubinWebPostalDispatchToCanonicalParent",
    "fromObject": "YuubinDocument",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/yuubin-web-postal-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "YuubinDocument": "entityId",
  "A4NormalizationJob": "entityId",
  "PostalDispatch": "entityId",
  "XrpcEndpoint": "entityId",
  "YuubinActor": "entityId",
  "YuubinRelease": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "submit-document-for-dispatch": {
    "objectType": "YuubinDocument",
    "primaryKey": "entityId"
  },
  "run-a4-normalization": {
    "objectType": "A4NormalizationJob",
    "primaryKey": "entityId"
  },
  "retry-failed-dispatch": {
    "objectType": "PostalDispatch",
    "primaryKey": "entityId"
  },
  "verify-actor-dns-resolution": {
    "objectType": "YuubinActor",
    "primaryKey": "entityId"
  },
  "mark-release-buildable": {
    "objectType": "YuubinRelease",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
