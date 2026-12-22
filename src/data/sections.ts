export type Section = {
  id: string
  title: string
  color: string
  summary: string   // short text on the floating title card
  details: string[] // paragraphs for the large side panel
}

export const SECTIONS: Section[] = [
  {
    id: 'letter',
    title: 'Letter from the Chairman',
    color: '#c9a227',
    summary: 'Placeholder: a short introduction, in character.',
    details: ['Placeholder: the full letter from the chairman.', 'A second paragraph goes here.'],
  },
  {
    id: 'highlights',
    title: 'Year in Review',
    color: '#e8734f',
    summary: 'Placeholder: key numbers and milestones.',
    details: ['Placeholder: highlights, numbers and milestones.'],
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
    summary: 'Placeholder: onisland.io case study.',
    details: ['Placeholder: the onisland.io case study.'],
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