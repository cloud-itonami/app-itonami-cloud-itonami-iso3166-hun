export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-hun" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hungarymarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Hun" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hungary Public-Sector Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Hungary's public-sector market-entry compliance, procurement governance, and national cultural heritage catalog under ISO 3166-1 HUN jurisdiction." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hungary-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ComplianceObligation": "entityId",
  "MarketEntryParticipant": "entityId",
  "ProcurementPhase": "entityId",
  "CulturalHeritageEntry": "entityId",
  "GovernanceGate": "entityId",
  "AuditLedgerRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-adoszam-registration": {
    "objectType": "MarketEntryParticipant",
    "primaryKey": "entityId"
  },
  "approve-governance-gate": {
    "objectType": "GovernanceGate",
    "primaryKey": "entityId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "entityId"
  },
  "register-culture-catalog-entry": {
    "objectType": "CulturalHeritageEntry",
    "primaryKey": "entityId"
  },
  "flag-eu-establishment-missing": {
    "objectType": "MarketEntryParticipant",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
