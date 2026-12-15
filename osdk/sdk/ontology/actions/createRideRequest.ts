import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createRideRequest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationLat: {
      displayName: 'DestinationLat';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    destinationLng: {
      displayName: 'DestinationLng';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    originLat: {
      displayName: 'OriginLat';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    originLng: {
      displayName: 'OriginLng';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    postId: {
      displayName: 'PostId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requestedAt: {
      displayName: 'RequestedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new ride request with origin and destination coordinates, setting initial status to pending.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationLat: ActionParam.PrimitiveType<'double'>;

    readonly destinationLng?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originLat: ActionParam.PrimitiveType<'double'>;

    readonly originLng: ActionParam.PrimitiveType<'double'>;

    readonly postId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requestedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new ride request with origin and destination coordinates, setting initial status to pending.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createRideRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createRideRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new ride request with origin and destination coordinates, setting initial status to pending.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} destinationLat
 * @param {ActionParam.PrimitiveType<"double">} [destinationLng]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} originLat
 * @param {ActionParam.PrimitiveType<"double">} originLng
 * @param {ActionParam.PrimitiveType<"string">} [postId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedAt]
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createRideRequest extends ActionDefinition<createRideRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createRideRequest';
    description: 'Creates a new ride request with origin and destination coordinates, setting initial status to pending.';
    displayName: 'Create Ride Request';
    modifiedEntities: {
      RideRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: createRideRequest.ParamsDefinition;
    rid: 'ri.action.create-ride-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-ride-request';

    signatures: createRideRequest.Signatures;
  };
  apiName: 'createRideRequest';
  type: 'action';
  unsanitizedApiName: 'create-ride-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const createRideRequest: createRideRequest = {
  apiName: 'createRideRequest',
  type: 'action',
  unsanitizedApiName: 'create-ride-request',
  osdkMetadata: $osdkMetadata,
};
