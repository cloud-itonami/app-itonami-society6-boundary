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

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "A pure-function plan describing which cells may write to which collections under which gate conditions, without executing side effects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planVersion: str(),
    cellCount: int(),
    gateCount: int(),
    isExecutable: bool(),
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

export const objCellSpec = defineObject({
  apiName: "CellSpec",
  displayName: "Cell Specification",
  pluralDisplayName: "Cell Specifications",
  description: "Individual cell definition within a cell plan, specifying target collection and write intent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellName: str(),
    targetCollection: str(),
    writeIntent: str(),
    requiredGates: str(),
    priority: int(),
    isEnabled: bool(),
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

export const objCommonGate = defineObject({
  apiName: "CommonGate",
  displayName: "Common Gate",
  pluralDisplayName: "Common Gates",
  description: "A gate predicate that must be satisfied before a cell may proceed with its write intent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    predicateExpression: str(),
    isEgressPermitted: bool(),
    admissionMode: str(),
    lastEvaluatedAt: ts(),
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

export const objIdentityRecord = defineObject({
  apiName: "IdentityRecord",
  displayName: "Identity Record",
  pluralDisplayName: "Identity Records",
  description: "Record capturing three-way identity disagreement between actor manifest, DID document, and runtime attestation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorDid: str(),
    docDid: str(),
    runtimeDid: str(),
    disagreementType: str(),
    isResolved: bool(),
    resolvedAt: ts(),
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

export const objContractTest = defineObject({
  apiName: "ContractTest",
  displayName: "Contract Test",
  pluralDisplayName: "Contract Tests",
  description: "A contract test that introspects cell-specs and validates gate satisfaction without requiring JVM execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testName: str(),
    cellsIntrospected: int(),
    gatesValidated: int(),
    isPassing: bool(),
    lastRunAt: ts(),
    requiresJvm: bool(),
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

export const objDocClaim = defineObject({
  apiName: "DocClaim",
  displayName: "Document Claim",
  pluralDisplayName: "Document Claims",
  description: "A verifiable claim about documentation content, used to ensure docs match implementation reality.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    claimText: str(),
    sourceFile: str(),
    isVerified: bool(),
    verificationDigest: str(),
    verifiedAt: ts(),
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

export const linkCellPlanContainsCellSpec = defineLink({
  apiName: "cellPlanContainsCellSpec",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "cellSpecs",
      displayName: "cellSpecs",
      pluralDisplayName: "cellSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellSpec,
    metadata: {
      apiName: "parentCellPlan",
      displayName: "parentCellPlan",
      pluralDisplayName: "parentCellPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellSpecRequiresGate = defineLink({
  apiName: "cellSpecRequiresGate",
  one: {
    object: objCellSpec,
    metadata: {
      apiName: "requiredGatesViaCellSpecRequiresGate",
      displayName: "requiredGatesViaCellSpecRequiresGate",
      pluralDisplayName: "requiredGatesViaCellSpecRequiresGate",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommonGate,
    metadata: {
      apiName: "referencingCellSpecs",
      displayName: "referencingCellSpecs",
      pluralDisplayName: "referencingCellSpecs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkContractTestValidatesCellPlan = defineLink({
  apiName: "contractTestValidatesCellPlan",
  one: {
    object: objContractTest,
    metadata: {
      apiName: "validatedCellPlans",
      displayName: "validatedCellPlans",
      pluralDisplayName: "validatedCellPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "validatingContractTests",
      displayName: "validatingContractTests",
      pluralDisplayName: "validatingContractTests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityRecordGatesCellPlan = defineLink({
  apiName: "identityRecordGatesCellPlan",
  one: {
    object: objIdentityRecord,
    metadata: {
      apiName: "gatedCellPlans",
      displayName: "gatedCellPlans",
      pluralDisplayName: "gatedCellPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "gatingIdentityRecord",
      displayName: "gatingIdentityRecord",
      pluralDisplayName: "gatingIdentityRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocClaimVerifiesContractTest = defineLink({
  apiName: "docClaimVerifiesContractTest",
  one: {
    object: objDocClaim,
    metadata: {
      apiName: "verifiedContractTests",
      displayName: "verifiedContractTests",
      pluralDisplayName: "verifiedContractTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractTest,
    metadata: {
      apiName: "verifyingDocClaims",
      displayName: "verifyingDocClaims",
      pluralDisplayName: "verifyingDocClaims",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "society6BoundaryToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "society6BoundaryGovernedRecords",
      displayName: "society6BoundaryGovernedRecords",
      pluralDisplayName: "society6BoundaryGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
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
  apiName: "society6BoundaryToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "society6BoundaryDomainItems",
      displayName: "society6BoundaryDomainItems",
      pluralDisplayName: "society6BoundaryDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionComposeCellPlan = defineCreateObjectAction({
  objectType: objCellPlan,
  apiName: "compose-cell-plan",
  displayName: "Compose Cell Plan",
  description: "Compose a new cell plan from available cell specs and gate definitions, producing a pure-function plan without executing side effects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planVersion: reqStr(),
    cellCount: reqInt(),
    gateCount: reqInt(),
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
  description: "Resolve a three-way identity disagreement between actor manifest, DID document, and runtime attestation per ADR-0001.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorDid: reqStr(),
    docDid: reqStr(),
    runtimeDid: reqStr(),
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
  description: "Execute a contract test that introspects cell-specs and validates gate satisfaction without requiring JVM.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testName: reqStr(),
    cellsIntrospected: reqInt(),
    gatesValidated: reqInt(),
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
  description: "Validate a gate predicate expression against current cell spec requirements and egress posture.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    predicateExpression: reqStr(),
    isEgressPermitted: reqBool(),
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
  description: "Verify a documentation claim against the current implementation state using the verify_docs_claims tool.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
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
