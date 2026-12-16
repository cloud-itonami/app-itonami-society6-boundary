export const REPO_FULL_NAME = "cloud-itonami/app-itonami-society6-boundary" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-society6-boundary-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.society6boundary" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSociety6Boundary" as const;
export const ONTOLOGY_DISPLAY_NAME = "Society6 Actor Boundary" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Society6 actor boundary: cell plans, gate predicates, identity records, and contract tests that govern which cells may write to which collections under which gate conditions." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "society6BoundaryToRepositoryAnchor",
    "fromObject": "CellPlan",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "society6BoundaryToCanonicalParent",
    "fromObject": "CellPlan",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/society6-boundary-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CellPlan": "entityId",
  "CellSpec": "entityId",
  "CommonGate": "entityId",
  "IdentityRecord": "entityId",
  "ContractTest": "entityId",
  "DocClaim": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compose-cell-plan": {
    "objectType": "CellPlan",
    "primaryKey": "entityId"
  },
  "resolve-identity-disagreement": {
    "objectType": "IdentityRecord",
    "primaryKey": "entityId"
  },
  "run-contract-test": {
    "objectType": "ContractTest",
    "primaryKey": "entityId"
  },
  "validate-gate-predicate": {
    "objectType": "CommonGate",
    "primaryKey": "entityId"
  },
  "verify-doc-claim": {
    "objectType": "DocClaim",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
