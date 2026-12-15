import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernanceGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approverRole: {
      displayName: 'ApproverRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditTrailRequired: {
      displayName: 'AuditTrailRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    autoApprove: {
      displayName: 'AutoApprove';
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
    gateCode: {
      displayName: 'GateCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateLabel: {
      displayName: 'GateLabel';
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
   * Records an approval decision at the specified governance gate, creating an immutable audit ledger entry and enabling transition to the next procurement phase.
   */
  export interface Params {
    readonly approverRole: ActionParam.PrimitiveType<'string'>;

    readonly auditTrailRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly autoApprove?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateCode: ActionParam.PrimitiveType<'string'>;

    readonly gateLabel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an approval decision at the specified governance gate, creating an immutable audit ledger entry and enabling transition to the next procurement phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernanceGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernanceGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an approval decision at the specified governance gate, creating an immutable audit ledger entry and enabling transition to the next procurement phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} approverRole
 * @param {ActionParam.PrimitiveType<"boolean">} [auditTrailRequired]
 * @param {ActionParam.PrimitiveType<"boolean">} [autoApprove]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} gateCode
 * @param {ActionParam.PrimitiveType<"string">} gateLabel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernanceGate extends ActionDefinition<approveGovernanceGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernanceGate';
    description: 'Records an approval decision at the specified governance gate, creating an immutable audit ledger entry and enabling transition to the next procurement phase.';
    displayName: 'Approve Governance Gate';
    modifiedEntities: {
      GovernanceGate: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernanceGate.ParamsDefinition;
    rid: 'ri.action.approve-governance-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governance-gate';

    signatures: approveGovernanceGate.Signatures;
  };
  apiName: 'approveGovernanceGate';
  type: 'action';
  unsanitizedApiName: 'approve-governance-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernanceGate: approveGovernanceGate = {
  apiName: 'approveGovernanceGate',
  type: 'action',
  unsanitizedApiName: 'approve-governance-gate',
  osdkMetadata: $osdkMetadata,
};
