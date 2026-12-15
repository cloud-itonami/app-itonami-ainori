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
  description: "Common governed interface for cloud-itonami/app-itonami-ainori under ADR-2608130100 and ADR-0093.",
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

export const objRideRequest = defineObject({
  apiName: "RideRequest",
  displayName: "Ride Request",
  pluralDisplayName: "Ride Requests",
  description: "A user-initiated request for a ride, tracked through its lifecycle from creation to fulfilment.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    originLat: dbl(),
    originLng: dbl(),
    destinationLat: dbl(),
    destinationLng: dbl(),
    requestedAt: ts(),
    status: str(),
    postId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPooledRoute = defineObject({
  apiName: "PooledRoute",
  displayName: "Pooled Route",
  pluralDisplayName: "Pooled Routes",
  description: "A shared route that aggregates multiple ride requests into a single optimised path.",
  primaryKeyPropertyApiName: "routeId",
  titlePropertyApiName: "routeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    routeId: str(),
    totalDistanceKm: dbl(),
    passengerCapacity: int(),
    isActive: bool(),
    estimatedDurationMin: int(),
    requestId: str(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchAgent = defineObject({
  apiName: "DispatchAgent",
  displayName: "Dispatch Agent",
  pluralDisplayName: "Dispatch Agents",
  description: "An autonomous agent responsible for matching ride requests to pooled routes and dispatching vehicles.",
  primaryKeyPropertyApiName: "agentId",
  titlePropertyApiName: "agentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    agentId: str(),
    agentName: str(),
    capacity: int(),
    lastActiveAt: ts(),
    isOnline: bool(),
    regionCode: str(),
    routeId: str(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocialPost = defineObject({
  apiName: "SocialPost",
  displayName: "Social Post",
  pluralDisplayName: "Social Posts",
  description: "A user-generated social media post managed through a state machine, covering draft, review, and published states.",
  primaryKeyPropertyApiName: "postId",
  titlePropertyApiName: "postId",
  implementsInterfaces: interfaceMapping,
  properties: {
    postId: str(),
    content: str(),
    state: str(),
    publishedAt: ts(),
    likeCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRideSession = defineObject({
  apiName: "RideSession",
  displayName: "Ride Session",
  pluralDisplayName: "Ride Sessions",
  description: "An active ride session linking a passenger to a specific pooled route and dispatch agent.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    startedAt: ts(),
    endedAt: ts(),
    fareAmount: dbl(),
    isCompleted: bool(),
    distanceTravelledKm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRequestAssignedToRoute = defineLink({
  apiName: "requestAssignedToRoute",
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
      apiName: "route",
      displayName: "route",
      pluralDisplayName: "route",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const linkRouteManagedByAgent = defineLink({
  apiName: "routeManagedByAgent",
  one: {
    object: objPooledRoute,
    metadata: {
      apiName: "managedRoutes",
      displayName: "managedRoutes",
      pluralDisplayName: "managedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchAgent,
    metadata: {
      apiName: "agent",
      displayName: "agent",
      pluralDisplayName: "agent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "routeId",
});

export const linkSessionBelongsToRoute = defineLink({
  apiName: "sessionBelongsToRoute",
  one: {
    object: objRideSession,
    metadata: {
      apiName: "routeSessions",
      displayName: "routeSessions",
      pluralDisplayName: "routeSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPooledRoute,
    metadata: {
      apiName: "routeRef3",
      displayName: "routeRef3",
      pluralDisplayName: "routeRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkPostReferencesRide = defineLink({
  apiName: "postReferencesRide",
  one: {
    object: objSocialPost,
    metadata: {
      apiName: "referencingPosts",
      displayName: "referencingPosts",
      pluralDisplayName: "referencingPosts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRideRequest,
    metadata: {
      apiName: "rideRequest",
      displayName: "rideRequest",
      pluralDisplayName: "rideRequest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "postId",
});

export const linkSessionDispatchedByAgent = defineLink({
  apiName: "sessionDispatchedByAgent",
  one: {
    object: objRideSession,
    metadata: {
      apiName: "dispatchedSessions",
      displayName: "dispatchedSessions",
      pluralDisplayName: "dispatchedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchAgent,
    metadata: {
      apiName: "agentRef5",
      displayName: "agentRef5",
      pluralDisplayName: "agentRef5",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const actionCreateRideRequest = defineCreateObjectAction({
  objectType: objRideRequest,
  apiName: "create-ride-request",
  displayName: "Create Ride Request",
  description: "Creates a new ride request with origin and destination coordinates, setting initial status to pending.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    originLat: reqDbl(),
    originLng: reqDbl(),
    destinationLat: reqDbl(),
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
  description: "Aggregates multiple pending ride requests into a new pooled route with calculated distance and capacity.",
  status: "active",
  parameterConfiguration: {
    routeId: reqStr(),
    totalDistanceKm: reqDbl(),
    passengerCapacity: reqInt(),
    isActive: reqBool(),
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
  description: "Assigns a dispatch agent to manage a set of pooled routes within a geographic region.",
  status: "active",
  parameterConfiguration: {
    agentId: reqStr(),
    agentName: reqStr(),
    capacity: reqInt(),
    lastActiveAt: reqTs(),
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
  description: "Transitions a social post from approved state to published, recording the publication timestamp.",
  status: "active",
  parameterConfiguration: {
    postId: reqStr(),
    content: reqStr(),
    state: reqStr(),
    publishedAt: reqTs(),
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
  description: "Marks a ride session as completed, recording the end timestamp, fare, and distance travelled.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    fareAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
