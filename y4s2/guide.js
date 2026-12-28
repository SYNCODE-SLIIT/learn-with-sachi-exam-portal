/* Semester guide data: marks split, how to prepare, and questions for seniors. Used on module pages and in the slides (#/present).
   split:  only confirmed weights. Leave it out when they are not confirmed.
   exams:  [label, what is known], shown under the marks. Say which batch it comes from in `from`.
   prep:   things to do before the semester starts.   ask: questions for seniors.   suits: one line for choosing electives.
   askKeys / prepKeys: answers and ticks are saved under these numbers, not the position. A new or reworded question needs a new number.
   askedBefore: old questions by number, so answers already typed keep the right question. */
(function () {
  const G = {
    IT4010: {
      exams: [['Progress presentation 1', 'About 40 minutes: presentation 10, demo 10, viva 15, marking 5.'], ['Checklists', 'A Git repository README by presentation 1, and an MS Planner report by presentation 2.']],
      prep: ['Put every deliverable in one shared calendar with your group.', 'Agree who owns which component, and write it down.', 'Meet your supervisor on a fixed day, and note each decision in the logbook.', 'Start the research paper early. It carries marks of its own.'],
      ask: ['What took much longer than you expected?', 'What did the panel ask in the viva?', 'How did you handle a group member who fell behind?']
    },
    IT4020: {
      split: [['Final exam', 50], ['Assignment 2', 25], ['Assignment 1', 20], ['Lab submissions', 5]], from: 'From the 2026 Semester 1 lecture content list.',
      exams: [['Assignment 1', 'Based on AI tools.'], ['Assignment 2', 'Based on microservices.'], ['Labs', 'Lab sessions are submitted and marked.']],
      prepKeys: [4, 3, 5, 6],
      prep: ['Try two or three GenAI tools and practise writing clear prompts.', 'Build two small APIs and put a gateway in front of them.', 'Deploy one small app or function to a free cloud account.', 'Learn the difference between AR and VR.'],
      ask: ['What were the assignments, and how big were they?', 'Which topics came up in the final exam?', 'Did the topics change for your batch?']
    },
    IT4070: {
      prep: ['Update your CV and ask someone in the industry to read it.', 'Tidy your LinkedIn and GitHub profiles.', 'Practise explaining your research project in two minutes.'],
      ask: ['What do you actually do in this module?', 'How is it marked?', 'Did it help you find a job?']
    },
    IT4110: {
      suits: 'You like network design, servers and security.',
      split: [['Final exam', 50], ['Continuous assessment', 50]], from: 'Marks from the 2024 slides. Final exam details from the 2022 paper.',
      exams: [['Mid', 'None mentioned in the 2024 slides. Ask what the 50% continuous assessment is.'], ['Final', '2 hours, 4 equal questions. In 2022: ciphers, campus design, IPv6, cloud, EIGRP commands, mail and DHCP.']],
      prep: ['Revise switching, routing, VLANs and subnetting.', 'Practise drawing a three-layer campus network.', 'Work through one Vigenère cipher by hand.', 'Install a Linux virtual machine and try Cockpit.'],
      askKeys: [3, 1, 4], askedBefore: { 0: 'Is it mostly lab work or theory?', 2: 'Which labs should we practise beforehand?' }, prepKeys: [3, 4, 5, 6],
      ask: ['What made up the 50% continuous assessment?', 'Was there a mid exam, and what did it cover?', 'What kind of questions came in the final exam?']
    },
    IT4060: {
      suits: 'You are comfortable with maths and Python.',
      split: [['Final exam', 60], ['Project', 20], ['Mid exam and assignments', 15], ['Take-home labs', 5]], from: 'From the outline on the 2026 January CourseWeb page.',
      exams: [['Mid', 'Shares its 15% with the assignments. A sample quiz opens after Lecture 7, but the page does not say what the mid covers.'], ['Final', 'The sample questions are structured, 20 marks each: LP, regression, log loss, trees and SVMs.']],
      prep: ['Get comfortable with Python, NumPy and pandas.', 'Revise matrices, probability, logarithms and basic derivatives.', 'Train one simple model on a small dataset, from start to finish.'],
      askKeys: [0, 3, 4], askedBefore: { 1: 'Is there a mid exam, and what does it cover?', 2: 'What was the assignment or project?' },
      ask: ['How much maths is in the exam?', 'Which lectures were in the mid exam?', 'What did you build for the project?']
    },
    IT4100: {
      suits: 'You like careful, step-by-step work and finding what others miss.',
      split: [['Final exam', 60], ['Midterm', 20], ['Assignment', 20]], from: 'From the 2024 February CourseWeb page.',
      exams: [['Mid', 'Parts 1 to 7 on this site. 30 multiple choice questions in 1 hour, on a computer.'], ['Final', 'Everything. Written, 2 hours, calculators allowed.'], ['Assignment', 'A report, then a presentation and viva of 9 to 12 minutes. Plagiarism must stay under 21%.']],
      prep: ['Practise drawing control flow graphs from short code.', 'Learn the weight tables for cognitive size and WCC. The calculations depend on them.', 'Write unit tests for one small program you already have.'],
      askKeys: [3, 1, 2], askedBefore: { 0: 'Which parts were in the midterm?' },
      ask: ['How hard was the midterm?', 'Which calculations came in the final exam?', 'What was the assignment?']
    },
    IE4040: {
      suits: 'You like security, law and clear writing.',
      split: [['Final exam', 50], ['Group assignment', 30], ['Labs', 20]], from: 'Marks from the 2026 January module introduction. Final exam details from the May 2025 paper.',
      exams: [['Mid', 'None in the 2026 marks list.'], ['Final', '2 hours, 4 questions, no calculator. In 2025: a case on the three Acts, IoT and privacy, Kill Chain and ATT&CK, and risk.'], ['Labs', 'Worksheets 5, 6, 9 and 10 are handed in.']],
      prep: ['Learn the basic terms: threat, vulnerability, risk, control.', 'Read a summary of the three Sri Lankan cyber laws.', 'Use basic Linux commands until they feel easy.', 'Practise writing a finding: what is wrong, why, and what to do.'],
      askKeys: [3, 2, 4], askedBefore: { 0: 'Is it mostly case studies or theory?', 1: 'Is there a mid exam, and what does it cover?' }, prepKeys: [0, 3, 4, 2],
      ask: ['What was the group assignment?', 'How long should exam answers be?', 'How much detail of the Acts do we need to remember?']
    },
    IT4130: {
      suits: 'You like maths you can see, and working examples by hand.',
      split: [['Final exam', 50], ['Mid-term', 20], ['Practical test', 15], ['Tutorial test', 15]], from: 'From the 2026 January CourseWeb page.',
      exams: [['Mid', 'Lectures 1 to 4, labs 1 to 5, tutorials 1 to 5. 25 multiple choice. Wrong picks lose marks in multi-answer questions.'], ['Final', 'On a computer: 15 multiple choice, 4 structured, 8 essay. Calculator and one reference sheet allowed. Same rule for wrong picks.'], ['Tests', 'Tutorial test: Lectures 3, 4 and 7. Practical test: up to Lab 7, with one A4 sheet. Continuous assessment below 45 means repeating the tests.']],
      prep: ['Revise matrices, logarithms and basic set operations.', 'Work through one histogram equalization by hand.', 'Open an image in Python with OpenCV and try a blur and an edge filter.'],
      askKeys: [3, 1, 2], askedBefore: { 0: 'Which lectures were in the mid-term?' },
      ask: ['How hard was the mid-term?', 'What did the practical test look like?', 'Which calculations came in the final exam?']
    }
  };
  window.MODULES.forEach((m) => { m.guide = G[m.code]; });
  window.READY = ['Read the outline of every module on CourseWeb.', 'Choose your electives, and have a second choice ready.', 'Put the research project deadlines in your calendar first.', 'Find out which modules have a mid exam, and when.', 'Collect past papers before the semester gets busy.'];
})();
