export const site = {name:"Aarya Mody",origin:"https://aaryamody.app",date:"2026-12-23",email:"aaryamody5@gmail.com",phone:"+918000334499",resume:"/assets/docs/AaryaMody_Resume.pdf",linkedin:"https://www.linkedin.com/in/aarya-mody",github:"https://github.com/AaryaMody1301",description:"Follow a single order from data to decisions with Aarya Mody, Data Analyst & Analytics Engineer. Explore five interactive projects in validation, forecasting and BI."};
export const projects = [
 {
  id: "work-prooflane",
  aliases: ["prooflane"],
  slug: "prooflane",
  featured: true,
  title: "Prooflane",
  category: "Data validation / Applied AI",
  stack: ["Python", "SQLite", "Gemini", "PayPal Sandbox"],
  repo: "https://github.com/AaryaMody1301/Prooflane",
  sourceRef: "7973c49d60f95c34e9fa0c1de05c224c03b71345",
  status: "Hackathon project · synthetic CSVs and PayPal sandbox",
  headline: "Verify the delivery before checkout.",
  summary: "An acceptance workflow for data deliveries. Compare a delivered CSV with its source, approve the exact passing version, and verify what the sandbox receipt covers.",
  evidence: "A substituted order preserved the $285 total. The source comparison caught the different order ID and blocked checkout.",
  overview: "A delivery can look right in aggregate while containing the wrong records. Prooflane turns the brief into checks a person reviews, verifies the delivery against the original source, and keeps evidence of the exact file approved.",
  problem: "Checking columns, valid numbers, and a familiar total can miss a missing record or a one-cent difference. A customer also needs to know that the version they reviewed is the version tied to the receipt.",
  contribution: "I built the Python and SQLite workflow for reviewing draft checks, comparing deliveries with source data, and approving the exact passing file. I also built a verifier that checks the exported evidence and files independently of the application database.",
  steps: [
   ["Agree on the checks", "Gemini drafts restricted checks from a brief. A person reviews the checks, agrees to the scope, and attaches the source CSV."],
   ["Validate against the source", "Run deterministic checks for structure, keys, and values. Review any proposed source correction and recheck the changed delivery."],
   ["Bind approval to the receipt", "Approve the passing file. The evidence manifest binds the source, approved delivery, and price to the sandbox checkout and its verification record."],
  ],
  findings: [
   "The published synthetic examples blocked both a substituted order ID and a one-cent value difference.",
   "A recorded November 2026 workflow passed seven checks after correction and approval, then completed a USD 1.00 PayPal sandbox capture.",
   "The separate verifier uses the exported evidence and the two CSVs. An authenticated provider readback confirmed the sandbox amount and manifest in the recorded run.",
  ],
  limitations: "The test orders are synthetic and the payment was exercised in the PayPal sandbox. This portfolio example uses two saved fixtures to illustrate the source check. The full local application and recorded provider verification are linked below.",
  sources: [
   ["Provider workflow evidence", "submission/PROVIDER_WORKFLOW_2026-11-11.json"],
   ["Final verification report", "submission/FINAL_REPORT.md"],
   ["Independent verifier", "verify_receipt.py"],
   ["Original captioned demo", "submission/media/prooflane-demo.mp4"],
  ],
  mediaAlt: "Prooflane flags a missing source order and an unexpected delivered order, leaving checkout blocked.",
  mediaCaption: "Original Prooflane interface using the synthetic order examples.",
  lesson: "Approval should follow the exact version that passed the checks.",
 },
 {id:"work-driftdoctor",aliases:["driftdoctor","island-driftdoctor"],slug:"driftdoctor",featured:true,title:"DriftDoctor",category:"Data engineering / Applied AI",stack:["Python","dbt","DuckDB","Local AI"],repo:"https://github.com/AaryaMody1301/DriftDoctor",status:"Personal project · synthetic evaluation",headline:"Repair the contract. Keep the reasoning.",summary:"A bounded workflow for diagnosing dbt contract drift, verifying guarded repairs, and returning evidence for human review.",evidence:"Executable contract checks, a reviewable diff, and explicit escalation when a safe repair cannot be verified.",overview:"Schema and dependency changes can break a data pipeline far downstream from the cause. DriftDoctor brings the investigation back to the visible contract: what changed, what the output must preserve, and which edit can actually be checked.",problem:"A plausible SQL patch and a green build are not sufficient evidence of a correct repair. The workflow must connect build failures, SQL and YAML, source shape, dependencies, and documented business rules before modifying a project.",contribution:"I built the local diagnosis and repair workflow, inspectable deterministic repair skills, sandboxed validation, and the constrained ambiguity fallback. The final handoff is an approval-ready diff and report rather than an unreviewed deployment.",steps:[["Read the contract","Collect the incident, business context, local source/model evidence, and the broken-state dbt build."],["Apply a bounded repair","Use deterministic skills when the contract determines the edit. For the supported ambiguous dependency case, select only an observed candidate or abstain."],["Check, then hand over","Run dbt and executable contract checks. Return the diff and evidence for human approval, or explicitly escalate."]],findings:["The repository separates its frozen synthetic benchmark from the held-out ambiguity demonstration.","Known contract-determined repairs use inspectable transformations; the model is reserved for the bounded ambiguity path.","A proposed patch is not counted as verified merely because it parses or builds."],limitations:"The primary evaluation covers twelve synthetic cases. It does not establish general repair accuracy on arbitrary dbt projects. The separate ambiguity demonstration is not part of that primary score. The interactive example replays recorded results. It runs no database changes.",sources:[["Workflow and evaluation","README.md"],["Separate ambiguity evidence","evidence/phase9/agent-fallback-demo.json"]],mediaAlt:"Conceptual DriftDoctor workflow from incident through guarded repair, verification and human review.",mediaCaption:"Source-derived workflow diagram. Conceptual illustration, not an execution log or product screenshot.",lesson:"A repair is useful only when its reasoning and checks can be inspected."},
 {id:"work-stockpulse",aliases:["stockpulse"],slug:"stockpulse",featured:true,title:"StockPulse",category:"Data pipelines / Evidence & analytics",stack:["TypeScript","PostgreSQL","Prisma","Next.js"],repo:"https://github.com/AaryaMody1301/StockPulse",status:"Personal project · reproducible synthetic demo",headline:"Every change has a source.",summary:"An evidence-first research application connecting SEC filing ingestion, normalized financial data, and traceable changes.",evidence:"Idempotent ingestion, reporting-period checks, and stable evidence identifiers connect source facts to derived changes.",overview:"StockPulse asks a practical research question: what changed since the last review, and where did that evidence come from? Its data layer turns filings and metrics into inspectable evidence before adding optional AI analysis.",problem:"A dashboard can display a change without explaining the reporting period, source concept, or underlying filing. Research becomes harder to repeat when facts, calculations, and interpretation lose those connections.",contribution:"I built the application around SEC identity resolution and ingestion, a PostgreSQL/Prisma evidence model, deterministic change detection, and an evidence-linked research workflow. Optional AI consumes bounded grounding packets instead of replacing the source record.",steps:[["Ingest with provenance","Resolve ticker identity, read submissions and companyfacts, follow supported continuation history, and store filings with accession-level provenance."],["Normalize and compare","Map a deliberately bounded set of metrics, retain missing values, and compare compatible reporting periods using deterministic calculations."],["Review the evidence","Expose source links and stable evidence identifiers. Track research checkpoints and thesis relationships; optional AI claims must cite known grounding evidence."]],findings:["Ingestion records success, partial, or failed outcomes and uses bounded retry behavior.","Repeated ingestion is idempotent; missing source concepts remain missing.","The reviewer demo exercises the real application and PostgreSQL evidence storage with explicitly synthetic fixtures, without market-data or AI keys."],limitations:"The demo uses a fictional company and synthetic data. The filing links point to example.com. Use this example to inspect the calculation. It provides no live SEC data or investment advice.",sources:[["Data flow and ingestion","README.md"],["Synthetic reviewer workflow","docs/DEMO.md"]],mediaAlt:"Conceptual StockPulse pipeline from SEC sources through normalized evidence and deterministic changes to human research.",mediaCaption:"Source-derived architecture diagram. It represents the documented pipeline, not live market data or a product screenshot.",lesson:"Keep source facts, deterministic calculations, and interpretation distinguishable."},
 {id:"work-sales-forecasting",aliases:["sales-forecasting"],slug:"sales-forecasting",title:"Vehicle Price Forecasting",category:"Time series / Evaluation",stack:["Python","pandas","statsmodels","Streamlit"],repo:"https://github.com/AaryaMody1301/Sales-Forecasting",status:"Personal project · bounded acceptance benchmark",headline:"A forecast should earn your trust.",summary:"Leakage-aware forecasting with chronological backtests, simple baselines, and reproducible evaluation artifacts.",evidence:"Every challenger is compared with the same last-value baseline on identical chronological holdout folds.",overview:"This project makes evaluation part of the forecasting system. Dataset contracts, chronological splits, and checksum-verified outputs keep the path from observed data to a model comparison reproducible.",problem:"A convincing forecast chart can hide target imputation, leakage, or an unfair baseline comparison. Model complexity does not establish that a forecast improves on the last observed value.",contribution:"I developed the package and CLI around explicit dataset contracts, expanding-window backtests, chronological model tuning, validation-only ensemble weighting, and manifest-backed dashboard outputs.",steps:[["Validate observed data","Check timestamps and targets. The supported workflow does not silently impute missing targets."],["Respect time","Use expanding-window evaluation and nested chronological tuning. Expose genuinely known-future regressors only through the requested horizon."],["Compare reproducibly","Evaluate models against the same baseline and folds, fingerprint the run, and verify saved artifacts before the dashboard opens them."]],findings:["The reviewed benchmark target is weekly median vehicle selling price, rather than sales volume.","On the published two-fold benchmark, mean fold RMSE is 1764.63 for ARIMA, 1783.29 for ETS, and 1891.95 for the last-value baseline.","The reported RMSE is the arithmetic mean of fold RMSE values, not a pooled error over concatenated predictions."],limitations:"The reviewed segment contains 32 observed weeks from December 2014 to July 2015, with 24 initial training observations and two four-week holdout folds. The rankings apply only to this small benchmark. The supported release excludes LSTM.",sources:[["Package and reviewed benchmark","README.md"],["Evaluation methodology","docs/RELEASE_BENCHMARK.md"]],mediaAlt:"Published benchmark comparison: mean fold RMSE for ARIMA, ETS, and the last-value baseline; lower is better.",mediaCaption:"Chart redrawn from the repository's published benchmark. Weekly median vehicle price; 32 observed weeks and two holdout folds. Lower mean fold RMSE is better.",lesson:"Start with a fair baseline. Let the evaluation justify the extra complexity."},
 {id:"work-video-game-sales-dashboard",aliases:["video-game-sales-dashboard"],slug:"video-game-sales-dashboard",title:"Video Game Sales Dashboard",category:"Analytics / Interactive visualization",stack:["Python","Dash","Plotly","pandas"],repo:"https://github.com/AaryaMody1301/Game-Sales-Analytics",branch:"master",status:"Personal project · sample-data mode available",headline:"Make the comparison meaningful.",summary:"Interactive analysis across platforms, publishers, genres, and regions, with comparison and export workflows.",evidence:"Stable game identities, explicit data interpretation, and exports that follow the active filters.",overview:"The dashboard connects reported video game sales with a practical analysis flow: choose a cohort, compare releases and regions, inspect the result, and export the filtered data.",problem:"The same title may appear on different platforms, and lifetime sales can be mistaken for sales during a particular month or year. Useful comparisons depend on both consistent identities and careful interpretation of the time axis.",contribution:"I built the Dash application around data cleaning, interactive callbacks, stable game identities, comparison tools, export workflows, and chronological validation for exploratory forecasts. A deterministic sample-data mode makes the application easier to evaluate.",steps:[["Define the cohort","Filter release year, platform, console generation, genre, publisher, critic score, and title."],["Compare consistently","Explore platform, genre, region, publisher, and release-cohort views. Distinguish same-title releases across platforms using stable identities."],["Take the analysis with you","Export the currently filtered dataset to CSV or Excel. The supported sample mode is separate from the full dataset."]],findings:["The dataset reports cumulative lifetime sales alongside release dates, not transaction-level monthly or yearly sales.","Release-season views describe games released in a period, not the period in which their sales occurred.","The repository includes deterministic sample data, regression coverage, and chronological validation for exploratory forecasting."],limitations:"Reported sales coverage and missing values limit the conclusions available from the source. Release timing is not transaction timing, and critic-score associations do not establish causation. Exploratory forecasting should be read within those limits. The interactive table uses a synthetic sample of 30 games.",sources:[["Application and sample mode","README.md"],["Data provenance and interpretation","DATA.md"]],mediaAlt:"Conceptual analytics workflow: reported lifetime sales, cohort filters, comparisons, and filtered CSV or Excel exports.",mediaCaption:"Source-derived analysis workflow. Conceptual illustration, not a screenshot or measured dashboard output.",lesson:"Good analysis makes the boundaries of the data as visible as the chart."},
 {
  id: "work-source-rehearsal",
  title: "SourceRehearsal",
  category: "Data quality / Source evaluation",
  stack: ["Python", "DuckDB", "Streamlit", "SerpApi"],
  repo: "https://github.com/AaryaMody1301/SourceRehearsal",
  summary: "Rehearsed a switch from Our World in Data to World Bank population data. All nine required country-year pairs were present and three values exceeded tolerance. Rankings and growth flags stayed the same.",
  status: "Prototype · recorded public-data rehearsal",
  proofLinks: [["Read the recorded rehearsal", "https://github.com/AaryaMody1301/SourceRehearsal/blob/0c66c0064e18fe9ef61869bf9d50fe37cf87a99e/examples/real-run-2026-10-05/README.md"]],
 },
 {
  id: "work-flexsetu",
  title: "FlexSetu",
  category: "Supply planning / Optimization",
  stack: ["Python", "PostgreSQL", "CP-SAT", "SimPy"],
  repo: "https://github.com/AaryaMody1301/FlexSetu",
  summary: "A supply recovery prototype with an independently checked optimizer and scoped local voice confirmation. In 100 synthetic scenarios, mean weighted unmet minimum fell 16.96% versus the optimizer that used recorded information alone.",
  status: "Prototype · synthetic evaluation · partial live voice verification",
  proofLinks: [
   ["Inspect the benchmark", "https://github.com/AaryaMody1301/FlexSetu/blob/444e48ec1ae5da4cff659db603637e98a5620b84/docs/benchmark-results.md"],
   ["Read the voice verification", "https://github.com/AaryaMody1301/FlexSetu/blob/444e48ec1ae5da4cff659db603637e98a5620b84/docs/phase-3-verification.md"],
  ],
 },
 {id:"work-sql-practice-project",title:"SQL Practice Project",category:"Analytics engineering",stack:["PostgreSQL","SQL","Python"],repo:"https://github.com/AaryaMody1301/PostgreSQL-Analytics-Engineering",summary:"Reproducible PostgreSQL models built on attributed 2023 coursework data. On a synthetic workload, one query dropped from a median 19.198 ms to 0.105 ms after indexing.",status:"Personal project · synthetic performance benchmark",proofLinks:[["Query plans and benchmark","https://github.com/AaryaMody1301/PostgreSQL-Analytics-Engineering/blob/b30114381d3e2a85e2de22bfa925de2e29d4c9c6/performance/BENCHMARK_RESULTS.md"]]},
 {id:"work-compatforge",aliases:["compatforge","island-compatforge"],title:"CompatForge",category:"Data pipelines",stack:["Python","dbt","DuckDB","Next.js"],repo:"https://github.com/AaryaMody1301/CompatForge",summary:"Configuration-specific hardware compatibility, supported by traceable evidence, schema contracts, and a deterministic resolver.",status:"Release preview · external acceptance pending"},
 {id:"work-originkeep",aliases:["originkeep","island-originkeep"],title:"OriginKeep",category:"Provenance / Applications",stack:["Tauri","Rust","TypeScript","SQLite"],repo:"https://github.com/AaryaMody1301/OriginKeep",summary:"Persistent file origins, content identity, version lineage, and recoverable archive/restore workflows.",status:"Release-candidate ready · distribution acceptance pending"},
 {id:"work-deeptrail",title:"DeepTrail",category:"Research applications",stack:["TypeScript","WebMCP","Zod","IndexedDB"],repo:"https://github.com/AaryaMody1301/deeptrail-webmcp",summary:"A shared research workspace connecting sources, claims, counterarguments, and decisions for people and browser agents.",status:"Personal project · public demo",proofLinks:[["Try the judge demo","https://deeptrail-webmcp.netlify.app/judge"]]},
 {id:"work-contexthalo",title:"ContextHalo",category:"Applied AI",stack:["Electron","JavaScript","Gemini","Groq"],repo:"https://github.com/AaryaMody1301/ContextHalo",summary:"A Windows assistant that uses screen and audio context for local or cloud AI. A December 2026 release includes an updated portable build.",status:"Portable Windows release · derivative provenance documented",proofLinks:[["Portable release","https://github.com/AaryaMody1301/ContextHalo/releases/tag/v0.9.0-portable.516"]]},
 {id:"work-jobpilot-local",title:"JobPilot Local",category:"Applied AI",stack:["Python","SQLite","Playwright","Local AI"],repo:"https://github.com/AaryaMody1301/jobpilot-local",summary:"Local job discovery, evidence-backed resume tailoring, and user-authorized application workflows.",status:"Personal project · real-world pilot pending"},
 {id:"work-sentiment-analysis",title:"Sentiment Analysis",category:"Machine learning",stack:["Python","scikit-learn","TF-IDF","Streamlit"],repo:"https://github.com/AaryaMody1301/Product-Review-Intelligence",summary:"Product-review classification with explicit label contracts, classical evaluation, and validated inference artifacts.",status:"Personal project"},
 {id:"work-movie-recommendation-system",title:"Movie Recommendation System",category:"Machine learning / Applications",stack:["Flask","SQLAlchemy","Sentence Transformers"],repo:"https://github.com/AaryaMody1301/Movie-Recommendation-System",summary:"Movie discovery with ratings, watchlists, content similarity, and collaborative and hybrid recommendations.",status:"Personal project"},
 {id:"work-face-detection-attendance-system",title:"Face Detection Attendance System",category:"Computer vision",stack:["Python","OpenCV","CustomTkinter","SQLite"],repo:"https://github.com/AaryaMody1301/Face-Attendance-System",summary:"Local desktop attendance combining face recognition, passive liveness checks, and SQLite-backed records.",status:"Personal project"},
 {id:"work-bingo-blog-app",title:"Bingo Blog App",category:"Applications",stack:["React","TypeScript","Redux Toolkit","Material UI"],repo:"https://github.com/AaryaMody1301/bingo-blog-app",summary:"An interactive bingo game and task manager backed by a mock API.",status:"Personal project · mock API"},
];
export const repairEvidence = {
 "driftdoctor": {
  title: "Restore the intended dependency",
  context: "In the published held-out synthetic example, stg_orders is missing. The business context identifies stg_orders_v2 as current and rejects stg_orders_archive for the live mart.",
  before: "select order_id, amount from {{ ref('stg_orders') }}",
  after: "select order_id, amount from {{ ref('stg_orders_v2') }}",
  results: ["Build return code: 2 → 0", "One bounded model call", "Published oracle: all seven checks passed"],
  qualification: "Before and after SQL from the published trajectory. This separate ambiguity demonstration is outside the frozen twelve-case benchmark; it has not been rerun in this portfolio.",
 }
};
export const featured = projects.filter(project => project.featured);
export const archive = projects.filter(project => !project.slug);
export const caseProjects = projects.filter(project => project.slug);
export const pagePaths = ["index.html", ...caseProjects.map(project => `projects/${project.slug}/index.html`)];
export const pageURL=path=>path==="index.html"?"/":"/"+path.replace(/index\.html$/,"");
export const legacyDestinations={work:"/#projects","island-home":"/#about","reading-content":"/#main-content",proof:"/#experience",systems:"/#experience",cases:"/#experience",credentials:"/#skills","more-projects":"/#archive",...Object.fromEntries(projects.flatMap(p=>[p.id,...(p.aliases||[])].map(id=>[id,p.slug?`/projects/${p.slug}/`:`/#${p.id}`])))};
export const summaries = {
  prooflane: [
    "Data validation",
    "Both files total $285. One order is wrong.",
    "I built a check that catches a substituted order before checkout, even when the totals agree.",
  ],
  driftdoctor: [
    "Analytics engineering",
    "Which table should replace a broken reference?",
    "I built a dbt repair workflow that checks the proposed edit against the business rules before handing it to a reviewer.",
  ],
  stockpulse: [
    "Financial data",
    "How do you verify a 12.89% revenue increase?",
    "I built a way to trace a percentage back to the two values and reporting dates behind it.",
  ],
  "sales-forecasting": [
    "Time series",
    "Can a forecast beat last week’s price?",
    "I compared three ways to predict the weekly median selling price of a vehicle. Changing the error metric changes which model comes out ahead.",
  ],
  "video-game-sales-dashboard": [
    "Data visualization",
    "When did these games sell?",
    "I built a dashboard to compare platforms and genres. Its dates tell us when games launched, while the sales figures cover each game’s lifetime.",
  ],
};

