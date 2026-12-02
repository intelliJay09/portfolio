// The About page's career, from the canonical work history (re-locked 2026-11-24, the same nine
// roles LinkedIn lists). Each role sits in the lane of the work it grew: Build (the web), Run (keeping
// and selling to customers, now the whole journey) and Fix (support: answering what went wrong).
// Zera sits in all three: she builds each client's system, runs the customer lifecycle on top of it,
// and is the technical contact who fixes what breaks.
// Dates are months; a role with no end is current. Newest first, by start date, the same order as
// LinkedIn and her CVs, so a recruiter reads her current work before anything else (her call, 2026-12-02).

import type { Layer } from './triage'

export type Role = {
  org: string
  title: string
  kind?: string
  from: [number, number]
  to?: [number, number]
  lanes: Layer[]
  line?: string
}

export const ROLES: Role[] = [
  {
    org: 'Zera', title: 'Lifecycle Marketing and CRM Automation Lead', kind: 'Full-time', from: [2025, 11], lanes: [1, 2, 3],
    line: 'I build the system each client’s business runs on, run the customer lifecycle on top of it, and I’m the technical contact for every client.',
  },
  { org: 'Day&Night Support', title: 'Payment Recovery Agent', kind: 'Contract', from: [2025, 1], to: [2025, 4], lanes: [2] },
  {
    org: 'Command Space', title: 'Frontend Developer', kind: 'Part-time', from: [2024, 7], lanes: [1],
    line: 'I build websites for a digital marketing agency and its clients, on an eight-person engineering team. My technical SEO fixes grew organic search traffic 60% and took a client site into Google’s top 3.',
  },
  { org: 'Buwelo Ghana', title: 'Telesales Representative', from: [2024, 1], to: [2024, 6], lanes: [2] },
  {
    org: 'Fair Trade Outsourcing Ghana', title: 'Proctor and Technical Support Facilitator', from: [2022, 5], to: [2023, 5], lanes: [3],
    line: 'I ran online and in-person exams, and fixed test-takers’ technical problems as they came up.',
  },
  {
    org: 'BLUETOWN', title: 'Customer Success Manager', from: [2020, 11], to: [2022, 1], lanes: [2],
    line: 'I managed each customer from first contact to signed deal, and kept 500+ customer records accurate in Microsoft Dynamics. Customer satisfaction stayed at 90%.',
  },
  {
    org: 'miLife Insurance', title: 'Customer Service Specialist', from: [2019, 10], to: [2020, 10], lanes: [3],
    line: 'I handled claims, questions and withdrawals at 98% accuracy. Early policy reviews with customers cut cancellations 15%.',
  },
  {
    org: 'DerkOnline', title: 'Frontend Developer', kind: 'Freelance', from: [2019, 4], to: [2024, 9], lanes: [1],
    line: 'I built more than 25 websites for clients, as their one contact from the design to the launch and after.',
  },
  {
    org: 'WopeDigital', title: 'Technical Customer Support Specialist', kind: 'Internship', from: [2019, 1], to: [2019, 3], lanes: [3],
    line: 'I found frontend and UX problems for web development clients, and wrote them up as clear briefs for the developers.',
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

// "Jan to Mar 2019", "Apr 2019 to Sep 2024", "Jul 2024 to now"
export function span({ from, to }: Role) {
  const [fy, fm] = from
  if (!to) return `${MONTHS[fm - 1]} ${fy} to now`
  const [ty, tm] = to
  return fy === ty ? `${MONTHS[fm - 1]} to ${MONTHS[tm - 1]} ${fy}` : `${MONTHS[fm - 1]} ${fy} to ${MONTHS[tm - 1]} ${ty}`
}
