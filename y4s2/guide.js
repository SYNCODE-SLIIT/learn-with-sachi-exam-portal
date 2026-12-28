/* Semester guide data: marks split, how to prepare, and questions for seniors. Used on module pages and in the slides (#/present).
   split:  only confirmed weights. Leave it out when they are not confirmed.
   prep:   things to do before the semester starts.   ask: questions for seniors.   suits: one line for choosing electives. */
(function () {
  const G = {
    IT4010: {
      prep: ['Put every deliverable in one shared calendar with your group.', 'Agree who owns which component, and write it down.', 'Meet your supervisor on a fixed day, and note each decision in the logbook.', 'Start the research paper early. It carries marks of its own.'],
      ask: ['What took much longer than you expected?', 'What did the panel ask in the viva?', 'How did you handle a group member who fell behind?']
    },
    IT4020: {
      split: [['Final exam', 50], ['Assignments', 50]], from: 'From the 2017 outline. Check CourseWeb for this year.',
      prep: ['Revise Java interfaces, inner classes and collections. Lambdas build on them.', 'Rewrite five anonymous classes as lambda expressions.', 'Clean up one long method from an old project.', 'Build two small APIs and put a gateway in front of them.'],
      ask: ['What were the assignments, and how big were they?', 'Which topics came up in the final exam?', 'Did the topics change for your batch?']
    },
    IT4070: {
      prep: ['Update your CV and ask someone in the industry to read it.', 'Tidy your LinkedIn and GitHub profiles.', 'Practise explaining your research project in two minutes.'],
      ask: ['What do you actually do in this module?', 'How is it marked?', 'Did it help you find a job?']
    },
    IT4110: {
      suits: 'You like servers, networks and the command line.',
      prep: ['Install a Linux virtual machine and use it every week.', 'Practise users, groups and file permissions until they feel easy.', 'Revise IP addressing and subnetting.'],
      ask: ['Is it mostly lab work or theory?', 'Is there a mid exam, and what does it cover?', 'Which labs should we practise beforehand?']
    },
    IT4060: {
      suits: 'You are comfortable with maths and Python.',
      prep: ['Get comfortable with Python, NumPy and pandas.', 'Revise matrices, probability and basic derivatives.', 'Train one simple model on a small dataset, from start to finish.'],
      ask: ['How much maths is in the exam?', 'Is there a mid exam, and what does it cover?', 'What was the assignment or project?']
    },
    IT4100: {
      suits: 'You like careful, step-by-step work and finding what others miss.',
      split: [['Final exam', 60], ['Midterm', 20], ['Assignment', 20]], from: 'From the module introduction slide.',
      mid: 'The slides do not say which parts the midterm covers.',
      prep: ['Practise drawing control flow graphs from short code.', 'Learn the weight tables for cognitive size and WCC. The calculations depend on them.', 'Write unit tests for one small program you already have.'],
      ask: ['Which parts were in the midterm?', 'Which calculations came in the final exam?', 'What was the assignment?']
    },
    IE4040: {
      suits: 'You like policy, risk and clear writing.',
      prep: ['Learn the basic terms: threat, vulnerability, risk, control.', 'Read a short overview of ISO/IEC 27001.', 'Practise writing a finding: what is wrong, why, and what to do.'],
      ask: ['Is it mostly case studies or theory?', 'Is there a mid exam, and what does it cover?', 'How long should exam answers be?']
    },
    IT4130: {
      suits: 'You like maths you can see, and working examples by hand.',
      split: [['Final exam', 50], ['Continuous assessment', 30], ['Mid-term', 20]], from: 'From Lecture 1. Continuous assessment is practical and tutorial work.',
      mid: 'The slides do not say which lectures the mid-term covers.',
      prep: ['Revise matrices, logarithms and basic set operations.', 'Work through one histogram equalization by hand.', 'Open an image in Python with OpenCV and try a blur and an edge filter.'],
      ask: ['Which lectures were in the mid-term?', 'What did the practical test look like?', 'Which calculations came in the final exam?']
    }
  };
  window.MODULES.forEach((m) => { m.guide = G[m.code]; });
  window.READY = ['Read the outline of every module on CourseWeb.', 'Choose your electives, and have a second choice ready.', 'Put the research project deadlines in your calendar first.', 'Find out which modules have a mid exam, and when.', 'Collect past papers before the semester gets busy.'];
})();
