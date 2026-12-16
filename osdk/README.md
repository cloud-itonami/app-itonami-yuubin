<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yuubin — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yuubin-v1`
- **Display Name**: Yuubin Web Postal Dispatch Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yuubinWebPostalDispatchToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yuubinWebPostalDispatchToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `YuubinDocument` (PK: `entityId`) — A judicial or administrative document (court filing, attachment order petition, registered mail) prepared for postal dispatch through Web Yuubin.
- `A4NormalizationJob` (PK: `entityId`) — A processing job that normalizes a source document to A4 paper format using WeasyPrint or local scripts before dispatch.
- `PostalDispatch` (PK: `entityId`) — A record tracking the dispatch of a normalized document through Japan Post Web Yuubin or e-content-proof channels.
- `XrpcEndpoint` (PK: `entityId`) — An XRPC (AT Protocol) endpoint used by the yuubin actor for document submission, status polling, and actor identity resolution.
- `YuubinActor` (PK: `entityId`) — The yuubin actor identity registered on the AT Protocol network, responsible for automated document posting and XRPC handler routing.
- `YuubinRelease` (PK: `entityId`) — A versioned release artifact of the yuubin actor bundle, tracked for buildability, deployment readiness, and CI validation.
