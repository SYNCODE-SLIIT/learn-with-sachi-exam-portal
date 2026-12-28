/* Year 4 Semester 2 (IT) - the module list. Notes and practice for IT4020, IT4100 and IT4130 are in content/ (one file per module, loaded in index.html).

   ADDING YOUR CONTENT
   -------------------
   files:    put the file in  files/IT4060/  and add a line:
             { type: 'slides', title: 'Lecture 1 - Introduction', file: 'files/IT4060/L1.pdf' }
             type is one of: outline, slides, paper, sheet

   lectures: when a module has real lectures, fill this in. It replaces the indicative topics.
             { n: 1, title: 'Introduction', topics: [
               { id: 'ml-l1-a', t: 'What is ML', notes: ['point', 'point'],
                 table: { h: ['A','B'], r: [['1','2']] }, tip: 'exam tip' } ] }

   exam:     { date: 'date', time: 'time', format: 'what is on the paper' }

   Keep topic ids unique and never change them: students' ticks are saved against them. */
window.MODULES = [
  {
    code: 'IT4010', name: 'Research Project', kind: 'core', cw: 9026, intake: '2026 July', credits: '16 credits',
    about: 'The year-long group research project. It is marked through presentations, reports and a viva, so plan around deliverables instead of a written paper.',
    source: 'From the IT4010 module outline (2019 version). Check CourseWeb for your batch’s dates and any changed weights.',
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
    lectures: [], files: [],
    indicative: [
      { id: 'csna-1', t: 'Users, groups and permissions', notes: ['Linux permissions are read (4), write (2) and execute (1), set for owner, group and others. 754 means rwx, r-x, r--.', 'Least privilege: give an account only the access its job needs, and use sudo instead of sharing the root login.'] },
      { id: 'csna-2', t: 'Processes, services and booting', notes: ['Boot order: firmware, boot loader, kernel, then the init system (systemd on most Linux servers).', 'systemctl start runs a service now. systemctl enable makes it start at every boot.'] },
      { id: 'csna-3', t: 'Storage and RAID', notes: ['RAID 0 stripes with no protection. RAID 1 mirrors. RAID 5 survives one disk failure, RAID 6 survives two.', 'RAID keeps a server running after a disk fails. It is not a backup.'] },
      { id: 'csna-4', t: 'DNS and DHCP', notes: ['DNS records: A (IPv4), AAAA (IPv6), CNAME (alias), MX (mail), PTR (reverse lookup).', 'A DHCP lease follows DORA: Discover, Offer, Request, Acknowledge.'] },
      { id: 'csna-5', t: 'Directory services', notes: ['A directory gives one place to manage identities. Active Directory uses LDAP for queries and Kerberos for authentication.', 'Group Policy applies settings to many users or computers at once.'] },
      { id: 'csna-6', t: 'Monitoring and logging', notes: ['Watch CPU, memory, disk and network against a normal baseline.', 'SNMP collects device metrics. Syslog collects event messages centrally.'] },
      { id: 'csna-7', t: 'Backup and recovery', notes: ['An incremental backup copies changes since the last backup of any type. A differential copies changes since the last full backup.', 'RPO is how much data you can afford to lose. RTO is how long you can afford to be down.'] },
      { id: 'csna-8', t: 'Hardening and firewalls', notes: ['Patch, remove unused services, close unused ports, and use SSH keys instead of passwords.', 'A stateful firewall tracks connections. A stateless one judges each packet alone.'] }
    ]
  },
  {
    code: 'IT4060', name: 'Machine Learning', kind: 'elective', cw: 7931, intake: '2026 January',
    about: 'Models that learn from data: how they are trained, compared and evaluated.',
    lectures: [], files: [],
    indicative: [
      { id: 'ml-1', t: 'Types of learning', notes: ['Supervised learning uses labelled data (classification, regression). Unsupervised finds structure in unlabelled data (clustering, dimensionality reduction).', 'Reinforcement learning learns from rewards by interacting with an environment.'] },
      { id: 'ml-2', t: 'Linear and logistic regression', notes: ['Linear regression predicts a number, usually by minimising squared error.', 'Logistic regression passes a linear score through a sigmoid to give a class probability.'] },
      { id: 'ml-3', t: 'Gradient descent', notes: ['Update rule: new weight = old weight − learning rate × gradient.', 'Too high a learning rate can diverge. Too low a rate trains slowly.'] },
      { id: 'ml-4', t: 'Overfitting and regularisation', notes: ['Overfitting: low training error with high validation error. Underfitting: both are high.', 'L1 can push weights to exactly zero, which selects features. L2 shrinks weights smoothly.'] },
      { id: 'ml-5', t: 'Evaluation', table: { h: ['Metric', 'Formula', 'Use it when'], r: [['Precision', 'TP / (TP + FP)', 'False alarms are costly'], ['Recall', 'TP / (TP + FN)', 'Misses are costly'], ['F1', '2PR / (P + R)', 'You need a balance of both']] }, notes: ['Accuracy misleads on imbalanced classes. K-fold cross-validation gives a steadier estimate than one split.'] },
      { id: 'ml-6', t: 'Trees and ensembles', notes: ['Decision trees split on impurity measures such as entropy or Gini.', 'Bagging (random forest) mainly reduces variance. Boosting builds models in sequence to correct earlier errors.'] },
      { id: 'ml-7', t: 'SVM and k-nearest neighbours', notes: ['An SVM finds the boundary with the widest margin. Kernels handle non-linear boundaries.', 'KNN stores the training data and votes among the k closest points, so feature scaling matters.'] },
      { id: 'ml-8', t: 'Clustering and PCA', notes: ['K-means repeats two steps: assign points to the nearest centroid, then move each centroid to its cluster mean.', 'PCA projects data onto the directions of greatest variance.'] },
      { id: 'ml-9', t: 'Neural networks', notes: ['Backpropagation uses the chain rule to get the gradient for every weight.', 'Without non-linear activations, stacked layers collapse into one linear model.'] }
    ]
  },
  {
    code: 'IT4100', name: 'Software Quality Assurance', kind: 'elective', cw: 3982, intake: '2024 February',
    about: 'Preventing and finding defects, from process and reviews to test design and automation.',
    lectures: [], files: [],
    indicative: [
      { id: 'sqa-1', t: 'QA, QC and testing', notes: ['QA is process-focused and prevents defects. QC is product-focused and finds them. Testing is one QC activity.', 'An error (human mistake) can introduce a defect in the code, which can cause a failure when it runs.'] },
      { id: 'sqa-2', t: 'Verification and validation', notes: ['Verification: are we building the product right? Validation: are we building the right product?'] },
      { id: 'sqa-3', t: 'Test levels', notes: ['Unit, integration, system, acceptance.', 'Regression testing checks that a change has not broken what already worked. Retesting confirms that a specific fix works.'] },
      { id: 'sqa-4', t: 'Black-box test design', notes: ['Equivalence partitioning picks one value per group that should behave the same.', 'Boundary value analysis for a valid range of 1 to 100 tests 0, 1, 100 and 101.', 'Decision tables suit rules with combinations of conditions.'] },
      { id: 'sqa-5', t: 'White-box coverage', notes: ['Full branch coverage guarantees full statement coverage, but not the other way round.', 'Cyclomatic complexity for a connected graph: V(G) = E − N + 2.'] },
      { id: 'sqa-6', t: 'Reviews and static analysis', notes: ['Static techniques find defects without running the code.', 'An inspection is the most formal review. A walkthrough is led by the author.'] },
      { id: 'sqa-7', t: 'Cost of quality', notes: ['Prevention and appraisal are the costs of conformance. Internal and external failure are the costs of non-conformance.', 'Defects usually cost more to fix the later they are found.'] },
      { id: 'sqa-8', t: 'Automation and defect tracking', notes: ['Automate stable, repeated tests such as regression. Keep exploratory and usability testing manual.', 'Severity is the impact on the system. Priority is how soon to fix it.'] }
    ]
  },
  {
    code: 'IE4040', name: 'Information Assurance and Auditing', kind: 'elective', cw: 7933, intake: '2026 January',
    about: 'Managing information risk, choosing controls, and auditing whether they work.',
    lectures: [], files: [],
    indicative: [
      { id: 'iaa-1', t: 'Assurance principles', notes: ['The CIA triad is confidentiality, integrity and availability. Information assurance adds authentication and non-repudiation.'] },
      { id: 'iaa-2', t: 'Risk assessment', notes: ['A threat exploits a vulnerability to harm an asset. Risk combines likelihood and impact.', 'SLE = asset value × exposure factor. ALE = SLE × ARO.'] },
      { id: 'iaa-3', t: 'Risk treatment', notes: ['Avoid, reduce (mitigate), transfer or accept.', 'Residual risk is what remains after controls are applied.'] },
      { id: 'iaa-4', t: 'Types of control', table: { h: ['Control', 'What it does', 'Example'], r: [['Preventive', 'Stops an incident', 'Access control'], ['Detective', 'Finds an incident', 'Log review'], ['Corrective', 'Repairs the damage', 'Restoring a backup']] }, notes: ['Controls can also be grouped as administrative, technical and physical.'] },
      { id: 'iaa-5', t: 'Standards and frameworks', notes: ['ISO/IEC 27001 sets requirements for an information security management system and can be certified. ISO/IEC 27002 gives guidance on the controls.', 'COBIT covers the governance and management of enterprise IT.'] },
      { id: 'iaa-6', t: 'The audit process', notes: ['Plan, do the fieldwork, report, follow up.', 'A finding is stronger when it covers criteria, condition, cause, effect and recommendation.'] },
      { id: 'iaa-7', t: 'Audit evidence and sampling', notes: ['Evidence should be sufficient, reliable and relevant. Evidence the auditor gets directly is usually stronger than verbal statements.', 'Compliance tests check that a control operates. Substantive tests check the data itself.'] },
      { id: 'iaa-8', t: 'Continuity and recovery', notes: ['A business impact analysis identifies critical processes and sets RTO and RPO.', 'The business continuity plan keeps the business running. The disaster recovery plan restores IT.'] }
    ]
  },
  {
    code: 'IT4130', name: 'Image Understanding & Processing', kind: 'elective', cw: 7934, intake: '2026 January',
    about: 'Improving images, extracting structure from them, and recognising what they show.',
    lectures: [], files: [],
    indicative: [
      { id: 'iup-1', t: 'Digital image basics', notes: ['Sampling sets the spatial resolution. Quantisation sets the number of intensity levels.', 'An uncompressed image needs width × height × bits per pixel. An 8-bit channel has 256 levels.'] },
      { id: 'iup-2', t: 'Point operations and histograms', notes: ['Negative of an 8-bit image: s = 255 − r. Gamma correction: s = c·r^γ.', 'Histogram equalisation maps intensities through the cumulative distribution to spread out contrast.'] },
      { id: 'iup-3', t: 'Spatial filtering', notes: ['Mean and Gaussian filters smooth an image. A Gaussian weights nearby pixels more.', 'A median filter suits salt-and-pepper noise because it ignores extreme values and keeps edges better.'] },
      { id: 'iup-4', t: 'Frequency domain', notes: ['Low frequencies hold smooth areas. High frequencies hold edges, fine detail and noise.', 'Convolution in the spatial domain equals multiplication in the frequency domain.'] },
      { id: 'iup-5', t: 'Edge detection', notes: ['Sobel uses the first derivative. The Laplacian uses the second and is more sensitive to noise.', 'Canny steps: smooth, find gradients, non-maximum suppression, double threshold, edge tracking by hysteresis.'] },
      { id: 'iup-6', t: 'Morphology', notes: ['Erosion shrinks foreground objects. Dilation grows them.', 'Opening (erode, then dilate) removes small specks. Closing (dilate, then erode) fills small holes.'] },
      { id: 'iup-7', t: 'Segmentation', notes: ['Otsu’s method picks the threshold that maximises between-class variance.', 'Region growing starts from seeds. Watershed treats the image as terrain and can over-segment.'] },
      { id: 'iup-8', t: 'Features and recognition', notes: ['SIFT features are robust to scale and rotation. HOG describes local edge directions.', 'A CNN learns its filters from data. Pooling reduces spatial size and adds some tolerance to small shifts.'] }
    ]
  }
];
