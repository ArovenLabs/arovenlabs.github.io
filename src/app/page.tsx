'use client';

import Link from 'next/link';
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Car,
  CheckCircle2,
  Clock,
  CloudOff,
  Cpu,
  FileSearch,
  GitCompare,
  HeartPulse,
  Landmark,
  Layers,
  Menu,
  Radio,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import styles from './landing.module.css';

const DEMO_MAILTO = '#contact';
const CONTACT_EMAIL = 'harshitg9550@gmail.com';

type IncidentScenario = {
  id: string;
  label: string;
  claimRef: string;
  vertical: string;
  turnaround: string;
  verdictTitle: string;
  verdictTone: 'verified' | 'flagged';
  confidencePercent: number;
  outcome: string;
  integrityCheck: string;
  auditDigest: string;
  sources: { name: string; status: string; matched: boolean }[];
};

const SCENARIOS: IncidentScenario[] = [
  {
    id: 'cloud-outage',
    label: 'Cloud / SaaS Outage',
    claimRef: 'CLM-2026-8412',
    vertical: 'Cloud & SaaS Service Disruption',
    turnaround: '2h 14m (vs. 3-week baseline)',
    verdictTitle: 'VERIFIED CAUSE · 96.4% CONFIDENCE',
    verdictTone: 'verified',
    confidencePercent: 96.4,
    outcome: 'Approve · SLA Breach Correlated',
    integrityCheck:
      'No tampering detected across 4 independent sources; 47m upstream region outage aligned within 1.2s.',
    auditDigest: 'aud_9f2c...81b0',
    sources: [
      { name: 'App Logs', status: 'CORROBORATED', matched: true },
      { name: 'Cloud Telemetry', status: 'CORROBORATED', matched: true },
      { name: 'Vendor Status API', status: 'CORROBORATED', matched: true },
      { name: 'Transaction Ledger', status: 'CORROBORATED', matched: true },
    ],
  },
  {
    id: 'cyber-anomaly',
    label: 'Cyber / Auth Anomaly',
    claimRef: 'CLM-2026-8439',
    vertical: 'Cyber Insurance',
    turnaround: '3h 05m (vs. 4-week baseline)',
    verdictTitle: 'DISCREPANCY FLAGGED · 68.0% CONFIDENCE',
    verdictTone: 'flagged',
    confidencePercent: 68.0,
    outcome: 'Escalate to SIU · Timestamp Gap',
    integrityCheck:
      '14m log window missing and 180s clock drift detected between SSO trace and firewall export — flagged for adjuster review.',
    auditDigest: 'aud_4c1e...37d4',
    sources: [
      { name: 'EDR / SIEM Logs', status: 'CORROBORATED', matched: true },
      { name: 'SSO Auth Trace', status: 'CLOCK DRIFT', matched: false },
      { name: 'Cloud Telemetry', status: '14M GAP', matched: false },
      { name: 'Firewall Export', status: 'CORROBORATED', matched: true },
    ],
  },
  {
    id: 'fintech-failure',
    label: 'FinTech Payment Failure',
    claimRef: 'CLM-2026-8461',
    vertical: 'FinTech & Payment-System Failures',
    turnaround: '1h 48m (vs. 2-week baseline)',
    verdictTitle: 'VERIFIED CAUSE · 93.8% CONFIDENCE',
    verdictTone: 'verified',
    confidencePercent: 93.8,
    outcome: 'Approve · Gateway Timeout Proven',
    integrityCheck:
      'No tampering detected; 1,420 failed settlement webhooks matched gateway HTTP 504 telemetry window.',
    auditDigest: 'aud_7a8b...19f2',
    sources: [
      { name: 'Gateway API Logs', status: 'CORROBORATED', matched: true },
      { name: 'Settlement Ledger', status: 'CORROBORATED', matched: true },
      { name: 'Cloud Telemetry', status: 'CORROBORATED', matched: true },
      { name: 'Processor Webhook', status: 'CORROBORATED', matched: true },
    ],
  },
];

const CAPABILITIES = [
  {
    title: 'Causal Incident Reconstruction',
    body: 'Correlates application logs, cloud telemetry, transaction ledgers, and third-party vendor feeds into one unified timeline.',
    icon: GitCompare,
  },
  {
    title: 'Cross-Validation & Integrity',
    body: 'Detects log tampering, missing telemetry windows, and contradictory timestamps across independent systems before payout.',
    icon: ShieldCheck,
  },
  {
    title: 'Confidence-Scored Verdicts',
    body: 'Emits structured verdicts with configurable confidence thresholds aligned to your carrier, MGA, or TPA authority rules.',
    icon: Sliders,
  },
  {
    title: 'API-First Modular Integration',
    body: 'Connects directly between Systems of Record (Guidewire, Duck Creek) and Systems of Action (adjusters, handlers, agents).',
    icon: Layers,
  },
];

const PIPELINE_STAGES = [
  {
    step: '01',
    title: 'Multi-Source Ingestion',
    body: 'Pulls raw application logs, cloud metrics, payment traces, and third-party status feeds via API or adjuster upload.',
    tag: 'INGEST · API & UPLOAD',
    icon: Activity,
  },
  {
    step: '02',
    title: 'Timeline & Causal Reconstruction',
    body: 'Normalizes heterogeneous timestamps and aligns upstream service dependencies around the reported failure window.',
    tag: 'RECONSTRUCT · CAUSAL GRAPH',
    icon: Cpu,
  },
  {
    step: '03',
    title: 'Algorithmic Cross-Validation',
    body: 'Runs modular verification checks across independent sources to surface corroboration, missing windows, or tampering.',
    tag: 'VALIDATE · INTEGRITY CHECK',
    icon: FileSearch,
  },
  {
    step: '04',
    title: 'Verdict & Audit Trail Delivery',
    body: 'Pushes a confidence-scored verdict and full evidence provenance straight into your claims system and adjuster queue.',
    tag: 'DELIVER · AUDIT TRAIL',
    icon: CheckCircle2,
  },
];

