import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateForeignInvestmentScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approved: {
      displayName: 'Approved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    foreignOwnershipPercent: {
      displayName: 'ForeignOwnershipPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    restrictedSector: {
      displayName: 'RestrictedSector';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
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
   * Starts a new Foreign Investment Act screening for a foreign-controlled entity.
   */
  export interface Params {
    readonly approved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly foreignOwnershipPercent: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly restrictedSector?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Starts a new Foreign Investment Act screening for a foreign-controlled entity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateForeignInvestmentScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateForeignInvestmentScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Starts a new Foreign Investment Act screening for a foreign-controlled entity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [approved]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} foreignOwnershipPercent
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [restrictedSector]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateForeignInvestmentScreening extends ActionDefinition<initiateForeignInvestmentScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateForeignInvestmentScreening';
    description: 'Starts a new Foreign Investment Act screening for a foreign-controlled entity.';
    displayName: 'Initiate Foreign Investment Screening';
    modifiedEntities: {
      ForeignInvestmentScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateForeignInvestmentScreening.ParamsDefinition;
    rid: 'ri.action.initiate-foreign-investment-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-foreign-investment-screening';

    signatures: initiateForeignInvestmentScreening.Signatures;
  };
  apiName: 'initiateForeignInvestmentScreening';
  type: 'action';
  unsanitizedApiName: 'initiate-foreign-investment-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateForeignInvestmentScreening: initiateForeignInvestmentScreening = {
  apiName: 'initiateForeignInvestmentScreening',
  type: 'action',
  unsanitizedApiName: 'initiate-foreign-investment-screening',
  osdkMetadata: $osdkMetadata,
};
