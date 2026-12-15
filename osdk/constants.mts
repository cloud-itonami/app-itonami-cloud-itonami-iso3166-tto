export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tto" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.clouditonamiiso3166tto" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tto" as const;
export const ONTOLOGY_DISPLAY_NAME = "Trinidad and Tobago Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering Trinidad and Tobago procurement registration, tax/business registration, Foreign Investment Act screening, and regula" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/cloud-itonami-iso3166-tto-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegistration": "entityId",
  "TaxRegistration": "entityId",
  "ForeignInvestmentScreening": "entityId",
  "ComplianceGovernor": "entityId",
  "RegulatoryStatute": "entityId",
  "MarketEntryPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-procurement-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "entityId"
  },
  "update-tax-compliance-status": {
    "objectType": "TaxRegistration",
    "primaryKey": "entityId"
  },
  "initiate-foreign-investment-screening": {
    "objectType": "ForeignInvestmentScreening",
    "primaryKey": "entityId"
  },
  "escalate-governor-enforcement": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "complete-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