export const experience=[
 {
  title: "Data Analyst I",
  summary: "I bring ERP data into Databricks with SQL and PySpark, check that joins preserve the right records, and reconcile Power BI reports against the source.",
  company: "Brentwood Industries, Inc.",
  dates: "Feb 2026 — Present",
  location: "Vadodara, India",
  current: true,
  bullets: [
   "Integrate ERP data into a Databricks lakehouse using SQL and PySpark, with change data capture, deduplication, and rerun controls.",
   "Built an event-ledger replay path in Databricks. Used an independent reference implementation and reconciliation checks to verify consistent reporting totals across archive and live inputs in a dry run and a sandbox. Recommended an upstream trigger for a future rollout.",
   "Build read-only checks for key integrity, join cardinality, schema compatibility, and SQL column lineage. Reconcile Power BI semantic models with lakehouse outputs and automate DAX measure management.",
  ],
  example: {
   title: "Reconcile an order across archive and live events",
   summary: "Replay the archived order, reverse the prior amount, and apply the replacement. Compare the resulting total with an independently calculated reference.",
   events: [["Archived order", "+$100"], ["Reversal", "−$100"], ["Replacement order", "+$125"]],
   outcome: "Replay total and independent reference both equal $125.",
   qualification: "Illustrative example using synthetic order events.",
  },
 },
 {title:"Data Analyst",summary:"I automated recurring reports with Python and SQL, combined ERP and CRM data, and built sales forecasts and Power BI dashboards.",context:"Data Pipelines & Analytics",company:"IITS — Integrated IT Solutions",dates:"Apr 2023 — Dec 2025",location:"Surat, India",bullets:["Automated recurring data preparation and reporting with Python and SQL stored procedures; integrated ERP and CRM inputs into shared staging structures.","Developed sales-forecasting workflows and Power BI dashboards with KPI monitoring, alerts, and drill-through analysis."]},
 {title:"Data Analyst Intern",summary:"I cleaned and validated datasets in SQL and Python and documented how fields changed between systems.",company:"IITS — Integrated IT Solutions",dates:"Apr 2022 — Mar 2023",location:"Surat, India",bullets:["Wrote SQL and Python for data cleaning, transformation, and validation; documented data models, mappings, and business transformations."]},
];