const MANUAL_COMPARISON = [
  'Weeks spent waiting on fragmented IT forensics and external vendor responses',
  'Siloed PDFs, CSV exports, and unverified screenshots across email threads',
  'Inconsistent technical interpretation across adjusters and TPA teams',
  'Fragile audit defense when justifying payouts or denials to reinsurers',
];

const AROVEN_COMPARISON = [
  'Hours from raw evidence ingestion to a structured causal incident timeline',
  'Cross-validated multi-source telemetry flagging gaps and log tampering',
  'Configurable confidence thresholds routing fast-track vs. SIU escalation',
  'Complete immutable audit trail attached to every claim verdict',
];

const ENGINE_LAYERS = [
  {
    id: 'A',
    shortName: 'Ingestion',
    name: 'Telemetry & Evidence Ingestion',
    code: 'INGEST / NORMALIZE',
    subtitle: 'Connectors for logs, cloud metrics & vendor APIs',
    summary:
      'Ingests heterogeneous incident artifacts from insured environments, cloud providers, payment gateways, and third-party status APIs via REST webhooks or adjuster uploads.',
    inputs: 'Application logs, cloud telemetry, transaction records, vendor status feeds',
    logic: 'Schema normalization, UTC clock alignment & PII-safe hashing',
    output: 'Unified, time-aligned multi-source evidence bundle',
    integration: 'Triggered from Guidewire, Duck Creek, or custom FNOL intake',
    artifact: 'LAYER_A · EVIDENCE_INGEST_V2',
  },
  {
    id: 'B',
    shortName: 'Cross-Check',
    name: 'Cross-Validation & Integrity',
    code: 'CORRELATE / SCORE',
    subtitle: 'Tampering detection & timestamp gap analysis',
    summary:
      'Cross-references independent data sources around the claimed incident window to detect missing telemetry slices, clock skew, or potential post-incident log modification.',
    inputs: 'Time-aligned evidence bundle & external service status baselines',
    logic: 'Cross-source corroboration, sequence continuity & tamper heuristics',
    output: 'Integrity matrix with explicit gap & discrepancy flags',
    integration: 'Flags anomalies automatically for SIU & senior adjusters',
    artifact: 'LAYER_B · INTEGRITY_MATRIX_V2',
  },
  {
    id: 'C',
    shortName: 'Algorithms',
    name: 'Modular Verdict Algorithms',
    code: 'EVALUATE / CONFIDENCE',
    subtitle: 'Vertical-specific causal rules & confidence scoring',
    summary:
      'Applies modular domain algorithms—cloud SLA correlation, auth-anomaly sequencing, or payment timeout matching—to emit a verdict and calibrated confidence score.',
    inputs: 'Validated evidence graph & carrier-configured confidence thresholds',
    logic: 'Modular vertical causal scoring + threshold-based routing rules',
    output: 'Structured verdict + numeric confidence score (0.000–1.000)',
    integration: 'Configurable per line of business, MGA binder, or carrier SLA',
    artifact: 'LAYER_C · VERDICT_SCORING_V2',
  },
  {
    id: 'D',
    shortName: 'Audit Sync',
    name: 'Audit Trail & Workflow Sync',
    code: 'EXPLAIN / DISPATCH',
    subtitle: 'Bidirectional sync to adjusters, TPA & SIU queues',
    summary:
      'Packages the verdict, confidence breakdown, and source-level provenance into a human-readable dossier and JSON payload synced directly to your Systems of Action.',
    inputs: 'Confidence-scored verdict & source-level provenance ledger',
    logic: 'Immutable audit digest generation & bi-directional webhook dispatch',
    output: 'Adjuster-ready dossier + machine-readable JSON audit payload',
    integration: 'Syncs back to Guidewire, Duck Creek, TPA queues & AI claim agents',
    artifact: 'LAYER_D · WORKFLOW_AUDIT_SYNC',
  },
];

const TARGET_VERTICALS = [
  {
    code: '01',
    name: 'Cyber Insurance',
    description:
      'Correlates EDR/SIEM logs, authentication anomalies, and downtime windows for cyber breach and business-interruption claims.',
    signals: 'EDR / SIEM · SSO Auth · Firewall Exports',
    icon: ShieldAlert,
  },
  {
    code: '02',
    name: 'Cloud & SaaS Service Disruption',
    description:
      'Verifies upstream cloud/API outages, regional SLA degradation windows, and dependent tenant service interruption.',
    signals: 'Cloud Telemetry · Status APIs · App Logs',
    icon: CloudOff,
  },
  {
    code: '03',
    name: 'FinTech & Payment-System Failures',
    description:
      'Reconciles payment gateway timeouts, failed settlement batches, and transaction ledger discrepancies.',
    signals: 'Gateway Logs · Settlement Ledger · Webhooks',
    icon: Landmark,
  },
  {
    code: '04',
    name: 'Connected Mobility & IoT',
    description:
      'Cross-checks vehicle/fleet telemetry, OTA update logs, connectivity drops, and sensor state transitions.',
    signals: 'Device Telemetry · OTA Logs · Edge Events',
    icon: Car,
  },
  {
    code: '05',
    name: 'Healthcare Tech & Telemedicine',
    description:
      'Validates clinical platform availability, EHR/API integration failures, and digital workflow disruption logs.',
    signals: 'API Traces · EHR Connectors · Uptime Logs',
    icon: HeartPulse,
  },
  {
    code: '06',
    name: 'Telecom & Critical Infrastructure',
    description:
      'Reconstructs network routing incidents, carrier outages, and cascading multi-vendor infrastructure failures.',
    signals: 'Packet Flows · BGP / Routing · NOC Feeds',
    icon: Radio,
  },
];

