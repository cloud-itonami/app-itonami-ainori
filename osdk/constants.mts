export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ainori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ainori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ainoriridesocial" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAinori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ainori Ride & Social Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Ainori ride-matching and social-posting platform, modelling ride requests, pooled routes, agent dispatch, and social publication lifecycle." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ainori-ride-social-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RideRequest": "requestId",
  "PooledRoute": "routeId",
  "DispatchAgent": "agentId",
  "SocialPost": "postId",
  "RideSession": "sessionId"
} as const;
export const ACTION_BINDINGS = {
  "create-ride-request": {
    "objectType": "RideRequest",
    "primaryKey": "requestId"
  },
  "form-pooled-route": {
    "objectType": "PooledRoute",
    "primaryKey": "routeId"
  },
  "dispatch-agent": {
    "objectType": "DispatchAgent",
    "primaryKey": "agentId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "postId"
  },
  "complete-ride-session": {
    "objectType": "RideSession",
    "primaryKey": "sessionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
