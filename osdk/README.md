<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ainori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ainori-v1`
- **Display Name**: Ainori Ride Dispatch Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiAinoriRideDispatchToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiAinoriRideDispatchToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `RideRequest` (PK: `entityId`) — A passenger-initiated request for a ride, tracking origin, destination, and scheduling parameters.
- `PooledRoute` (PK: `entityId`) — A route formed by pooling multiple ride requests along a shared path.
- `DispatchAgent` (PK: `entityId`) — An autonomous or human agent responsible for matching ride requests to routes and sessions.
- `RideSession` (PK: `entityId`) — An active ride session linking a passenger to a vehicle and route.
- `SocialPost` (PK: `entityId`) — A social-media publication generated from ride-session events or route milestones.
