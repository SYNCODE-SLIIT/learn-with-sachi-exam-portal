/* Year 4 Semester 2 (IT) - the module list. Notes and practice for every module except IT4010 and IT4070 are in content/ (one file per module, loaded in index.html).

   ADDING YOUR CONTENT
   -------------------
   files:    put the file in  files/IT4060/  and add a line:
             { type: 'slides', title: 'Lecture 1 - Introduction', file: 'files/IT4060/L1.pdf' }
             type is one of: outline, slides, paper, sheet

   lectures: when a module has real lectures, fill this in.
             { n: 1, title: 'Introduction', topics: [
               { id: 'ml-l1-a', t: 'What is ML', notes: ['point', 'point'],
                 table: { h: ['A','B'], r: [['1','2']] }, tip: 'exam tip' } ] }

   exam:     { date: 'date', time: 'time' }

   Keep topic ids unique and never change them: students' ticks are saved against them. */
window.MODULES = [
  {
    code: 'IT4010', name: 'Research Project', kind: 'core', cw: 9026, intake: '2026 July', credits: '16 credits',
    about: 'The year-long group research project. It is marked through presentations, reports and a viva, so plan around deliverables instead of a written paper.',
    source: 'From the 2019 outline, which is still the one on the July 2026 CourseWeb page. Check there for your batch’s dates.',
    marks: [
      { id: 'rp-prop', t: 'Proposal presentation and report', w: 12 },
      { id: 'rp-pp1', t: 'Progress presentation 1', w: 15 },
      { id: 'rp-pp2', t: 'Progress presentation 2', w: 18 },
      { id: 'rp-viva', t: 'Final presentation and viva', w: 20 },
      { id: 'rp-report', t: 'Final report', w: 19 },
      { id: 'rp-paper', t: 'Research paper (published)', w: 10 },
      { id: 'rp-web', t: 'Website', w: 2 },
      { id: 'rp-log', t: 'Research logbook, status documents 1 and 2', w: 4 }
    ],
    marksNote: 'You need an overall mark that qualifies for a C or above to pass.',
    lectures: [], files: []
  },
  {
    code: 'IT4020', name: 'Modern Topics in IT', kind: 'core', cw: 1596, intake: '2023 February', credits: '4 credits',
    about: 'Current topics in the IT industry.',
    lectures: [], files: []
  },
  {
    code: 'IT4070', name: 'Preparation for the Professional World', kind: 'core', cw: 1597, intake: '2023 February', credits: '2 credits, non-GPA (check CourseWeb)',
    about: 'The career-readiness module. The contents page will be filled in from the module outline.',
    lectures: [], files: []
  },
  {
    code: 'IT4110', name: 'Computer Systems and Network Administration', kind: 'elective', cw: 3980, intake: '2024 February',
    about: 'Running servers and networks: users, storage, services, monitoring and recovery.',
    lectures: [], files: []
  },
  {
    code: 'IT4060', name: 'Machine Learning', kind: 'elective', cw: 7931, intake: '2026 January',
    about: 'Models that learn from data: how they are trained, compared and evaluated.',
    lectures: [], files: []
  },
  {
    code: 'IT4100', name: 'Software Quality Assurance', kind: 'elective', cw: 3982, intake: '2024 February',
    about: 'Preventing and finding defects, from process and reviews to test design and automation.',
    lectures: [], files: []
  },
  {
    code: 'IE4040', name: 'Information Assurance and Auditing', kind: 'elective', cw: 7933, intake: '2026 January',
    about: 'Managing information risk, choosing controls, and auditing whether they work.',
    lectures: [], files: []
  },
  {
    code: 'IT4130', name: 'Image Understanding & Processing', kind: 'elective', cw: 7934, intake: '2026 January',
    about: 'Improving images, extracting structure from them, and recognising what they show.',
    lectures: [], files: []
  }
];
