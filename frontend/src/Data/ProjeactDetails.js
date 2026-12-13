export const projectsData = [
  {
    id: 'fintech-ledger-platform',
    category: 'Web & Cloud',
    client: 'FinTech Enterprise',
    title: 'Automated B2B Invoice & Ledger Portal',
    summary:
      'Automated spreadsheet reconciliation across 14 regional branches, eliminating 5-day month-end closing delays and manual data entry discrepancies.',
    techStack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    challenge:
      'The client relied on manual spreadsheet reconciliation across 14 regional branches, causing 5-day month-end closing delays and frequent data entry discrepancies.',
    solution:
      'DEVNEXIS architected a role-based React and Node.js web platform backed by PostgreSQL with automated ledger validation rules and real-time audit trails.',
    result:
      'Reduced invoice reconciliation time by 68% and cut month-end financial closing from 5 days to under 6 hours.',
  },
  {
    id: 'fleet-dispatch-suite',
    category: 'Mobile & API',
    client: 'Supply Chain Logistics',
    title: 'Real-Time Fleet & Dispatch Mobile Suite',
    summary:
      'Field drivers lacked offline-capable route updates, leading to missed delivery windows and delayed dispatch visibility for operations managers.',
    techStack: ['React Native', 'Node.js', 'AWS', 'PostgreSQL'],
    challenge:
      'Field drivers lacked offline-capable route updates in low-connectivity zones, leading to missed delivery windows and delayed dispatch visibility for operations managers.',
    solution:
      'Built an offline-first React Native mobile app synced with a real-time Node.js dispatch engine on AWS with automated route optimization and live GPS telemetry.',
    result:
      'Improved on-time delivery rates by 41% and reduced dispatcher check-in calls by 75% across 300+ active fleet vehicles.',
  },
  {
    id: 'telehealth-patient-portal',
    category: 'UI/UX & Web',
    client: 'Healthcare Network',
    title: 'Multi-Clinic Patient Scheduling & Telehealth UI',
    summary:
      'Patients experienced a 42% drop-off during appointment booking due to a fragmented, non-responsive legacy web portal.',
    techStack: ['Figma', 'React', 'TypeScript', 'Docker'],
    challenge:
      'Patients experienced a 42% drop-off during appointment booking due to a fragmented, non-responsive legacy web portal across 18 partner clinics.',
    solution:
      'Designed an accessible WCAG-compliant design system in Figma and engineered a responsive React scheduling & video consultation portal with unified calendar sync.',
    result:
      'Cut booking abandonment by 54% and increased mobile self-service appointment scheduling by 2.3x within 60 days of launch.',
  },
];