// ✏️ EDIT HERE: internships / work. `points` are optional bullet lines (add what you actually did).
export type Experience = { role: string; org: string; period: string; points?: string[] };

export const experience: Experience[] = [
  { role: 'Frontend Web Development Intern', org: 'Sattva Infotech', period: 'May 2024 – Jun 2024', points: [] },
  { role: 'Data Science Intern', org: 'SkillDzire', period: 'Dec 2024 – Apr 2025', points: [] },
  {
    role: 'Full Stack Software Testing & Automation Intern',
    org: 'EduSkills Academy',
    period: '8 Weeks | Dec 2026',
    points: [
      'Gained hands-on knowledge of Manual Testing, API Testing, and Test Case Design.',
      'Learned Selenium, Java, TestNG, and automation testing frameworks.',
      'Explored Git, Jenkins, JMeter, and Agile Testing practices.'
    ],
  }
];
