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
  description: "Common governed interface for cloud-itonami/app-itonami-society6-boundary under ADR-2608130100 and ADR-0093.",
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

export const objCellSpec = defineObject({
  apiName: "CellSpec",
  displayName: "Cell Specification",
  pluralDisplayName: "Cell Specifications",
  description: "A single cell within the Society6 actor boundary that defines what data a cell is permitted to write to which collection under which gate conditions.",
  primaryKeyPropertyApiName: "cellId",
  titlePropertyApiName: "cellId",
  implementsInterfaces: interfaceMapping,
  properties: {
    cellId: str(),
    cellName: str(),
    targetCollection: str(),
    gateCount: int(),
    isActive: bool(),
    lastModified: ts(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommonGate = defineObject({
  apiName: "CommonGate",
  displayName: "Common Gate",
  pluralDisplayName: "Common Gates",
  description: "A gate condition that must be satisfied before a cell may produce a put-record effect. Gates are shared across cells and enforce boundary invariants.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    gateName: str(),
    gatePredicate: str(),
    isBlocking: bool(),
    evaluationOrder: int(),
    lastEvaluated: ts(),
    cellId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "The composed plan that maps all cell specs and their gate dependencies into an ordered sequence of MST put-record effects.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    planVersion: str(),
    totalCells: int(),
    totalGates: int(),
    isExecutable: bool(),
    testId: str(),
    identityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIdentityRecord = defineObject({
  apiName: "IdentityRecord",
  displayName: "Identity Record",
  pluralDisplayName: "Identity Records",
  description: "A record capturing one of the three-way identity disagreements documented in ADR-0001, tracking DID, actor manifest, and local identity resolution.",
  primaryKeyPropertyApiName: "identityId",
  titlePropertyApiName: "identityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    identityId: str(),
    didValue: str(),
    manifestDid: str(),
    localDid: str(),
    disagreementType: str(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractTest = defineObject({
  apiName: "ContractTest",
  displayName: "Contract Test",
  pluralDisplayName: "Contract Tests",
  description: "A contract test that introspects cell-specs and verifies boundary invariants without requiring JVM execution.",
  primaryKeyPropertyApiName: "testId",
  titlePropertyApiName: "testId",
  implementsInterfaces: interfaceMapping,
  properties: {
    testId: str(),
    testName: str(),
    introspectsCellSpecs: bool(),
    assertionCount: int(),
    lastRun: ts(),
    isPassing: bool(),
    claimId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocClaim = defineObject({
  apiName: "DocClaim",
  displayName: "Document Claim",
  pluralDisplayName: "Document Claims",
  description: "A verifiable claim made in documentation (README, quickstart, ADR) that can be checked by verify_docs_claims.kotoba.",
  primaryKeyPropertyApiName: "claimId",
  titlePropertyApiName: "claimId",
  implementsInterfaces: interfaceMapping,
  properties: {
    claimId: str(),
    claimText: str(),
    sourceFile: str(),
    isVerified: bool(),
    verifiedAt: ts(),
    verificationTool: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCellPlanContainsCell = defineLink({
  apiName: "cellPlanContainsCell",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "cellPlans",
      displayName: "cellPlans",
      pluralDisplayName: "cellPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellSpec,
    metadata: {
      apiName: "cells",
      displayName: "cells",
      pluralDisplayName: "cells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkCellSpecRequiresGate = defineLink({
  apiName: "cellSpecRequiresGate",
  one: {
    object: objCellSpec,
    metadata: {
      apiName: "requiringCells",
      displayName: "requiringCells",
      pluralDisplayName: "requiringCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommonGate,
    metadata: {
      apiName: "gates",
      displayName: "gates",
      pluralDisplayName: "gates",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "cellId",
});

export const linkContractTestValidatesPlan = defineLink({
  apiName: "contractTestValidatesPlan",
  one: {
    object: objContractTest,
    metadata: {
      apiName: "validatingTests",
      displayName: "validatingTests",
      pluralDisplayName: "validatingTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "plan",
      displayName: "plan",
      pluralDisplayName: "plan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "testId",
});

export const linkDocClaimVerifiedByTest = defineLink({
  apiName: "docClaimVerifiedByTest",
  one: {
    object: objDocClaim,
    metadata: {
      apiName: "claims",
      displayName: "claims",
      pluralDisplayName: "claims",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractTest,
    metadata: {
      apiName: "verifyingTest",
      displayName: "verifyingTest",
      pluralDisplayName: "verifyingTest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "claimId",
});

export const linkIdentityRecordReferencedByManifest = defineLink({
  apiName: "identityRecordReferencedByManifest",
  one: {
    object: objIdentityRecord,
    metadata: {
      apiName: "identityRecords",
      displayName: "identityRecords",
      pluralDisplayName: "identityRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "planRef5",
      displayName: "planRef5",
      pluralDisplayName: "planRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "identityId",
});

export const actionComposeCellPlan = defineCreateObjectAction({
  objectType: objCellPlan,
  apiName: "compose-cell-plan",
  displayName: "Compose Cell Plan",
  description: "Composes a new cell plan by collecting all active CellSpecs and their required CommonGates into an ordered effect plan. Does not execute — only plans.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    planVersion: reqStr(),
    totalCells: reqInt(),
    totalGates: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateGatePredicate = defineCreateObjectAction({
  objectType: objCommonGate,
  apiName: "validate-gate-predicate",
  displayName: "Validate Gate Predicate",
  description: "Validates that a gate predicate expression is syntactically correct and references only known cell-spec identifiers.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    gateName: reqStr(),
    gatePredicate: reqStr(),
    isBlocking: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveIdentityDisagreement = defineCreateObjectAction({
  objectType: objIdentityRecord,
  apiName: "resolve-identity-disagreement",
  displayName: "Resolve Identity Disagreement",
  description: "Marks an identity record as resolved by recording the authoritative DID source and timestamp.",
  status: "active",
  parameterConfiguration: {
    identityId: reqStr(),
    didValue: reqStr(),
    manifestDid: reqStr(),
    localDid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunContractTest = defineCreateObjectAction({
  objectType: objContractTest,
  apiName: "run-contract-test",
  displayName: "Run Contract Test",
  description: "Records the result of a contract test run, updating isPassing and lastRun fields. Introspects cell-specs dynamically.",
  status: "active",
  parameterConfiguration: {
    testId: reqStr(),
    testName: reqStr(),
    introspectsCellSpecs: reqBool(),
    assertionCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyDocClaim = defineCreateObjectAction({
  objectType: objDocClaim,
  apiName: "verify-doc-claim",
  displayName: "Verify Document Claim",
  description: "Executes verification of a documentation claim against the current state of cell-specs and gates, updating isVerified status.",
  status: "active",
  parameterConfiguration: {
    claimId: reqStr(),
    claimText: reqStr(),
    sourceFile: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
