export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ainori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ainori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiainoriridedispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAinori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ainori Ride Dispatch Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ride-request lifecycle, pooled-route formation, dispatch-agent coordination, ride-session tracking, and social-publication governance within the Itonami AINORI mobility platform." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiAinoriRideDispatchToRepositoryAnchor",
    "fromObject": "RideRequest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiAinoriRideDispatchToCanonicalParent",
    "fromObject": "RideRequest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-ainori-ride-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RideRequest": "entityId",
  "PooledRoute": "entityId",
  "DispatchAgent": "entityId",
  "RideSession": "entityId",
  "SocialPost": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-ride-request": {
    "objectType": "RideRequest",
    "primaryKey": "entityId"
  },
  "form-pooled-route": {
    "objectType": "PooledRoute",
    "primaryKey": "entityId"
  },
  "dispatch-agent": {
    "objectType": "DispatchAgent",
    "primaryKey": "entityId"
  },
  "complete-ride-session": {
    "objectType": "RideSession",
    "primaryKey": "entityId"
  },
  "publish-social-post": {
    "objectType": "SocialPost",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