export const stages = [
  ["Ingestion", "Read order ord_102 from the source CSV. Its value is $85."],
  ["Storage", "Keep all three source rows so the delivery can be checked later."],
  ["Transformation", "Pair the rows by position. SQL or PySpark can compare the keys."],
  ["Validation", "The $85 survives, but ord_102 has been replaced by ord_902."],
  ["Analytics", "Both files add up to $285. A sum alone misses the substitution."],
  ["Visualization", "Show $125, $85 and $75 in Power BI. Hold delivery for ID review."],
];
export const disciplines = [
  ["Data engineering", "Databricks · SQL · PySpark · dbt", "driftdoctor"],
  ["Analytics", "Python · pandas · statsmodels", "sales-forecasting"],
  ["Databases", "SQL · PostgreSQL · Prisma", "stockpulse"],
  ["Visualization", "Dash · Plotly", "video-game-sales-dashboard"],
  ["Programming", "Python · TypeScript", "stockpulse"],
  ["Applied AI", "Gemini · Human review", "prooflane"],
  ["Business intelligence", "Power BI · DAX", "video-game-sales-dashboard"],
  ["Development tools", "Git · dbt tests", "driftdoctor"],
];
// git log 183ee02 --author=Aarya --no-merges --pretty=%as, grouped by month.
export const activity = [10,1,0,0,0,0,0,0,0,0,0,0,0,0,0,34,33,0,8];

