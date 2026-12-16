<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-society6-boundary — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-society6-boundary-v1`
- **Display Name**: Society6 Actor Boundary
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `society6BoundaryToRepositoryAnchor` -> `gov.RepositoryAnchor`, `society6BoundaryToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CellPlan` (PK: `entityId`) — A pure-function plan describing which cells may write to which collections under which gate conditions, without executing side effects.
- `CellSpec` (PK: `entityId`) — Individual cell definition within a cell plan, specifying target collection and write intent.
- `CommonGate` (PK: `entityId`) — A gate predicate that must be satisfied before a cell may proceed with its write intent.
- `IdentityRecord` (PK: `entityId`) — Record capturing three-way identity disagreement between actor manifest, DID document, and runtime attestation.
- `ContractTest` (PK: `entityId`) — A contract test that introspects cell-specs and validates gate satisfaction without requiring JVM execution.
- `DocClaim` (PK: `entityId`) — A verifiable claim about documentation content, used to ensure docs match implementation reality.
