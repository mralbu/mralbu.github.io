// Everything on the home page that isn't a post, project or publication lives here.
export const profile = {
  name: 'Marcelo Albuquerque',
  authorNames: ['Marcelo Albuquerque', 'Marcelo Ramalho Albuquerque'],
  shortName: 'mralbu',
  role: 'Petrophysicist, Data Scientist & PhD Candidate',
  description:
    'Petrophysicist, data scientist, and PhD candidate in Electrical Engineering. Applied machine learning, statistics, reservoir engineering, and petrophysical characterization.',
  summary:
    'Petrophysicist, data scientist, and PhD candidate in Electrical Engineering at PUC-Rio. Applying machine learning, Bayesian methods, and SCAL to reservoir modeling.',
  researchNote:
    'Special Core Analysis (SCAL), microtomographic image workflows, Bayesian history matching, and machine learning tools for petrophysical characterization.',
  interests: ['Petrophysics & SCAL', 'Data Science', 'Machine Learning', 'Reservoir Engineering'],
  education: [
    { course: 'PhD in Electrical Engineering', institution: 'PUC-Rio · Rio de Janeiro, RJ', period: '2025–Present' },
    { course: 'MSc in Computer Science', institution: 'UFRJ · Rio de Janeiro, RJ', period: '2018–2020' },
    { course: 'BSc in Electronics Engineering', institution: 'Instituto Tecnológico de Aeronáutica (ITA)', period: '2003–2008' },
  ],
  social: [
    { label: 'GitHub', icon: 'github', url: 'https://github.com/mralbu' },
    { label: 'LinkedIn', icon: 'linkedin', url: 'https://www.linkedin.com/in/mralbu/' },
    { label: 'CV', icon: 'cv', url: 'https://mralbu.github.io/cv/' },
  ],
} as const;
