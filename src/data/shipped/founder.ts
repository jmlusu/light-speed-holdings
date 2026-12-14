/**
 * Founder profile — source of record for the /about founder and consulting sections.
 *
 * Every fact below traces to one of:
 *   - `Jacob Mlusu Master Resume 2026.md` — the master document for roles, dates,
 *     clients, engagements, education, research and awards.
 *   - `Jacob Mlusu Work and Research Background.pdf` and
 *     `Jack Mlusu Biography from QWEN 26_August_2026.pdf` — narrative biography.
 *   - Human CEO confirmation, 2026-12-09: the B.S. is University of South Alabama,
 *     May 2007. The master resume still carries a stale 2005–2009 range for that
 *     degree; the confirmed institution and year win.
 *
 * Rules for editing:
 *   - No client, metric, credential or award may be added unless a source above
 *     states it. If a claim cannot be cited, it does not belong on the page.
 *   - Keep the resume's precision: he led integration workstreams *inside*
 *     multi-million-dollar programmes, not the programmes themselves.
 *   - `FounderSection` and `ConsultingDisciplineSection` render this object
 *     directly, so the two copies cannot drift apart.
 */

export interface FounderStat {
  value: string;
  label: string;
}

export interface FounderEducation {
  degree: string;
  field: string;
  institution: string;
  location: string;
  year: string;
  detail: string;
}

export interface FounderDifferentiator {
  title: string;
  body: string;
}

export interface FounderEngagement {
  client: string;
  work: string;
  sector: string;
}

export interface FounderDemand {
  title: string;
  body: string;
}

export interface FounderProfile {
  name: string;
  shortName: string;
  initials: string;
  title: string;
  location: string;
  languages: string[];
  lead: string;
  executiveBio: string;
  record: FounderStat[];
  education: FounderEducation[];
  engineering: { heading: string; body: string };
  differentiators: FounderDifferentiator[];
  consulting: {
    firm: string;
    role: string;
    location: string;
    period: string;
    years: string;
    lead: string;
    demandsHeading: string;
    demands: FounderDemand[];
    engagementsHeading: string;
    engagements: FounderEngagement[];
    additionalHeading: string;
    additional: string[];
    translationHeading: string;
    translation: string;
    framingNote: string;
  };
}

