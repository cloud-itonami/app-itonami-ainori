import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace formPooledRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    estimatedDurationMin: {
      displayName: 'EstimatedDurationMin';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    passengerCapacity: {
      displayName: 'PassengerCapacity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    routeId: {
      displayName: 'RouteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalDistanceKm: {
      displayName: 'TotalDistanceKm';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Aggregates multiple pending ride requests into a new pooled route with calculated distance and capacity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDurationMin?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly passengerCapacity: ActionParam.PrimitiveType<'integer'>;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly routeId: ActionParam.PrimitiveType<'string'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalDistanceKm: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Aggregates multiple pending ride requests into a new pooled route with calculated distance and capacity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: formPooledRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<formPooledRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Aggregates multiple pending ride requests into a new pooled route with calculated distance and capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedDurationMin]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"integer">} passengerCapacity
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"string">} routeId
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"double">} totalDistanceKm
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface formPooledRoute extends ActionDefinition<formPooledRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'formPooledRoute';
    description: 'Aggregates multiple pending ride requests into a new pooled route with calculated distance and capacity.';
    displayName: 'Form Pooled Route';
    modifiedEntities: {
      PooledRoute: {
        created: true;
        modified: false;
      };
    };
    parameters: formPooledRoute.ParamsDefinition;
    rid: 'ri.action.form-pooled-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'form-pooled-route';

    signatures: formPooledRoute.Signatures;
  };
  apiName: 'formPooledRoute';
  type: 'action';
  unsanitizedApiName: 'form-pooled-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const formPooledRoute: formPooledRoute = {
  apiName: 'formPooledRoute',
  type: 'action',
  unsanitizedApiName: 'form-pooled-route',
  osdkMetadata: $osdkMetadata,
};
