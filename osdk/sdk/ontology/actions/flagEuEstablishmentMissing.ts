import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagEuEstablishmentMissing {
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
   * Applies the 'eu-establishment-missing' compliance flag to a participant, triggering remediation obligations and blocking cross-border procurement eligibility.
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
     * Applies the 'eu-establishment-missing' compliance flag to a participant, triggering remediation obligations and blocking cross-border procurement eligibility.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagEuEstablishmentMissing.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagEuEstablishmentMissing.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies the 'eu-establishment-missing' compliance flag to a participant, triggering remediation obligations and blocking cross-border procurement eligibility.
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
export interface flagEuEstablishmentMissing extends ActionDefinition<flagEuEstablishmentMissing.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagEuEstablishmentMissing';
    description: "Applies the 'eu-establishment-missing' compliance flag to a participant, triggering remediation obligations and blocking cross-border procurement eligibility.";
    displayName: 'Flag EU Establishment Missing';
    modifiedEntities: {
      MarketEntryParticipant: {
        created: true;
        modified: false;
      };
    };
    parameters: flagEuEstablishmentMissing.ParamsDefinition;
    rid: 'ri.action.flag-eu-establishment-missing';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-eu-establishment-missing';

    signatures: flagEuEstablishmentMissing.Signatures;
  };
  apiName: 'flagEuEstablishmentMissing';
  type: 'action';
  unsanitizedApiName: 'flag-eu-establishment-missing';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagEuEstablishmentMissing: flagEuEstablishmentMissing = {
  apiName: 'flagEuEstablishmentMissing',
  type: 'action',
  unsanitizedApiName: 'flag-eu-establishment-missing',
  osdkMetadata: $osdkMetadata,
};