export const skillNotes = [
["At Brentwood I integrate ERP records with SQL and PySpark in Databricks. My dbt project explores what happens when an upstream model changes.",1,"Databricks brings ERP ingestion, SQL joins and PySpark validation together.", "I check key integrity and join cardinality with SQL.", "PySpark prepares ERP changes for the lakehouse.", "In DriftDoctor, dbt models expose dependencies between staging and reporting."],
  ["I built sales forecasts at IITS. In my vehicle price study, I compare models on the same chronological holdouts.",2,"Python connects data preparation to forecasting.", "pandas keeps observations in chronological order for model comparison.", "statsmodels supports the forecasting comparison against a last-value baseline."],
  ["I check how joins affect row counts at work. In StockPulse, PostgreSQL keeps normalized evidence tied to its source.",1,"I use SQL to check that a join preserves the intended records.", "PostgreSQL stores the normalized financial records.", "Prisma connects application queries to stored financial records."],
  ["I reconcile Power BI measures at Brentwood. For my game sales dashboard I used Dash and Plotly to explore cohorts.",1,"Dash links dashboard filters to regional comparisons.", "Plotly charts compare sales across the selected cohort."],
  ["I automate data preparation with Python and build typed research workflows with TypeScript.",2,"Python turns recurring reporting steps into reusable scripts.", "TypeScript connects StockPulse queries to evidence views."],
  ["In Prooflane, Gemini proposes checks from a brief. A person reviews them before a deterministic comparison.",0,"Gemini translates a brief into proposed checks.", "Reviewers decide which checks to approve before comparison."],
  ["I reconcile Power BI reporting with Databricks outputs at Brentwood. My game sales project explores similar reporting questions in Dash.",1,"Power BI measures need to agree with their lakehouse sources.", "I automate DAX measure management for Power BI models."],
  ["I use versioned changes and recorded dbt checks to make a proposed repair reviewable.",0,"Git pins the exact source revision behind a result.", "dbt tests help reviewers assess a change before accepting a repair."],
];
