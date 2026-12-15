import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAdoszamRegistration {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adoszam: {
      displayName: 'Adoszam';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    adoszamVerified: {
      displayName: 'AdoszamVerified';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    jurisdictionIso3: {
      displayName: 'JurisdictionIso3';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    legalName: {
      displayName: 'LegalName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Initiates verification of the participant's Hungarian tax identification number (adoszam) against the NAV registry and updates the adoszamVerified flag accordingly.
   */
  export interface Params {
    readonly adoszam: ActionParam.PrimitiveType<'string'>;

    readonly adoszamVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionIso3?: ActionParam.PrimitiveType<'string'> | null;

    readonly legalName: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates verification of the participant's Hungarian tax identification number (adoszam) against the NAV registry and updates the adoszamVerified flag accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAdoszamRegistration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAdoszamRegistration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates verification of the participant's Hungarian tax identification number (adoszam) against the NAV registry and updates the adoszamVerified flag accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} adoszam
 * @param {ActionParam.PrimitiveType<"boolean">} adoszamVerified
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [jurisdictionIso3]
 * @param {ActionParam.PrimitiveType<"string">} legalName
 * @param {ActionParam.PrimitiveType<"timestamp">} [registrationDate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAdoszamRegistration extends ActionDefinition<verifyAdoszamRegistration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAdoszamRegistration';
    description: "Initiates verification of the participant's Hungarian tax identification number (adoszam) against the NAV registry and updates the adoszamVerified flag accordingly.";
    displayName: 'Verify Adoszam Registration';
    modifiedEntities: {
      MarketEntryParticipant: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAdoszamRegistration.ParamsDefinition;
    rid: 'ri.action.verify-adoszam-registration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-adoszam-registration';

    signatures: verifyAdoszamRegistration.Signatures;
  };
  apiName: 'verifyAdoszamRegistration';
  type: 'action';
  unsanitizedApiName: 'verify-adoszam-registration';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAdoszamRegistration: verifyAdoszamRegistration = {
  apiName: 'verifyAdoszamRegistration',
  type: 'action',
  unsanitizedApiName: 'verify-adoszam-registration',
  osdkMetadata: $osdkMetadata,
};
