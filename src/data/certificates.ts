// ✏️ EDIT HERE: add a certificate = one object + image in public/certificates/ (use .webp, ~1200px wide).
export type Certificate = {
  title: string;
  organization: string;
  date: string;
  image: string;
  type: 'Certification' | 'Internship';
};

export const certificates: Certificate[] = [
  { title: 'Full Stack Software Testing & Automation Engineering', organization: 'EduSkills Academy', date: 'December 02, 2026', image: 'certificates/eduskills-testing-automation.webp', type: 'Internship' },
  { title: 'Claude 101', organization: 'Anthropic', date: 'October 08, 2026', image: 'certificates/claude-101.webp', type: 'Certification' },
  { title: 'GenAI Powered Data Analytics Job Simulation', organization: 'Tata / Forge', date: 'July 11, 2026', image: 'certificates/tata-genai-data-analytics.webp', type: 'Certification' },
  { title: 'Full Stack Web Development', organization: 'TAP Academy', date: 'June 28, 2025', image: 'certificates/tap-full-stack.webp', type: 'Certification' },
  { title: 'Data Science Internship', organization: 'SkillDzire', date: 'December 16, 2024 – April 12, 2025', image: 'certificates/skilldzire-data-science.webp', type: 'Internship' },
  { title: 'Frontend Web Development Internship', organization: 'Sattva Infotech', date: 'May 01 – June 30, 2024', image: 'certificates/sattva-frontend.webp', type: 'Internship' },
  { title: 'Introduction to Data Science', organization: 'IBM / edX', date: 'April 12, 2024', image: 'certificates/ibm-data-science.webp', type: 'Certification' },
];
