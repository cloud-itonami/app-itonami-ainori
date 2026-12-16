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

export const objRideRequest = defineObject({
  apiName: "RideRequest",
  displayName: "Ride Request",
  pluralDisplayName: "Ride Requests",
  description: "A passenger-initiated request for a ride, tracking origin, destination, and scheduling parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    originLocation: str(),
    destinationLocation: str(),
    requestedPickupTime: ts(),
    passengerCount: int(),
    status: str(),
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

export const objPooledRoute = defineObject({
  apiName: "PooledRoute",
  displayName: "Pooled Route",
  pluralDisplayName: "Pooled Routes",
  description: "A route formed by pooling multiple ride requests along a shared path.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeName: str(),
    totalDistanceKm: dbl(),
    estimatedDurationMin: int(),
    formationTimestamp: ts(),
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

export const objDispatchAgent = defineObject({
  apiName: "DispatchAgent",
  displayName: "Dispatch Agent",
  pluralDisplayName: "Dispatch Agents",
  description: "An autonomous or human agent responsible for matching ride requests to routes and sessions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentName: str(),
    agentType: str(),
    capacity: int(),
    currentLoad: int(),
    lastHeartbeat: ts(),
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

export const objRideSession = defineObject({
  apiName: "RideSession",
  displayName: "Ride Session",
  pluralDisplayName: "Ride Sessions",
  description: "An active ride session linking a passenger to a vehicle and route.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionStart: ts(),
    sessionEnd: ts(),
    fareAmount: dbl(),
    isCompleted: bool(),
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

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A social-media publication generated from ride-session events or route milestones.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    postContent: str(),
    platform: str(),
    publishedAt: ts(),
    isPublished: bool(),
    engagementScore: dbl(),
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

export const linkRideRequestAssignedToRoute = defineLink({
  apiName: "rideRequestAssignedToRoute",
  one: {
    object: objRideRequest,
    metadata: {
      apiName: "assignedRequests",
      displayName: "assignedRequests",
      pluralDisplayName: "assignedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPooledRoute,
    metadata: {
      apiName: "assignedRoute",
      displayName: "assignedRoute",
      pluralDisplayName: "assignedRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPooledRouteOperatedByAgent = defineLink({
  apiName: "pooledRouteOperatedByAgent",
  one: {
    object: objPooledRoute,
    metadata: {
      apiName: "operatedRoutes",
      displayName: "operatedRoutes",
      pluralDisplayName: "operatedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchAgent,
    metadata: {
      apiName: "operatingAgent",
      displayName: "operatingAgent",
      pluralDisplayName: "operatingAgent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRideSessionBelongsToRoute = defineLink({
  apiName: "rideSessionBelongsToRoute",
  one: {
    object: objRideSession,
    metadata: {
      apiName: "sessionRecords",
      displayName: "sessionRecords",
      pluralDisplayName: "sessionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPooledRoute,
    metadata: {
      apiName: "parentRoute",
      displayName: "parentRoute",
      pluralDisplayName: "parentRoute",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRideSessionGeneratedPost = defineLink({
  apiName: "rideSessionGeneratedPost",
  one: {
    object: objRideSession,
    metadata: {
      apiName: "generatedPosts",
      displayName: "generatedPosts",
      pluralDisplayName: "generatedPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocialPost,
    metadata: {
      apiName: "sourceSession",
      displayName: "sourceSession",
      pluralDisplayName: "sourceSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchAgentMonitorsRequest = defineLink({
  apiName: "dispatchAgentMonitorsRequest",
  one: {
    object: objDispatchAgent,
    metadata: {
      apiName: "monitoredRequests",
      displayName: "monitoredRequests",
      pluralDisplayName: "monitoredRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRideRequest,
    metadata: {
      apiName: "monitoredBy",
      displayName: "monitoredBy",
      pluralDisplayName: "monitoredBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiAinoriRideDispatchToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAinoriRideDispatchGovernedRecords",
      displayName: "itonamiAinoriRideDispatchGovernedRecords",
      pluralDisplayName: "itonamiAinoriRideDispatchGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRideRequest,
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
  apiName: "itonamiAinoriRideDispatchToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiAinoriRideDispatchDomainItems",
      displayName: "itonamiAinoriRideDispatchDomainItems",
      pluralDisplayName: "itonamiAinoriRideDispatchDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRideRequest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionCreateRideRequest = defineCreateObjectAction({
  objectType: objRideRequest,
  apiName: "create-ride-request",
  displayName: "Create Ride Request",
  description: "Creates a new ride request with origin, destination, and pickup time, computing the validation digest for admission control.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    originLocation: reqStr(),
    destinationLocation: reqStr(),
    requestedPickupTime: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFormPooledRoute = defineCreateObjectAction({
  objectType: objPooledRoute,
  apiName: "form-pooled-route",
  displayName: "Form Pooled Route",
  description: "Aggregates compatible ride requests into a pooled route, calculating distance and estimated duration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeName: reqStr(),
    totalDistanceKm: reqDbl(),
    estimatedDurationMin: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchAgent = defineCreateObjectAction({
  objectType: objDispatchAgent,
  apiName: "dispatch-agent",
  displayName: "Dispatch Agent",
  description: "Assigns a dispatch agent to a pooled route, updating agent load and heartbeat tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentName: reqStr(),
    agentType: reqStr(),
    capacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteRideSession = defineCreateObjectAction({
  objectType: objRideSession,
  apiName: "complete-ride-session",
  displayName: "Complete Ride Session",
  description: "Marks a ride session as completed, recording the end timestamp and final fare calculation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionStart: reqTs(),
    sessionEnd: reqTs(),
    fareAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishSocialPost = defineCreateObjectAction({
  objectType: objSocialPost,
  apiName: "publish-social-post",
  displayName: "Publish Social Post",
  description: "Publishes a social post derived from a ride session, setting the published flag and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    postContent: reqStr(),
    platform: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
