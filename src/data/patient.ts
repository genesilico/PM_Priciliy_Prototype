import type { Patient } from "./types";

export const patient: Patient = {
  id: "P-BC-2026-004",
  sex: "Female",
  ageYears: 63,
  diagnosisSummary: "Breast Cancer • Stage IV • HR+ HER2-",
  flags: [
    { label: "Actionable Mutation", tone: "teal", variant: "filled", icon: "activity" },
    { label: "Resistance", tone: "red", variant: "outlined", icon: "shield" },
    { label: "IO Deprioritized", tone: "neutral", variant: "outlined", icon: "alert-triangle" },
    { label: "Dose Adjustment", tone: "neutral", variant: "outlined", icon: "sliders" },
  ],
  schema: {
    schema: "ICPCM v1.2.0",
    contextVersion: "v3.4",
    curated: "2026-03-18",
  },
  pipeline: [
    { name: "Clinical ETL", status: "SUCCESS" },
    { name: "Genomics ETL", status: "SUCCESS" },
    { name: "Pathology ETL", status: "SUCCESS" },
    { name: "Radiology ETL", status: "SUCCESS" },
    { name: "Expression ETL", status: "SUCCESS" },
    { name: "Variant Annotation Inference", status: "SUCCESS" },
    { name: "Pathway Activity Inference", status: "SUCCESS" },
    { name: "TME Inference", status: "SUCCESS" },
    { name: "Drug Response Inference", status: "SUCCESS" },
    { name: "Toxicity Inference", status: "SUCCESS" },
    { name: "Response Assessment Inference", status: "SUCCESS" },
  ],
  demographics: {
    age: "63 years",
    gender: "Female",
    ethnicity: "South Asian",
    country: "India",
    menopausalStatus: "Post-menopausal",
  },
  diagnosis: {
    primaryCancer: "Breast Cancer",
    histology: "Invasive Ductal Carcinoma",
    laterality: "Left",
    stage: "Stage IV",
    tnm: "T3 N2 M1",
    diagnosisDate: "2023-11-12",
    metastaticSites: ["Bone", "Liver"],
  },
  tumorBiology: {
    subtype: "HR+ HER2-",
    erStatus: { value: "Positive", percent: 85 },
    prStatus: { value: "Negative" },
    her2Status: { value: "Negative", ihc: "IHC 1+" },
    fish: "NotAmplified",
  },
  performance: { ecog: 1, karnofsky: 80 },
  comorbidities: [
    { name: "Hypertension", severity: "Controlled" },
    { name: "Type 2 Diabetes", severity: "Moderate" },
  ],
  genomics: {
    variants: [
      {
        gene: "PIK3CA",
        variant: "H1047R",
        type: "Missense",
        alleleFrequency: 32,
        role: "Driver",
        significance: "Actionable",
        evidence: "CIViC A",
      },
      {
        gene: "ESR1",
        variant: "D538G",
        type: "Missense",
        alleleFrequency: 18,
        role: "Resistance",
        significance: "Actionable",
        evidence: "CIViC A",
      },
    ],
    tmb: 5.6,
    tmbInterpretation: "Low",
    msi: "Stable",
  },
  expressionPathways: {
    rnaExpression: [
      { gene: "PIK3CA", level: "High" },
      { gene: "ESR1", level: "High" },
      { gene: "PTEN", level: "Low" },
    ],
    pathways: [
      {
        name: "PI3K / AKT / mTOR",
        drivers: ["PIK3CA_H1047R"],
        score: 0.91,
        kind: "activated",
      },
      {
        name: "Estrogen / Receptor / Signaling",
        drivers: ["ESR1_D538G"],
        score: 0.88,
        kind: "resistance",
      },
    ],
  },
  immuneContexture: {
    pdL1Cps: 3,
    tmeSubtype: "Excluded",
    predictedIoResponse: "Low",
    cd8: "Low",
    tregs: "High",
    macrophages: "Medium",
  },
  pathologyRadiology: {
    grade: "Grade 2",
    ki67Percent: 28,
    lvi: "Present",
    latestScanDate: "2026-02-10",
    responseAssessment: "PD",
    largestLesionMm: 42,
    notes: "new hepatic lesions",
  },
  labs: {
    hematology: { hemoglobin: "10.8 g/dL", wbc: "5,200", platelets: "210,000" },
    biochemistry: { alt: "58 U/L", ast: "62 U/L", glucose: "178 mg/dL" },
    tumorMarkers: { ca15_3: "145 U/mL" },
  },
  treatmentHistory: {
    priorLines: [
      {
        index: 1,
        regimen: "Letrozole + Palbociclib",
        durationMonths: 8.5,
        discontinuationReason: "progressed",
        bestResponse: "PR",
      },
      {
        index: 2,
        regimen: "Fulvestrant",
        durationMonths: 5,
        discontinuationReason: "biochemical progression",
        bestResponse: "SD",
      },
      {
        index: 3,
        regimen: "Capecitabine",
        durationMonths: 6.5,
        discontinuationReason: "toxicity",
        bestResponse: "PR",
      },
      {
        index: 4,
        regimen: "Alpelisib + Fulvestrant",
        durationMonths: 4.5,
        discontinuationReason: "hyperglycemia + progression",
        bestResponse: "SD",
      },
    ],
    current: {
      regimen: "Supportive care / evaluation for next-line",
      intent: "Palliative",
    },
  },
  toxicityResponse: {
    risks: [
      { type: "Hepatic", level: "Moderate" },
      { type: "Hematologic", level: "Low" },
      { type: "Metabolic", level: "High" },
    ],
    latestResponse: "PD",
    assessmentDate: "2026-02-10",
    method: "RECIST",
  },
  drugPredictions: {
    items: [
      {
        drug: "Elacestrant",
        rationale: "ESR1 mutation-driven SERD sensitivity",
        confidence: 88,
        bucket: "sensitive",
      },
      {
        drug: "Capivasertib + Fulvestrant",
        rationale: "PI3K/AKT activation",
        confidence: 81,
        bucket: "sensitive",
      },
      {
        drug: "Everolimus + Exemestane",
        rationale: "mTOR activation",
        confidence: 72,
        bucket: "sensitive",
      },
      {
        drug: "Aromatase Inhibitors",
        rationale: "ESR1 LBD mutation",
        confidence: 0,
        bucket: "resistant",
      },
      {
        drug: "Single-agent Fulvestrant",
        rationale: "prior exposure + ESR1 mutation",
        confidence: 0,
        bucket: "resistant",
      },
    ],
  },
  recommendations: [
    {
      rank: 1,
      drug: "Elacestrant",
      preference: "Preferred",
      tier: "Tier 1",
      favorability: "Strongly Favorable",
      precilyScore: 9.2,
      confidence: 88,
      evidence: [
        {
          tier: "I",
          evidenceType: "Guideline",
          statement:
            "FDA-approved SERD for ER+/HER2- metastatic breast cancer with ESR1 mutation after prior endocrine therapy.",
          polarity: "Pro+++",
        },
        {
          tier: "I",
          evidenceType: "Genomics",
          statement:
            "ESR1 D538G ligand-binding domain mutation predicts SERD activity over aromatase inhibitors.",
          polarity: "Pro+++",
        },
        {
          tier: "II",
          evidenceType: "AI Prediction",
          statement:
            "Multi-omic predictor estimates 88% probability of clinical benefit.",
          polarity: "Pro++",
        },
        {
          tier: "III",
          evidenceType: "Caveat",
          statement:
            "Limited concurrent CDK4/6 data — monotherapy preferred until trial readouts mature.",
          polarity: "Con-",
        },
      ],
    },
    {
      rank: 2,
      drug: "Capivasertib + Fulvestrant",
      tier: "Tier 1",
      favorability: "Favorable",
      precilyScore: 8.1,
      confidence: 81,
      evidence: [
        {
          tier: "I",
          evidenceType: "Guideline",
          statement:
            "CAPItello-291 supports capivasertib + fulvestrant for AKT pathway-altered HR+ HER2- mBC.",
          polarity: "Pro+++",
        },
        {
          tier: "I",
          evidenceType: "Genomics",
          statement: "PIK3CA H1047R activates AKT signaling — direct biomarker.",
          polarity: "Pro+++",
        },
        {
          tier: "II",
          evidenceType: "AI Prediction",
          statement:
            "Pathway activation score 0.91 aligns with predicted sensitivity.",
          polarity: "Pro++",
        },
        {
          tier: "III",
          evidenceType: "Caveat",
          statement:
            "Prior alpelisib exposure may attenuate response; monitor closely.",
          polarity: "Con--",
        },
      ],
    },
    {
      rank: 3,
      drug: "Everolimus + Exemestane",
      tier: "Tier 2",
      favorability: "Favorable",
      precilyScore: 7.2,
      confidence: 72,
      evidence: [
        {
          tier: "II",
          evidenceType: "Guideline",
          statement:
            "BOLERO-2 supports everolimus + exemestane in HR+ HER2- mBC after prior endocrine therapy.",
          polarity: "Pro++",
        },
        {
          tier: "II",
          evidenceType: "AI Prediction",
          statement: "mTOR activation supports targeted combination.",
          polarity: "Pro+",
        },
        {
          tier: "III",
          evidenceType: "Caveat",
          statement: "Stomatitis and hyperglycemia require active monitoring.",
          polarity: "Con-",
        },
      ],
    },
    {
      rank: 4,
      drug: "Immunotherapy (Pembrolizumab)",
      tier: "Not Recommended",
      favorability: "Not Recommended",
      precilyScore: 1.8,
      confidence: 5,
      evidence: [
        {
          tier: "II",
          evidenceType: "AI Prediction",
          statement:
            "TME 'Excluded' subtype with PD-L1 CPS 3 and high Tregs predicts low IO benefit.",
          polarity: "Con---",
        },
        {
          tier: "I",
          evidenceType: "Guideline",
          statement:
            "Not indicated for HR+ HER2- without high TMB or MSI-High.",
          polarity: "Con---",
        },
      ],
    },
  ],
  molecularLandscape: [
    {
      category: "Somatic Variants",
      observation:
        "PIK3CA H1047R (32% AF) — driver missense; ESR1 D538G (18% AF) — endocrine resistance.",
      clinicalInterpretation:
        "Two actionable variants supporting SERD and AKT-pathway-targeted combinations.",
    },
    {
      category: "Copy Number",
      observation: "No focal amplifications or deletions of clinical relevance.",
      clinicalInterpretation:
        "Copy number landscape is neutral — does not modify therapy ranking.",
    },
    {
      category: "Pathway Activation",
      observation:
        "PI3K/AKT/mTOR activity 0.91 (high); Estrogen receptor signaling 0.88 (high).",
      clinicalInterpretation:
        "Strong rationale for AKT-pathway and SERD-class agents over chemotherapy.",
    },
    {
      category: "Pharmacogenomics",
      observation: "CYP2D6 normal metabolizer; UGT1A1 *1/*1.",
      clinicalInterpretation:
        "Standard dosing for endocrine and small-molecule therapies.",
    },
    {
      category: "TME Type",
      observation:
        "Excluded TME with PD-L1 CPS 3, high Tregs, low CD8+ infiltration.",
      clinicalInterpretation:
        "Cold immune contexture — single-agent IO unlikely to benefit; deprioritize.",
    },
  ],
  mechanistic: {
    synthesis:
      "Endocrine resistance is driven by ESR1 D538G ligand-binding domain mutation, which keeps ER signaling active despite aromatase blockade. Concurrently, PIK3CA H1047R activates the PI3K/AKT/mTOR axis, providing a parallel growth signal. The combined molecular picture supports SERD therapy targeting mutant ER and AKT-pathway inhibition in selected patients.",
    flow: [
      [
        { role: "MUTATION", label: "ESR1 D538G" },
        { role: "PATHWAY", label: "ER Signaling Activation" },
        { role: "MECHANISM", label: "Endocrine Resistance" },
        { role: "THERAPY", label: "Elacestrant" },
      ],
      [
        { role: "MUTATION", label: "PIK3CA H1047R" },
        { role: "PATHWAY", label: "PI3K/AKT/mTOR Activation" },
        { role: "MECHANISM", label: "Targetable Driver" },
        { role: "THERAPY", label: "Capivasertib" },
      ],
    ],
    layers: [
      {
        layer: "Genomic",
        impact: "High",
        confidence: 96,
        bullets: [
          "ESR1 D538G — LBD mutation, ligand-independent ER activity.",
          "PIK3CA H1047R — kinase domain hotspot, gain-of-function.",
          "Both variants confirmed in ctDNA and tissue NGS.",
        ],
      },
      {
        layer: "Pathway",
        impact: "High",
        confidence: 91,
        bullets: [
          "PI3K/AKT/mTOR activity 0.91 across transcriptomic signature.",
          "ER signaling activity 0.88 — sustained despite endocrine therapy.",
        ],
      },
      {
        layer: "Clinical History",
        impact: "Medium",
        confidence: 88,
        bullets: [
          "Progression on AI + CDK4/6, fulvestrant, and chemotherapy.",
          "Alpelisib + fulvestrant discontinued for hyperglycemia and progression.",
        ],
      },
      {
        layer: "AI Prediction",
        impact: "High",
        confidence: 87,
        bullets: [
          "Predictor ranks Elacestrant 88%, Capivasertib + Fulvestrant 81%.",
          "Single-agent IO ranked low (5%) due to excluded TME.",
        ],
      },
      {
        layer: "Guideline",
        impact: "High",
        confidence: 100,
        bullets: [
          "Elacestrant — FDA approved for ESR1-mutant HR+ HER2- mBC.",
          "Capivasertib + fulvestrant — CAPItello-291 supports AKT-pathway-altered patients.",
        ],
      },
    ],
  },
  deepEvidence: [
    {
      drug: "Elacestrant",
      rank: 1,
      favorability: "Strongly Favorable",
      score: 9.2,
      drugClass: "Oral SERD (selective estrogen receptor degrader)",
      mechanismOfAction:
        "Binds and degrades the estrogen receptor, blocking ligand-independent signaling driven by ESR1 ligand-binding domain mutations such as D538G.",
      patientSpecificRationale:
        "Patient harbors ESR1 D538G with prior progression on AI and fulvestrant. Elacestrant is FDA-approved precisely for this scenario and is preferred over re-challenge with aromatase inhibitors.",
      genomicEvidence: [
        {
          geneVariant: "ESR1 D538G",
          type: "Missense",
          af: 18,
          role: "Resistance",
          civic: { level: "A", id: "EID-2891" },
          therapyTag: "Elacestrant",
          pmid: "PMID: 36926285",
        },
      ],
      pathwayEvidence: {
        pathway: "Estrogen Receptor Signaling",
        activity: 0.88,
        tags: ["ESR1_D538G"],
        description:
          "Pathway remains active despite estrogen depletion — characteristic of ligand-independent ER mutations.",
        therapy: "Elacestrant",
        note: "SERD activity exceeds AI in mutant background.",
      },
      clinicalEvidence: [
        {
          source: "FDA Label",
          level: "A",
          statement:
            "Indicated for postmenopausal women with ER+/HER2-, ESR1-mutated advanced or metastatic breast cancer following progression on at least one line of endocrine therapy.",
        },
        {
          source: "NCCN Breast 2.2026",
          level: "A",
          statement:
            "Elacestrant is a preferred option for ESR1-mutant HR+/HER2- mBC in the post-AI/CDK4/6 setting.",
        },
      ],
      publicCohort: {
        trialName: "EMERALD trial",
        n: 478,
        pfs: "3.8 mo (vs 1.9 mo SOC)",
        orr: "no significant ORR difference",
        note: "PFS benefit concentrated in ESR1-mutant subgroup.",
      },
    },
    {
      drug: "Capivasertib + Fulvestrant",
      rank: 2,
      favorability: "Favorable",
      score: 8.1,
      drugClass: "AKT inhibitor + SERD",
      mechanismOfAction:
        "Capivasertib inhibits all three AKT isoforms; combination with fulvestrant blocks AKT-driven endocrine resistance.",
      patientSpecificRationale:
        "PIK3CA H1047R activates AKT — capivasertib is approved for AKT pathway-altered HR+ HER2- mBC. Prior alpelisib exposure warrants closer monitoring.",
      genomicEvidence: [
        {
          geneVariant: "PIK3CA H1047R",
          type: "Missense",
          af: 32,
          role: "Driver",
          civic: { level: "A", id: "EID-1547" },
          therapyTag: "Capivasertib",
          pmid: "PMID: 37272480",
        },
      ],
      pathwayEvidence: {
        pathway: "PI3K / AKT / mTOR",
        activity: 0.91,
        tags: ["PIK3CA_H1047R"],
        description:
          "Pathway activity score 0.91 confirms transcriptomic activation downstream of the H1047R hotspot.",
        therapy: "Capivasertib + Fulvestrant",
        note: "Pathway-targeted combination indicated.",
      },
      clinicalEvidence: [
        {
          source: "CAPItello-291",
          level: "A",
          statement:
            "Capivasertib + fulvestrant doubled PFS vs fulvestrant alone in AKT pathway-altered tumors.",
        },
      ],
      publicCohort: {
        trialName: "CAPItello-291",
        n: 708,
        pfs: "7.3 mo (vs 3.1 mo)",
        orr: "22.9% vs 12.2%",
        note: "AKT pathway-altered subgroup.",
      },
    },
    {
      drug: "Everolimus + Exemestane",
      rank: 3,
      favorability: "Favorable",
      score: 7.2,
      drugClass: "mTOR inhibitor + steroidal AI",
      mechanismOfAction:
        "Everolimus inhibits mTORC1 downstream of activated PI3K; exemestane provides estrogen suppression.",
      patientSpecificRationale:
        "Active mTOR signaling supports the regimen. Toxicity (stomatitis, hyperglycemia) needs monitoring given diabetes history.",
      genomicEvidence: [
        {
          geneVariant: "PIK3CA H1047R",
          type: "Missense",
          af: 32,
          role: "Driver",
          civic: { level: "B", id: "EID-2042" },
          therapyTag: "Everolimus",
          pmid: "PMID: 22149876",
        },
      ],
      clinicalEvidence: [
        {
          source: "BOLERO-2",
          level: "B",
          statement:
            "Everolimus + exemestane improves PFS in HR+ HER2- mBC after prior endocrine therapy.",
        },
      ],
      publicCohort: {
        trialName: "BOLERO-2",
        n: 724,
        pfs: "10.6 mo (vs 4.1 mo)",
        orr: "12.6% vs 1.7%",
        note: "Post-AI mBC.",
      },
    },
  ],
  reasoningTrace: [
    {
      index: 1,
      module: "VariantReasoner",
      data: "ctDNA Variant Table + NGS Panel",
      finding:
        "Confirmed PIK3CA H1047R (32% AF) and ESR1 D538G (18% AF) — both actionable, both supported by CIViC Level A evidence.",
      confidence: 96,
      accent: "purple",
    },
    {
      index: 2,
      module: "PathwayProfiler",
      data: "Transcriptome + TME Profile",
      finding:
        "PI3K/AKT/mTOR (0.91) and Estrogen Receptor Signaling (0.88) are highly active. TME is 'Excluded' with low CD8+ infiltration.",
      confidence: 91,
      accent: "red",
    },
    {
      index: 3,
      module: "GuidelineAgent",
      data: "NCCN / ESMO / FDA Guideline Database",
      finding:
        "Elacestrant approved for ESR1-mutant HR+ HER2- mBC. Capivasertib + fulvestrant approved for AKT pathway-altered HR+ HER2- mBC.",
      confidence: 100,
      accent: "yellow",
    },
    {
      index: 4,
      module: "DrugResponsePredictor",
      data: "Multi-omic Feature Vector + Drug Response Models",
      finding:
        "Elacestrant 88%, Capivasertib + Fulvestrant 81%, Everolimus + Exemestane 72%, Pembrolizumab 5%.",
      confidence: 87,
      accent: "teal",
    },
    {
      index: 5,
      module: "DecisionAggregator",
      data: "All Evidence Streams",
      finding:
        "Final ranking: 1) Elacestrant (Preferred, 9.2/10), 2) Capivasertib + Fulvestrant (8.1/10), 3) Everolimus + Exemestane (7.2/10). Pembrolizumab deprioritized.",
      confidence: 100,
      accent: "blue",
    },
  ],
};
