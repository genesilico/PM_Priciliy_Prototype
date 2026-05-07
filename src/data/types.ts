export type Confidence = number; // 0-100
export type Score = number; // 0-10
export type ResponseChip = "PR" | "SD" | "PD" | "CR";

export interface PatientFlag {
  label: string;
  tone: "teal" | "red" | "neutral";
  variant: "filled" | "outlined";
  icon: "activity" | "shield" | "alert-triangle" | "sliders";
}

export interface Demographics {
  age: string;
  gender: string;
  ethnicity: string;
  country: string;
  menopausalStatus?: string;
}

export interface Diagnosis {
  primaryCancer: string;
  histology: string;
  laterality: string;
  stage: string;
  tnm: string;
  diagnosisDate: string;
  metastaticSites: string[];
}

export interface TumorBiology {
  subtype: string;
  erStatus: { value: "Positive" | "Negative"; percent?: number };
  prStatus: { value: "Positive" | "Negative"; percent?: number };
  her2Status: { value: "Positive" | "Negative"; ihc?: string };
  fish: string;
}

export interface PerformanceStatus {
  ecog: number;
  karnofsky: number;
}

export interface Comorbidity {
  name: string;
  severity:
    | "Controlled"
    | "Mild"
    | "Moderate"
    | "Severe"
    | "High"
    | "Low";
}

export interface SomaticVariant {
  gene: string;
  variant: string;
  type: string;
  alleleFrequency: number; // percent
  role: "Driver" | "Resistance" | "VUS";
  significance: "Actionable" | "Likely Actionable" | "Unknown";
  evidence: string;
}

export interface Genomics {
  variants: SomaticVariant[];
  tmb: number;
  tmbInterpretation: "Low" | "Intermediate" | "High";
  msi: "Stable" | "MSI-Low" | "MSI-High";
}

export interface PathwayActivity {
  name: string;
  drivers: string[];
  score: number;
  kind: "activated" | "resistance";
}

export interface ExpressionPathways {
  rnaExpression: { gene: string; level: "High" | "Medium" | "Low" }[];
  pathways: PathwayActivity[];
}

export interface ImmuneContexture {
  pdL1Cps: number;
  tmeSubtype: string;
  predictedIoResponse: "High" | "Medium" | "Low";
  cd8: "High" | "Medium" | "Low";
  tregs: "High" | "Medium" | "Low";
  macrophages: "High" | "Medium" | "Low";
}

export interface PathologyRadiology {
  grade: string;
  ki67Percent: number;
  lvi: "Present" | "Absent";
  latestScanDate: string;
  responseAssessment: ResponseChip;
  largestLesionMm: number;
  notes: string;
}

export interface LaboratoryResults {
  hematology: { hemoglobin: string; wbc: string; platelets: string };
  biochemistry: { alt: string; ast: string; glucose: string };
  tumorMarkers: { ca15_3?: string };
}

export interface PriorLine {
  index: number;
  regimen: string;
  durationMonths: number;
  discontinuationReason: string;
  bestResponse: ResponseChip;
}

export interface TreatmentHistory {
  priorLines: PriorLine[];
  current: { regimen: string; intent: "Curative" | "Palliative" | "Adjuvant" };
}

export interface ToxicityResponse {
  risks: { type: string; level: "Low" | "Moderate" | "High" }[];
  latestResponse: ResponseChip;
  assessmentDate: string;
  method: string;
}

export interface PredictedDrug {
  drug: string;
  rationale: string;
  confidence: Confidence;
  bucket: "sensitive" | "resistant";
}

export interface DrugPredictions {
  items: PredictedDrug[];
}

export interface PipelineStage {
  name: string;
  status: "SUCCESS" | "RUNNING" | "FAILED";
}

export interface RecommendationEvidenceRow {
  tier: "I" | "II" | "III" | "IV";
  evidenceType: "Guideline" | "Genomics" | "AI Prediction" | "Caveat";
  statement: string;
  polarity: "Pro+++" | "Pro++" | "Pro+" | "Con---" | "Con--" | "Con-";
}

export interface Recommendation {
  rank: number;
  drug: string;
  preference?: "Preferred";
  tier: "Tier 1" | "Tier 2" | "Not Recommended";
  favorability: "Strongly Favorable" | "Favorable" | "Not Recommended";
  precilyScore: Score;
  confidence: Confidence;
  evidence: RecommendationEvidenceRow[];
}

export interface MolecularLayerCard {
  category:
    | "Somatic Variants"
    | "Copy Number"
    | "Pathway Activation"
    | "Pharmacogenomics"
    | "TME Type";
  observation: string;
  clinicalInterpretation: string;
}
export type MolecularLandscape = MolecularLayerCard[];

export interface MechanisticFlowCell {
  role: "MUTATION" | "PATHWAY" | "MECHANISM" | "THERAPY";
  label: string;
}

export interface MechanisticLayer {
  layer:
    | "Genomic"
    | "Pathway"
    | "Clinical History"
    | "AI Prediction"
    | "Guideline";
  impact: "Low" | "Medium" | "High";
  confidence: Confidence;
  bullets: string[];
}

export interface Mechanistic {
  synthesis: string;
  flow: MechanisticFlowCell[][];
  layers: MechanisticLayer[];
}

export interface DeepEvidence {
  drug: string;
  rank: number;
  favorability: string;
  score: Score;
  drugClass: string;
  mechanismOfAction: string;
  patientSpecificRationale: string;
  genomicEvidence: {
    geneVariant: string;
    type: string;
    af: number;
    role: string;
    civic: { level: "A" | "B" | "C"; id: string };
    therapyTag: string;
    pmid: string;
  }[];
  pathwayEvidence?: {
    pathway: string;
    activity: number;
    tags: string[];
    description: string;
    therapy: string;
    note: string;
  };
  clinicalEvidence?: { source: string; level: string; statement: string }[];
  publicCohort?: {
    trialName: string;
    n: number;
    pfs: string;
    orr: string;
    note: string;
  };
}

export interface ReasoningStep {
  index: number;
  module:
    | "VariantReasoner"
    | "PathwayProfiler"
    | "GuidelineAgent"
    | "DrugResponsePredictor"
    | "DecisionAggregator";
  data: string;
  finding: string;
  confidence: Confidence;
  accent: "purple" | "red" | "yellow" | "teal" | "blue";
}

export interface Patient {
  id: string;
  sex: "Female" | "Male";
  ageYears: number;
  diagnosisSummary: string;
  flags: PatientFlag[];
  demographics: Demographics;
  diagnosis: Diagnosis;
  tumorBiology: TumorBiology;
  performance: PerformanceStatus;
  comorbidities: Comorbidity[];
  genomics: Genomics;
  expressionPathways: ExpressionPathways;
  immuneContexture: ImmuneContexture;
  pathologyRadiology: PathologyRadiology;
  labs: LaboratoryResults;
  treatmentHistory: TreatmentHistory;
  toxicityResponse: ToxicityResponse;
  drugPredictions: DrugPredictions;
  pipeline: PipelineStage[];
  schema: { schema: string; contextVersion: string; curated: string };
  recommendations: Recommendation[];
  molecularLandscape: MolecularLandscape;
  mechanistic: Mechanistic;
  deepEvidence: DeepEvidence[];
  reasoningTrace: ReasoningStep[];
}