const AUDIT_TRAIL_EVENTS = [
  {
    code: 'EVIDENCE_INGESTED',
    detail: '4 sources aligned (App Logs, Cloud Telemetry, Vendor Status, Ledger)',
    meta: 'T+00m · HASHED',
  },
  {
    code: 'CROSS_VALIDATION_PASSED',
    detail: 'Timestamp skew < 1.2s; zero missing telemetry windows detected',
    meta: 'T+06m · CORROBORATED',
  },
  {
    code: 'CONFIDENCE_COMPUTED',
    detail: 'Cloud SLA module scored 0.964 against 0.900 fast-track threshold',
    meta: 'T+11m · 96.4%',
  },
  {
    code: 'DOSSIER_DISPATCHED',
    detail: 'Verdict & audit digest synced to Claims Triage Queue',
    meta: 'T+12m · SYNCED',
  },
];

export default function ArovenLandingPage() {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [activeLayerIdx, setActiveLayerIdx] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactOrg, setContactOrg] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleContactSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || contactSubmitting) return;
    setContactSubmitting(true);
    setContactError(null);
    const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || '/api/contact';
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          organization: contactOrg,
          message: contactMessage,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || 'Unable to submit request.');
      }
      setContactSubmitted(true);
    } catch (err) {
      setContactError(
        err instanceof Error ? err.message : 'Unable to submit request. Please email harshitg9550@gmail.com.'
      );
    } finally {
      setContactSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const scenarioTabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const layerTabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeScenario = SCENARIOS[activeScenarioIdx];
  const activeLayer = ENGINE_LAYERS[activeLayerIdx];

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const handleScenarioKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % SCENARIOS.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + SCENARIOS.length) % SCENARIOS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = SCENARIOS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveScenarioIdx(nextIndex);
      scenarioTabRefs.current[nextIndex]?.focus();
    }
  };

  const handleLayerKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowDown') nextIndex = (index + 1) % ENGINE_LAYERS.length;
    else if (event.key === 'ArrowUp')
      nextIndex = (index - 1 + ENGINE_LAYERS.length) % ENGINE_LAYERS.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = ENGINE_LAYERS.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveLayerIdx(nextIndex);
      layerTabRefs.current[nextIndex]?.focus();
    }
  };

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className={styles.landingRoot} id="top">
      <a href="#hero-title" className={styles.skipLink}>
        Skip to main content
      </a>

      {/* =========================================================
          STICKY INSTITUTIONAL NAVIGATION
         ========================================================= */}
      <header className={`${styles.siteHeader} ${styles.darkBand}`}>
        <div className={styles.container}>
          <div className={styles.headerInner}>
            <Link href="/" className={styles.brandLink} onClick={closeMobileMenu}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <path
                  d="M14 2.5L24 6.5V13.8C24 19.6 19.8 24.4 14 26C8.2 24.4 4 19.6 4 13.8V6.5L14 2.5Z"
                  stroke="#38BDF8"
                  strokeWidth="1.75"
                  fill="#0B1220"
                />
                <path
                  d="M9.5 14.3L12.6 17.4L18.8 11.2"
                  stroke="#F8FAFC"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className={styles.brandWordmark}>
                AROVEN <span className={styles.brandBadge}>LABS</span>
              </span>
            </Link>

            <nav className={styles.desktopNav} aria-label="Primary navigation">
              <a href="#workflow" className={styles.navLink}>
                How It Works
              </a>
              <a href="#architecture" className={styles.navLink}>
                Aegis Engine
              </a>
              <a href="#verticals" className={styles.navLink}>
                Verticals
              </a>
              <a href="#audit" className={styles.navLink}>
                Audit Trail
              </a>
              <a href="#contact" className={styles.navLink}>
                Integration
              </a>
            </nav>

            <div className={styles.headerActions}>
              <a href={DEMO_MAILTO} className={`${styles.primaryBtn} ${styles.headerPrimaryBtn}`}>
                Request Demo
              </a>
            </div>

            <div className={styles.mobileControls}>
              <a
                href={DEMO_MAILTO}
                className={`${styles.primaryBtn} ${styles.headerPrimaryBtn}`}
                onClick={closeMobileMenu}
              >
                Request Demo
              </a>
              <button
                type="button"
                className={styles.menuToggleBtn}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label="Toggle navigation menu"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
              >
                {mobileMenuOpen ? (
                  <X size={20} aria-hidden="true" />
                ) : (
                  <Menu size={20} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {mobileMenuOpen && (
          <div id="mobile-nav-drawer" className={styles.mobileDrawer}>
            <div className={styles.container}>
              <div className={styles.mobileDrawerGrid}>
                <div>
                  <p className={styles.mobileDrawerSectionTitle}>Platform Sections</p>
                  <div className={styles.mobileDrawerLinks}>
                    <a href="#workflow" className={styles.mobileDrawerLink} onClick={closeMobileMenu}>
                      How It Works
                    </a>
                    <a href="#architecture" className={styles.mobileDrawerLink} onClick={closeMobileMenu}>
                      Aegis Engine
                    </a>
                    <a href="#verticals" className={styles.mobileDrawerLink} onClick={closeMobileMenu}>
                      Verticals
                    </a>
                    <a href="#audit" className={styles.mobileDrawerLink} onClick={closeMobileMenu}>
                      Audit Trail
                    </a>
                    <a href="#contact" className={styles.mobileDrawerLink} onClick={closeMobileMenu}>
                      Integration
                    </a>
                  </div>
                </div>

                <div className={styles.mobileDrawerActions}>
                  <a href={DEMO_MAILTO} className={styles.primaryBtn} onClick={closeMobileMenu}>
                    Request Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* =========================================================
          SECTION 1: PROOF-FIRST HERO + INTERACTIVE VERDICT PREVIEW
         ========================================================= */}
      <section className={`${styles.heroSection} ${styles.darkBand}`} aria-labelledby="hero-title">
        <div className={styles.container}>
          <div className={styles.heroGrid}>
            <div>
              <h1 id="hero-title" className={styles.heroTitle}>
                Turn fragmented digital evidence into an{' '}
                <span className={styles.heroTitleAccent}>auditable claim verdict</span>
              </h1>
              <p className={styles.heroLead}>
                Aroven Labs reconstructs digital-service incidents from application logs, cloud
                telemetry, transaction records, and third-party vendor systems—returning a verdict,
                confidence score, and full audit trail in hours rather than weeks, without replacing
                your core claims system.
              </p>

              <div className={styles.heroCtaRow}>
                <a href={DEMO_MAILTO} className={styles.primaryBtn}>
                  Request Technical Demo <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>

              <ul className={styles.heroTrustRow}>
                <li className={styles.heroTrustItem}>
                  <Layers size={17} className={styles.heroTrustIcon} aria-hidden="true" />
                  <span>Sits between Guidewire / Duck Creek &amp; adjusters</span>
                </li>
                <li className={styles.heroTrustItem}>
                  <GitCompare size={17} className={styles.heroTrustIcon} aria-hidden="true" />
                  <span>Multi-source log &amp; telemetry cross-validation</span>
                </li>
                <li className={styles.heroTrustItem}>
                  <ShieldCheck size={17} className={styles.heroTrustIcon} aria-hidden="true" />
                  <span>Configurable confidence thresholds &amp; full audit trail</span>
                </li>
              </ul>
            </div>

            <div className={styles.verdictCard}>
              <div className={styles.verdictCardTop}>
                <span className={styles.verdictCardLabel}>Sample Incident Reconstruction</span>
                <span className={styles.sampleBadge}>Illustrative Verdict Payload</span>
              </div>

              <div
                className={styles.scenarioTabs}
                role="tablist"
                aria-label="Sample digital incident reconstructions"
                aria-orientation="horizontal"
              >
                {SCENARIOS.map((scenario, idx) => {
                  const isActive = idx === activeScenarioIdx;
                  return (
                    <button
                      key={scenario.id}
                      ref={(el) => {
                        scenarioTabRefs.current[idx] = el;
                      }}
                      type="button"
                      role="tab"
                      id={`scenario-tab-${scenario.id}`}
                      aria-selected={isActive}
                      aria-controls={`scenario-panel-${scenario.id}`}
                      tabIndex={isActive ? 0 : -1}
                      className={`${styles.scenarioTab} ${isActive ? styles.scenarioTabActive : ''}`}
                      onClick={() => setActiveScenarioIdx(idx)}
                      onKeyDown={(e) => handleScenarioKeyDown(e, idx)}
                    >
                      {scenario.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                id={`scenario-panel-${activeScenario.id}`}
                aria-labelledby={`scenario-tab-${activeScenario.id}`}
                className={styles.verdictPanel}
              >
                <div className={styles.verdictMetaHeader}>
                  <div className={styles.verdictIds}>
                    <span className={styles.verdictClaimId}>{activeScenario.claimRef}</span>
                    <span className={styles.verdictVertical}>{activeScenario.vertical}</span>
                  </div>
                  <span
                    className={
                      activeScenario.verdictTone === 'verified'
                        ? styles.statusPillVerified
                        : styles.statusPillFlagged
                    }
                  >
                    {activeScenario.verdictTone === 'verified' ? (
                      <CheckCircle2 size={14} aria-hidden="true" />
                    ) : (
                      <AlertTriangle size={14} aria-hidden="true" />
                    )}
                    {activeScenario.verdictTitle}
                  </span>
                </div>

                <div className={styles.confidenceBox}>
                  <div className={styles.confidenceRow}>
                    <span className={styles.confidenceLabel}>Confidence Score</span>
                    <span className={styles.confidenceValue}>
                      {activeScenario.confidencePercent.toFixed(1)}%
                    </span>
                  </div>
                  <div className={styles.confidenceTrack} aria-hidden="true">
                    <div
                      className={
                        activeScenario.verdictTone === 'verified'
                          ? styles.confidenceFillHigh
                          : styles.confidenceFillMedium
                      }
                      style={{ width: `${activeScenario.confidencePercent}%` }}
                    />
                  </div>
                </div>

                <div className={styles.sourceGrid}>
                  {activeScenario.sources.map((src) => (
                    <div key={src.name} className={styles.sourceCell}>
                      <span className={styles.sourceName}>{src.name}</span>
                      <span className={src.matched ? styles.sourceMatch : styles.sourceGap}>
                        {src.status}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  className={
                    activeScenario.verdictTone === 'verified'
                      ? styles.integrityBannerVerified
                      : styles.integrityBannerFlagged
                  }
                >
                  {activeScenario.verdictTone === 'verified' ? (
                    <CheckCircle2 size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
                  ) : (
                    <AlertTriangle size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
                  )}
                  <span>{activeScenario.integrityCheck}</span>
                </div>

                <div className={styles.verdictSummaryBar}>
                  <span className={styles.verdictOutcomeText}>{activeScenario.outcome}</span>
                  <span className={styles.verdictAuditDigest}>{activeScenario.auditDigest}</span>
                </div>

                <div className={styles.verdictCardFooter}>
                  <span className={styles.verdictFooterMeta}>
                    Turnaround: {activeScenario.turnaround}
                  </span>
                  <a href="#contact" className={styles.darkActionLink}>
                    Request Sample Walkthrough <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 2: FOUR CORE CLAIMS-INTELLIGENCE CAPABILITIES (LIGHT)
         ========================================================= */}
      <section
        className={`${styles.capabilitiesSection} ${styles.lightBand}`}
        aria-labelledby="capabilities-heading"
      >
        <div className={styles.container}>
          <h2 id="capabilities-heading" className={styles.srOnly}>
            Core Claims-Intelligence Capabilities
          </h2>
          <div className={styles.capabilitiesGrid}>
            {CAPABILITIES.map(({ title, body, icon: Icon }) => (
              <article key={title} className={styles.capabilityCard}>
                <div className={styles.capabilityHeader}>
                  <span className={styles.capabilityIconWrap} aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <h3 className={styles.capabilityTitle}>{title}</h3>
                </div>
                <p className={styles.capabilityBody}>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 3: CAUSAL PIPELINE & COMPARISON MATRIX (LIGHT)
         ========================================================= */}
      <section
        id="workflow"
        className={`${styles.workflowSection} ${styles.lightBand} ${styles.anchoredSection}`}
        aria-labelledby="workflow-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrowLight}>01 / HOW AROVEN WORKS</p>
            <h2 id="workflow-title" className={styles.sectionTitleLight}>
              From fragmented telemetry to an adjuster-ready verdict in hours.
            </h2>
            <p className={styles.sectionSubtitleLight}>
              Aroven ingests raw technical records, reconstructs the incident timeline, cross-checks
              independent systems for tampering or gaps, and delivers a scored dossier to your claims team.
            </p>
          </div>

          <div className={styles.pipelineGrid}>
            {PIPELINE_STAGES.map(({ step, title, body, tag, icon: Icon }) => (
              <article key={step} className={styles.pipelineCard}>
                <div className={styles.pipelineTop}>
                  <span className={styles.pipelineStepNum}>STEP {step}</span>
                  <span className={styles.pipelineIconWrap} aria-hidden="true">
                    <Icon size={18} />
                  </span>
                </div>
                <h3 className={styles.pipelineTitle}>{title}</h3>
                <p className={styles.pipelineBody}>{body}</p>
                <span className={styles.pipelineTag}>{tag}</span>
              </article>
            ))}
          </div>

          <div className={styles.comparisonGrid}>
            <div className={styles.comparisonLegacy}>
              <div className={styles.comparisonHeadingRow}>
                <h3 className={styles.comparisonTitle}>Traditional Manual Claims Review</h3>
                <span className={styles.comparisonTagLegacy}>MANUAL WORKFLOW</span>
              </div>
              <ul className={styles.comparisonList}>
                {MANUAL_COMPARISON.map((item) => (
                  <li key={item} className={styles.comparisonItem}>
                    <Clock size={16} className={styles.comparisonIconMuted} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.comparisonAegis}>
              <div className={styles.comparisonHeadingRow}>
                <h3 className={styles.comparisonTitle}>Aroven Claims-Intelligence Layer</h3>
                <span className={styles.comparisonTagAegis}>AROVEN AEGIS</span>
              </div>
              <ul className={styles.comparisonList}>
                {AROVEN_COMPARISON.map((item) => (
                  <li key={item} className={styles.comparisonItem}>
                    <CheckCircle2
                      size={16}
                      className={styles.comparisonIconVerified}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 4: INTERACTIVE AEGIS 4-LAYER ENGINE (DARK)
         ========================================================= */}
      <section
        id="architecture"
        className={`${styles.architectureSection} ${styles.darkBand} ${styles.anchoredSection}`}
        aria-labelledby="architecture-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrowSectionDark}>02 / AEGIS INTELLIGENCE ARCHITECTURE</p>
            <h2 id="architecture-title" className={styles.sectionTitleDark}>
              The claims-intelligence layer between Systems of Record and Systems of Action.
            </h2>
            <p className={styles.sectionSubtitleDark}>
              Deploy modular verification and causal reconstruction on top of your existing core
              administration stack without rip-and-replace migration.
            </p>
          </div>

          <div className={styles.placementStrip}>
            <div className={styles.placementNode}>
              <span className={styles.placementLabel}>Systems of Record</span>
              <span className={styles.placementValue}>Guidewire · Duck Creek · Custom Core</span>
            </div>
            <div className={styles.placementArrow} aria-hidden="true">
              <ArrowRight size={18} />
            </div>
            <div className={styles.placementNodeCore}>
              <span className={styles.placementLabel}>Aroven Intelligence Layer</span>
              <span className={styles.placementValue}>
                Ingestion · Cross-Validation · Confidence Verdicts
              </span>
            </div>
            <div className={styles.placementArrow} aria-hidden="true">
              <ArrowRight size={18} />
            </div>
            <div className={styles.placementNode}>
              <span className={styles.placementLabel}>Systems of Action</span>
              <span className={styles.placementValue}>
                Adjusters · TPA Handlers · SIU · AI Agents
              </span>
            </div>
          </div>

          <div className={styles.architectureLayout}>
            <div
              className={styles.layerTabList}
              role="tablist"
              aria-label="Aegis intelligence engine layers"
              aria-orientation="vertical"
            >
              {ENGINE_LAYERS.map((layer, idx) => {
                const isActive = idx === activeLayerIdx;
                return (
                  <button
                    key={layer.id}
                    ref={(el) => {
                      layerTabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`layer-tab-${layer.id}`}
                    aria-selected={isActive}
                    aria-controls={`layer-panel-${layer.id}`}
                    tabIndex={isActive ? 0 : -1}
                    className={`${styles.layerTabBtn} ${isActive ? styles.layerTabBtnActive : ''}`}
                    onClick={() => setActiveLayerIdx(idx)}
                    onKeyDown={(e) => handleLayerKeyDown(e, idx)}
                  >
                    <span className={styles.layerIdBadge}>{layer.id}</span>
                    <span className={styles.layerTabCopy}>
                      <span className={styles.layerTabTitle}>{layer.name}</span>
                      <span className={styles.layerTabSub}>{layer.subtitle}</span>
                    </span>
                    <span className={styles.layerTabCode}>{layer.code}</span>
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`layer-panel-${activeLayer.id}`}
              aria-labelledby={`layer-tab-${activeLayer.id}`}
              className={styles.layerPanel}
            >
              <div className={styles.schematicBox}>
                <div className={styles.schematicHeader}>
                  <span className={styles.schematicTitle}>Aegis Engine Pipeline</span>
                  <span className={styles.schematicActiveTag}>
                    ACTIVE: LAYER {activeLayer.id} · {activeLayer.code}
                  </span>
                </div>
                <div className={styles.schematicTiers} aria-hidden="true">
                  {ENGINE_LAYERS.map((node, idx) => (
                    <div
                      key={node.id}
                      className={`${styles.schematicNode} ${
                        idx === activeLayerIdx ? styles.schematicNodeActive : ''
                      }`}
                    >
                      <span className={styles.schematicNodeId}>LAYER {node.id}</span>
                      <span className={styles.schematicNodeLabel}>{node.shortName}</span>
                    </div>
                  ))}
                </div>
              </div>

              <h3 className={styles.layerPanelHeading}>
                Layer {activeLayer.id} — {activeLayer.name}
              </h3>
              <p className={styles.layerPanelSummary}>{activeLayer.summary}</p>

              <div className={styles.layerSpecGrid}>
                <div className={styles.layerSpecCell}>
                  <span className={styles.layerSpecLabel}>Upstream Inputs</span>
                  <span className={styles.layerSpecValue}>{activeLayer.inputs}</span>
                </div>
                <div className={styles.layerSpecCell}>
                  <span className={styles.layerSpecLabel}>Core Verification Logic</span>
                  <span className={styles.layerSpecValue}>{activeLayer.logic}</span>
                </div>
                <div className={styles.layerSpecCell}>
                  <span className={styles.layerSpecLabel}>Structured Output</span>
                  <span className={styles.layerSpecValue}>{activeLayer.output}</span>
                </div>
                <div className={styles.layerSpecCell}>
                  <span className={styles.layerSpecLabel}>Integration Target</span>
                  <span className={styles.layerSpecValue}>{activeLayer.integration}</span>
                </div>
              </div>

              <div className={styles.layerPanelFooter}>
                <span className={styles.layerArtifactMono}>{activeLayer.artifact}</span>
                <div className={styles.layerPanelFooterLinks}>
                  <a href="#contact" className={styles.darkActionLink}>
                    Request API Walkthrough <ArrowRight size={14} aria-hidden="true" />
                  </a>
                  <a href="#contact" className={styles.darkActionLink}>
                    Request API Walkthrough <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 5: SIX TARGET VERTICALS & BUYERS (LIGHT)
         ========================================================= */}
      <section
        id="verticals"
        className={`${styles.verticalsSection} ${styles.lightBand} ${styles.anchoredSection}`}
        aria-labelledby="verticals-title"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrowLight}>03 / TARGET VERTICALS</p>
            <h2 id="verticals-title" className={styles.sectionTitleLight}>
              Purpose-built for technical and digital-service claims.
            </h2>
            <p className={styles.sectionSubtitleLight}>
              Modular evidence connectors and causal verification algorithms tailored to six complex
              digital and operational risk domains.
            </p>
          </div>

          <div className={styles.verticalsGrid}>
            {TARGET_VERTICALS.map(({ code, name, description, signals, icon: Icon }) => (
              <article key={name} className={styles.verticalCard}>
                <div className={styles.verticalTop}>
                  <span className={styles.verticalIconWrap} aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <span className={styles.verticalCode}>VERTICAL {code}</span>
                </div>
                <h3 className={styles.verticalTitle}>{name}</h3>
                <p className={styles.verticalBody}>{description}</p>
                <p className={styles.verticalSignals}>{signals}</p>
              </article>
            ))}
          </div>

          <div className={styles.buyersBlock}>
            <h3 className={styles.buyersHeading}>Built for Carrier, MGA &amp; TPA Operations</h3>
            <div className={styles.buyersGrid}>
              <article className={styles.buyerCard}>
                <p className={styles.buyerRole}>Specialty Cyber Insurers &amp; Cyber MGAs</p>
                <h4 className={styles.buyerTitle}>Compress Technical BI Adjudication</h4>
                <p className={styles.buyerBody}>
                  Cut complex breach, auth-anomaly, and cloud-outage claim turnaround from weeks to
                  hours while preserving strict loss-ratio discipline.
                </p>
                <div className={styles.buyerLinks}>
                  <a href={DEMO_MAILTO} className={styles.lightActionLink}>
                    Schedule Briefing <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>

              <article className={styles.buyerCard}>
                <p className={styles.buyerRole}>Mid-Sized Commercial P&amp;C Carriers</p>
                <h4 className={styles.buyerTitle}>Augment Guidewire &amp; Duck Creek</h4>
                <p className={styles.buyerBody}>
                  Drop in API-first digital-evidence intelligence alongside your existing core claims
                  system—no multi-year core replacement required.
                </p>
                <div className={styles.buyerLinks}>
                  <a href={DEMO_MAILTO} className={styles.lightActionLink}>
                    Schedule Briefing <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>

              <article className={styles.buyerCard}>
                <p className={styles.buyerRole}>TPAs &amp; Reinsurers</p>
                <h4 className={styles.buyerTitle}>Standardize Forensic Auditability</h4>
                <p className={styles.buyerBody}>
                  Enforce uniform cross-source verification across handler teams, surface potential
                  log tampering early, and document every ruling end to end.
                </p>
                <div className={styles.buyerLinks}>
                  <a href={DEMO_MAILTO} className={styles.lightActionLink}>
                    Request Vertical Brief <ArrowRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 6: CONFIDENCE SCORING & AUDITABILITY (DARK)
         ========================================================= */}
      <section
        id="audit"
        className={`${styles.auditSection} ${styles.darkBand} ${styles.anchoredSection}`}
        aria-labelledby="audit-title"
      >
        <div className={styles.container}>
          <div className={styles.auditGrid}>
            <div>
              <p className={styles.eyebrowSectionDark}>04 / CONFIDENCE &amp; AUDITABILITY</p>
              <h2 id="audit-title" className={styles.sectionTitleDark}>
                Explainable thresholds. Zero black-box verdicts.
              </h2>
              <p className={styles.sectionSubtitleDark}>
                Every automated verdict must withstand SIU scrutiny and reinsurer review. Aroven pairs
                calibrated confidence scoring with source-level provenance.
              </p>

              <ol className={styles.guaranteesList}>
                <li className={styles.guaranteeItem}>
                  <span className={styles.guaranteeNum}>01</span>
                  <div>
                    <h3 className={styles.guaranteeTitle}>Evidence retains source provenance</h3>
                    <p className={styles.guaranteeDesc}>
                      Every log slice, vendor feed, and transaction record remains cryptographically
                      linked to its origin system, timestamp, and ingestion hash.
                    </p>
                  </div>
                </li>
                <li className={styles.guaranteeItem}>
                  <span className={styles.guaranteeNum}>02</span>
                  <div>
                    <h3 className={styles.guaranteeTitle}>Integrity gaps are surfaced explicitly</h3>
                    <p className={styles.guaranteeDesc}>
                      Missing telemetry windows, clock skew, or tampering indicators lower confidence
                      and flag exact discrepancies rather than guessing.
                    </p>
                  </div>
                </li>
                <li className={styles.guaranteeItem}>
                  <span className={styles.guaranteeNum}>03</span>
                  <div>
                    <h3 className={styles.guaranteeTitle}>Human adjusters stay in control</h3>
                    <p className={styles.guaranteeDesc}>
                      High-confidence findings accelerate straight-through triage; borderline or
                      flagged cases route automatically to adjusters and SIU teams.
                    </p>
                  </div>
                </li>
              </ol>
            </div>

            <div className={styles.payloadCard}>
              <div className={styles.payloadHead}>
                <span className={styles.payloadTitle}>VERDICT &amp; AUDIT PAYLOAD · JSON</span>
                <span className={styles.sampleBadge}>Illustrative Verdict Payload</span>
              </div>

              <pre className={styles.payloadCodeBlock}>
                <code>
                  {`{\n  `}
                  <span className={styles.payloadKey}>&quot;claim_ref&quot;</span>
                  {`: `}
                  <span className={styles.payloadStr}>&quot;CLM-2026-8412&quot;</span>
                  {`,\n  `}
                  <span className={styles.payloadKey}>&quot;verdict&quot;</span>
                  {`: `}
                  <span className={styles.payloadStr}>&quot;VERIFIED_CAUSE&quot;</span>
                  {`,\n  `}
                  <span className={styles.payloadKey}>&quot;confidence_score&quot;</span>
                  {`: `}
                  <span className={styles.payloadNum}>0.964</span>
                  {`,\n  `}
                  <span className={styles.payloadKey}>&quot;integrity_status&quot;</span>
                  {`: `}
                  <span className={styles.payloadStr}>&quot;CORROBORATED&quot;</span>
                  {`,\n  `}
                  <span className={styles.payloadKey}>&quot;missing_sources&quot;</span>
                  {`: [],\n  `}
                  <span className={styles.payloadKey}>&quot;recommended_action&quot;</span>
                  {`: `}
                  <span className={styles.payloadStr}>&quot;ADJUSTER_FAST_TRACK&quot;</span>
                  {`,\n  `}
                  <span className={styles.payloadKey}>&quot;audit_digest&quot;</span>
                  {`: `}
                  <span className={styles.payloadStr}>&quot;aud_9f2c4e18...81b0&quot;</span>
                  {`\n}`}
                </code>
              </pre>

              <ul className={styles.payloadRows}>
                {AUDIT_TRAIL_EVENTS.map((ev) => (
                  <li key={ev.code} className={styles.payloadRow}>
                    <div>
                      <span className={styles.payloadEventCode}>{ev.code}</span>
                      <span className={styles.payloadEventDetail}>{ev.detail}</span>
                    </div>
                    <span className={styles.payloadEventMeta}>{ev.meta}</span>
                  </li>
                ))}
              </ul>

              <div className={styles.payloadFoot}>
                <div className={styles.payloadFootLinks}>
                  <a href="#contact" className={styles.darkActionLink}>
                    Request Architecture Brief <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          SECTION 7: CLOSING CTA & PRODUCTION FOOTER (DARK)
         ========================================================= */}
      <section
        id="contact"
        className={`${styles.closingSection} ${styles.darkBand} ${styles.anchoredSection}`}
        aria-labelledby="closing-title"
      >
        <div className={styles.container}>
          <div className={styles.closingCard}>
            <div className={styles.closingCopy}>
              <h2 id="closing-title" className={styles.closingTitle}>
                Accelerate technical claims resolution without sacrificing audit rigor.
              </h2>
              <p className={styles.closingSubtitle}>
                Connect Aroven Labs between your claims system of record and your adjusting teams via
                modular APIs.
              </p>
              <div className={styles.closingActions}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={styles.secondaryDarkBtn}
                >
                  {copiedEmail ? 'Copied: harshitg9550@gmail.com' : 'Copy: harshitg9550@gmail.com'}
                </button>
              </div>
            </div>
            <div className={styles.contactFormWrap}>
              {contactSubmitted ? (
                <div className={styles.contactSuccess} role="status">
                  <h3>Request received</h3>
                  <p>
                    Thank you, {contactName}. We&apos;ll reach out to <strong>{contactEmail}</strong>{' '}
                    with technical documentation and walkthrough times.
                  </p>
                  <button
                    type="button"
                    className={styles.secondaryDarkBtn}
                    onClick={() => {
                      setContactSubmitted(false);
                      setContactName('');
                      setContactEmail('');
                      setContactOrg('');
                      setContactMessage('');
                    }}
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form className={styles.contactForm} onSubmit={handleContactSubmit}>
                  <div className={styles.contactRow}>
                    <label className={styles.contactLabel}>
                      Name *
                      <input
                        type="text"
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Jane Doe"
                        className={styles.contactInput}
                      />
                    </label>
                    <label className={styles.contactLabel}>
                      Work email *
                      <input
                        type="email"
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="jane@carrier.com"
                        className={styles.contactInput}
                      />
                    </label>
                  </div>
                  <label className={styles.contactLabel}>
                    Organization / Role
                    <input
                      type="text"
                      value={contactOrg}
                      onChange={(e) => setContactOrg(e.target.value)}
                      placeholder="Claims Director, Cyber MGA"
                      className={styles.contactInput}
                    />
                  </label>
                  <label className={styles.contactLabel}>
                    Integration or vertical notes
                    <textarea
                      rows={3}
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Guidewire ClaimCenter, cyber/SaaS outage reconstruction..."
                      className={styles.contactTextarea}
                    />
                  </label>
                  {contactError && (
                    <p role="alert" style={{ color: '#991b1b', fontSize: '0.875rem', margin: 0 }}>
                      {contactError}
                    </p>
                  )}
                  <button type="submit" disabled={contactSubmitting} className={styles.primaryBtn}>
                    {contactSubmitting ? 'Sending...' : 'Request Technical Demo'}{' '}
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <footer className={`${styles.siteFooter} ${styles.darkBand}`}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div className={styles.footerBrandCol}>
              <Link href="/" className={styles.brandLink}>
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                  <path
                    d="M14 2.5L24 6.5V13.8C24 19.6 19.8 24.4 14 26C8.2 24.4 4 19.6 4 13.8V6.5L14 2.5Z"
                    stroke="#38BDF8"
                    strokeWidth="1.75"
                    fill="#0B1220"
                  />
                  <path
                    d="M9.5 14.3L12.6 17.4L18.8 11.2"
                    stroke="#F8FAFC"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className={styles.brandWordmark}>
                  AROVEN <span className={styles.brandBadge}>LABS</span>
                </span>
              </Link>
              <p className={styles.footerDesc}>
                Claims-intelligence infrastructure for insurers, MGAs, and TPAs.
              </p>
              <p className={styles.footerDisclaimer}>
                Interactive reconstructions and sandbox views display illustrative sample records.
              </p>
            </div>

            <div>
              <h3 className={styles.footerColTitle}>Platform</h3>
              <ul className={styles.footerLinkList}>
                <li>
                  <a href="#workflow" className={styles.footerLink}>
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#architecture" className={styles.footerLink}>
                    Aegis Engine
                  </a>
                </li>
                <li>
                  <a href="#verticals" className={styles.footerLink}>
                    Target Verticals
                  </a>
                </li>
                <li>
                  <a href="#audit" className={styles.footerLink}>
                    Auditability
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className={styles.footerColTitle}>Interactive Demos</h3>
              <ul className={styles.footerLinkList}>
                <li>
                  <a href="#workflow" className={styles.footerLink}>
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#architecture" className={styles.footerLink}>
                    Aegis Engine
                  </a>
                </li>
                <li>
                  <a href="#audit" className={styles.footerLink}>
                    Audit Trail
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className={styles.footerColTitle}>Enterprise Contact</h3>
              <ul className={styles.footerLinkList}>
                <li>
                  <a href="mailto:harshitg9550@gmail.com" className={styles.footerLink}>
                    harshitg9550@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>© 2026 AROVEN LABS</span>
            <span>CLAIMS INTELLIGENCE INFRASTRUCTURE</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