export const founderProfile: FounderProfile = {
  name: 'Jacob “Jack” Mlusu',
  shortName: 'Jack Mlusu',
  initials: 'JM',
  title: 'Founder & Chief Executive Officer',
  location: 'Lilongwe, Malawi',
  languages: ['English', 'Chichewa'],

  lead:
    'Jack Mlusu is an experienced technology, data and transformation leader whose work spans ' +
    'corporate America, global health and public-sector institutions. His experience includes ' +
    'Accenture, AstraZeneca and Last Mile Health, where he led global data architecture work. ' +
    'Across these environments, he has contributed to consequential, complex programmes that ' +
    'demand sound judgement, analytical rigour and delivery across organisational boundaries. ' +
    'He founded LightSpeed Holdings to bring that experience to AI-native organisations built ' +
    'for Malawi, the SADC region and beyond.',

  executiveBio:
    'Jack Mlusu is the Founder and Chief Executive Officer of LightSpeed Holdings, the ' +
    'AI-native company builder he established in Lilongwe, Malawi. He is an experienced leader ' +
    'whose career spans corporate America, global health and public-sector work, including ' +
    'experience with Accenture, AstraZeneca and Last Mile Health. At Accenture in Washington, ' +
    'D.C., he spent nearly a decade contributing to technology integration workstreams within ' +
    'multi-million-dollar transformation programmes for Fortune 500 and public-sector clients. ' +
    'At Last Mile Health, he led global data architecture work supporting health systems and ' +
    'programmes across multiple countries. His professional experience also includes work ' +
    'connected to federal agencies and complex institutional environments where decisions carry ' +
    'operational, regulatory and public consequences. Trained in chemical engineering, Jack ' +
    'approaches organisations and data as interconnected systems. The discipline taught him to ' +
    'interrogate variables, test relationships, recognise patterns and understand how small ' +
    'changes can affect an entire process. He brings that same rigour to analysing and visualising ' +
    'data, often looking beyond the obvious metric to identify structure, relationships and ' +
    'signals that might otherwise be missed. His graduate studies at Howard University in ' +
    'Washington, D.C., added a research dimension to that foundation: he conducted technical ' +
    'research, presented at national professional meetings and led a team of five researchers. ' +
    'At LightSpeed, he brings these experiences together at the intersection of AI, enterprise ' +
    'transformation and organisational architecture, building operating models where governed ' +
    'agent teams execute inside boundaries set by people. His conviction is structural: the next ' +
    'generation of businesses will be built AI-native, with human authority at the centre of ' +
    'every decision that matters.',

  record: [
    { value: '19', label: 'Years across engineering, data and transformation' },
    { value: '9', label: 'Years at Accenture, Washington, D.C.' },
    { value: '800+', label: 'Systems in a single integration scope' },
    { value: '5', label: 'Researchers led at Howard University' },
  ],

  education: [
    {
      degree: 'M.S.',
      field: 'Chemical Engineering',
      institution: 'Howard University',
      location: 'Washington, D.C.',
      year: '2011',
      detail:
        'Thesis: “The Kinetics of Redox Reactions of Hexavalent Chromium and ' +
        'Trichloroethylene in Wastes Containing Both Contaminants.” Presented at AIChE ' +
        'and ACS national meetings; AIChE research award recognition, 2011.',
    },
    {
      degree: 'B.S.',
      field: 'Chemical Engineering',
      institution: 'University of South Alabama',
      location: 'Mobile, Alabama',
      year: '2007',
      detail:
        'Reaction engineering, mass transfer, heat transfer, thermodynamics, process design ' +
        'and systems analysis.',
    },
  ],

  engineering: {
    heading: 'The engineering discipline behind the way he sees data',
    body:
      'Chemical engineering trains its practitioners to understand systems in which multiple ' +
      'variables interact, conditions change and outcomes depend on the relationships between ' +
      'parts. Jack’s academic foundation in reaction kinetics, mass transfer, heat transfer, ' +
      'process design and systems analysis taught him to examine how processes behave, test ' +
      'assumptions and distinguish meaningful patterns from surface-level observations. His ' +
      'master’s research modelled two contaminants reacting at once in the same waste stream — ' +
      'a problem with no clean variables, no single cause and real consequences if the model was ' +
      'wrong. That training shaped how he analyses and visualises data: he looks for relationships, ' +
      'dependencies, anomalies and patterns across a system, and is prepared to view the same ' +
      'evidence through a different analytical lens. The discipline is directly relevant to ' +
      'enterprise transformation, where many systems, owners and constraints interact to produce ' +
      'one outcome. He learned to hold complexity in a model before acting on it, and to test the ' +
      'model against evidence. It is why he treats architecture as an argument rather than a diagram.',
  },

  differentiators: [
    {
      title: 'Leadership across complex institutions',
      body:
        'Experience across Accenture, AstraZeneca and Last Mile Health, spanning corporate ' +
        'America, global health and public-sector environments. His work has involved complex ' +
        'programmes, cross-functional teams, senior stakeholders and governance that must hold ' +
        'under scrutiny.',
    },
    {
      title: 'Regulated-industry depth',
      body:
        'Pharmaceutical regulatory information at Sanofi, financial services at Bank of America, ' +
        'healthcare marketplaces at CMS, utilities at Duke Energy. Regulated work teaches the ' +
        'difference between a demonstration and a control.',
    },
    {
      title: 'Global health and regional operating experience',
      body:
        'Led global data architecture work at Last Mile Health, with professional work spanning ' +
        'Malawi, Ghana, Ethiopia, Liberia and Sierra Leone. Combined with his corporate and ' +
        'public-sector experience, this gives him a grounded view of how technology and data ' +
        'must work across different institutional and country contexts.',
    },
    {
      title: 'Research-grounded, Malawi-rooted',
      body:
        'A chemical engineer educated at the University of South Alabama and Howard University ' +
        'in Washington, D.C. Howard’s place in the history of Black higher education and its ' +
        'research tradition form an important part of his academic story. He is based in Lilongwe ' +
        'and brings an international career back to the region.',
    },
  ],

  consulting: {
    firm: 'Accenture',
    role: 'Digital Business Integration Consultant / Practitioner',
    location: 'Washington, D.C.',
    period: 'October 2012 – November 2021',
    years: 'Nine years',
    lead:
      'Management consulting at Accenture is a filter and a forge. The filter is the firm’s ' +
      'selectivity at entry; the forge is the work itself — multi-million-dollar programmes, ' +
      'regulated industries, executive sponsors who expect the answer to hold under scrutiny. ' +
      'Jack spent October 2012 to November 2021 in the Washington, D.C. practice. What follows is ' +
      'what that work demanded of him, and what nine years of it teaches.',
    demandsHeading: 'What the work demanded',
    demands: [
      {
        title: 'Scale that cannot be hand-held',
        body:
          'Programmes measured in millions of dollars and integration scopes measured in hundreds ' +
          'of systems — including a pharmaceutical regulatory information programme spanning ' +
          '800+ systems on Veeva Vault RIM.',
      },
      {
        title: 'Regulation as a design constraint',
        body:
          'Pharmaceuticals, financial services, healthcare and utilities, where the audit trail is ' +
          'part of the deliverable rather than an afterthought.',
      },
      {
        title: 'An executive audience',
        body:
          'Reporting read by executives, not analysts: 5G rollout performance at Verizon, ' +
          'customer analytics at Comcast, and pre-sales architecture and pricing for ' +
          'multi-million-dollar bids.',
      },
      {
        title: 'Delivery, not slides',
        body:
          'Cross-functional teams of engineers, analysts and architects; Agile and DevOps ' +
          'delivery; governance frameworks that still worked after the deck was closed.',
      },
    ],
    engagementsHeading: 'Selected engagements',
    engagements: [
      {
        client: 'Sanofi',
        sector: 'Life sciences',
        work: 'Enterprise integration and migration strategy spanning 800+ systems (Veeva Vault RIM).',
      },
      {
        client: 'Verizon',
        sector: 'Telecommunications',
        work: 'Analytics and executive reporting supporting 5G network infrastructure rollout.',
      },
      {
        client: 'Comcast',
        sector: 'Telecommunications',
        work: 'Digital transformation, customer analytics and executive decision support for the Xfinity digital home platform.',
      },
      {
        client: 'Bank of America',
        sector: 'Financial services',
        work: 'Enterprise data quality, data management and regulatory readiness.',
      },
      {
        client: 'Centers for Medicare & Medicaid Services (CMS)',
        sector: 'Public sector',
        work: 'Affordable Care Act marketplace requirements and business analysis for health insurance plan filing.',
      },
      {
        client: 'Duke Energy',
        sector: 'Utilities',
        work: 'Digital transformation and operational data integration across merged business divisions.',
      },
      {
        client: 'Navy Federal Credit Union',
        sector: 'Financial services',
        work: 'Data engineering, machine-learning data pipeline testing and data quality.',
      },
      {
        client: 'AmerisourceBergen',
        sector: 'Healthcare distribution',
        work: 'Enterprise data management architecture and end-to-end integration processes.',
      },
    ],
    additionalHeading: 'Also named in his professional biography',
    additional: [
      'Goodwill Industries International',
      'Highmark Health',
      'Nationwide Insurance',
      'Johnson Controls / Tyco',
      'Trinity Health',
    ],
    translationHeading: 'Why this transfers to LightSpeed',
    translation:
      'LightSpeed’s operating model is the same discipline at a different scale. A 90-role ' +
      'registry is an integration problem. Five approval tiers are a controls problem. A ' +
      'seven-layer HAOMTGV model is an architecture problem. The agents are new; the standard ' +
      'is not. Clients are buying a governed system that can survive scrutiny — which is exactly ' +
      'what a decade of regulated delivery teaches.',
    framingNote:
      'This is an editorial reading of the role and its demands, not a statement about ' +
      'Accenture’s hiring criteria.',
  },
};

export default founderProfile;
