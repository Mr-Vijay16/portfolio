// ✏️ EDIT HERE: add a project = one object. Put screenshots in public/projects/ and use 'projects/name.webp'.
export type Project = {
  title: string;
  description: string;
  image: string; // 'projects/x.webp' (from /public) or a full URL
  tags: string[]; // used for the filter buttons
  tech?: string[]; // shown as chips. TODO: fill in for each project
  liveLink?: string;
  githubLink?: string;
};

export const projects: Project[] = [
  {
    title: 'Hostel Management System',
    description:
      'A hostel management system that helps students and administrators manage room allocations, admissions, fee payments, and hostel records efficiently.',
    image: '/project_images/hostel-management.webp',
    tags: ['Full Stack'],
    tech: ['Python', 'Django'],
    liveLink: 'https://hostel-management-system-az7i.onrender.com/',
    githubLink: 'https://github.com/Mr-Vijay16/HMS',
  },
  {
    title: 'Tasty Recipes',
    description:
      'A recipe-sharing platform that allows users to view, submit, and comment on recipes. Features a user-friendly interface with responsive design.',
    image: '/project_images/Tasty-Recipes.webp',
    tags: ['Web App', 'Full Stack'],
    tech: ['Python', 'Django'],
    liveLink: 'https://tasty-recipes-2kkv.onrender.com/',
    githubLink: 'https://github.com/Mr-Vijay16/Tasty-Recipes',
  },
  {
    title: 'College Admission System',
    description:
      'A full-stack web application that streamlines college admission management by enabling administrators to manage student registrations, admissions, reports, backups, and academic records through a secure and responsive dashboard.',
    image: '/project_images/Admin-Login.webp',
    tags: ['Full Stack'],
    tech: ['Python', 'Django'],
    liveLink: 'https://mtiet.onrender.com/',
    githubLink: 'https://github.com/Mr-Vijay16/MTIET',
  },
  {
    title: 'Weather Application',
    description:
      'A modern weather application that provides real-time weather information for any location. Features current weather conditions, forecasts, and an intuitive user interface with responsive design.',
    image: '/project_images//Glassmorphism-Weather-Application.webp',
    tags: ['Web App', 'Frontend'],
    tech: ['React'],
    liveLink: 'https://weather-application-pink-delta.vercel.app/',
    // ⚠️ This repo is under a different GitHub account (user163737). Consider moving it to Mr-Vijay16.
    githubLink: 'https://github.com/Mr-Vijay16/Weather-Application/tree/main/Weather%20Application',
  },
];
