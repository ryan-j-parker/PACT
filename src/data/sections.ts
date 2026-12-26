export type Signoff = {
  closing: string  // e.g. "Respectfully submitted,"
  lines: string[]  // name, title, company: shown right-aligned
}

export type Section = {
  id: string
  title: string
  color: string
  summary: string    // short text on the floating title card
  greeting?: string  // optional opening line for letter-style sections
  details: string[]  // paragraphs for the large side panel; supports [label](https://url) links
  signoff?: Signoff  // optional signature block
}

export const SECTIONS: Section[] = [
  {
    id: 'letter',
    title: 'Letter from the Chairman',
    color: '#c9a227',
    summary: 'A note to shareholders on the year at Parker Applied Community Technologies.',
    greeting: 'To our shareholders,',
    details: [
      'It is my privilege to report on another year at Parker Applied Community Technologies K.K. Our mission is unchanged since the company’s founding: build technology that serves real communities, and make it a pleasure to use.',
      'PACT is headquartered in Japan. As Chairman, Chief Executive, and the entirety of the engineering department, I design and build full-stack web applications: React, Next.js and Node.js on the ground floor, and Three.js and WebGL on the upper levels, where the work becomes three-dimensional. You are standing in one of those upper levels now.',
      'This year’s flagship initiative, [onisland.io](https://onisland.io), grew out of first-hand experience; having lived on Okinawa as part of the US military community, I know how disorienting arrival can be. The platform now helps newly arrived families find their footing, and is handed out at the weekly newcomers’ brief at Camp Foster. A full account appears under Featured Initiative.',
      'The company also continues its programme of diversification. The Chairman is pursuing a Master of Public Health, sharpening PACT’s focus on technology that improves how people live, and our consumer division, Baseline Press, publishes digital products for mindful living.',
      'Looking ahead, PACT is open to new contracts, partnerships and collaborations, particularly work that puts careful engineering in service of people. Investor Relations stands ready to take your call.',
    ],
    signoff: {
      closing: 'Respectfully submitted,',
      lines: [
        'Ryan J. Parker',
        'Chairman & Chief Executive Officer',
        'Parker Applied Community Technologies K.K.',
      ],
    },
  },
    {
    id: 'highlights',
    title: 'Year in Review',
    color: '#e8734f',
    summary: 'Operating highlights and key figures for fiscal year 2026.',
    details: [
      'Operations: in September 2026 the company marked its first full year of operations in Okinawa. Alongside his duties at PACT, the Chairman serves full-time as a civilian with the US government, a long-term position he intends to keep.',
      'Partnerships: the Chairman and his wife, PACT’s most valued partner, will mark their second anniversary in March 2027.',
      'Product: [onisland.io](https://onisland.io) went live, and the company built the report you are reading now, an annual report rendered in WebGL.',
      'Education & training: the Chairman passed the halfway point of his Master of Public Health, with completion projected between September 2027 and early 2028, subject to market conditions. He also completed a slate of professional training and certification through his government role.',
      'Research & development: PACT’s audio laboratory began production of ambient and dungeon synth recordings this year. Guidance for the coming fiscal year: at least twelve completed tracks by July 2027. Label name to be announced.',
      'Key figures: Dobermans under management: 2 (Remington and Guinness). Felines: 1 (Mouse). Gym attendance: daily. Spearmint gum consumption: undisclosed, for competitive reasons.',
    ],
  },
  {
    id: 'divisions',
    title: 'Divisions',
    color: '#4fb3e8',
    summary: 'Placeholder: skills presented as business units.',
    details: ['Placeholder: each division and what it does.'],
  },
    {
    id: 'onisland',
    title: 'Featured Initiative',
    color: '#7ed957',
    summary: 'onisland.io: helping US military families find their footing in Okinawa.',
    details: [
      'Objective: arriving in Okinawa on orders means learning a new base, a new island and a new language at once, with the essentials scattered across briefings, binders and word of mouth. [onisland.io](https://onisland.io) gathers them in one place, on the device newcomers already carry.',
      'Origin: the initiative began with the Chairman’s own arrival on the island. Rather than a market study, the brief was simple: build the tool he wished he’d had in his first weeks.',
      'Product: a mobile-first progressive web app that installs to the home screen like a native app. It offers a full onboarding flow, ten live feature tiles covering the practicalities of island life, password-free magic-link sign-in, and sponsored listings that connect families with local businesses.',
      'Distribution: onisland.io is live. It is designed to reach families at the moment they need it most, by QR code at the weekly NOWA newcomers’ brief at Camp Foster, with a wider rollout to come.',
      'Engineering: built as a pnpm monorepo on React 19, Vite and TypeScript, styled with Tailwind v4, with Zustand and TanStack Query on the client and Supabase behind it. It is deployed on Vercel, measured with privacy-friendly Plausible analytics, and backed by a passing accessibility and test suite.',
      'Outlook: planned work includes containerised deployment on Azure, end-to-end testing with Playwright and, in Phase 3, a native iOS app built with Expo. Past performance is not a guarantee of future features.',
      'Visit [onisland.io](https://onisland.io) to see it in operation.',
    ],
},
  {
    id: 'holdings',
    title: 'Portfolio of Holdings',
    color: '#b57be8',
    summary: 'Placeholder: other projects.',
    details: ['Placeholder: other projects.'],
  },
  {
    id: 'contact',
    title: 'Investor Relations',
    color: '#e8e8e8',
    summary: 'Placeholder: contact details.',
    details: ['Placeholder: contact details and links.'],
  },
]