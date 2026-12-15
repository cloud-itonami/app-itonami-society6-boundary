export const REPO_FULL_NAME = "cloud-itonami/app-itonami-society6-boundary" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-society6-boundary-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.society6actorboundary" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiSociety6Boundary" as const;
export const ONTOLOGY_DISPLAY_NAME = "Society6 Actor Boundary Ontology" as const;
export const ONTOLOGY_SUMMARY = "Models the Society6 actor boundary where cell plans are composed into MST put-record effects, with gates, cells, and identity resolution as first-class ontology objects." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/society6-actor-boundary-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CellSpec": "cellId",
  "CommonGate": "gateId",
  "CellPlan": "planId",
  "IdentityRecord": "identityId",
  "ContractTest": "testId",
  "DocClaim": "claimId"
} as const;
export const ACTION_BINDINGS = {
  "compose-cell-plan": {
    "objectType": "CellPlan",
    "primaryKey": "planId"
  },
  "validate-gate-predicate": {
    "objectType": "CommonGate",
    "primaryKey": "gateId"
  },
  "resolve-identity-disagreement": {
    "objectType": "IdentityRecord",
    "primaryKey": "identityId"
  },
  "run-contract-test": {
    "objectType": "ContractTest",
    "primaryKey": "testId"
  },
  "verify-doc-claim": {
    "objectType": "DocClaim",
    "primaryKey": "claimId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
