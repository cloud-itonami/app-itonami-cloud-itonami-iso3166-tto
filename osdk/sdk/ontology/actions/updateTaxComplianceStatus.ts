import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateTaxComplianceStatus {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    compliant: {
      displayName: 'Compliant';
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
    filingFrequency: {
      displayName: 'FilingFrequency';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    registrationType: {
      displayName: 'RegistrationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxIdNumber: {
      displayName: 'TaxIdNumber';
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
   * Updates the compliance standing of an existing tax registration record.
   */
  export interface Params {
    readonly compliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingFrequency?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly registrationType: ActionParam.PrimitiveType<'string'>;

    readonly taxIdNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the compliance standing of an existing tax registration record.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateTaxComplianceStatus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateTaxComplianceStatus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the compliance standing of an existing tax registration record.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [compliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [filingFrequency]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} registrationType
 * @param {ActionParam.PrimitiveType<"string">} taxIdNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateTaxComplianceStatus extends ActionDefinition<updateTaxComplianceStatus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateTaxComplianceStatus';
    description: 'Updates the compliance standing of an existing tax registration record.';
    displayName: 'Update Tax Compliance Status';
    modifiedEntities: {
      TaxRegistration: {
        created: true;
        modified: false;
      };
    };
    parameters: updateTaxComplianceStatus.ParamsDefinition;
    rid: 'ri.action.update-tax-compliance-status';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-tax-compliance-status';

    signatures: updateTaxComplianceStatus.Signatures;
  };
  apiName: 'updateTaxComplianceStatus';
  type: 'action';
  unsanitizedApiName: 'update-tax-compliance-status';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateTaxComplianceStatus: updateTaxComplianceStatus = {
  apiName: 'updateTaxComplianceStatus',
  type: 'action',
  unsanitizedApiName: 'update-tax-compliance-status',
  osdkMetadata: $osdkMetadata,
};
