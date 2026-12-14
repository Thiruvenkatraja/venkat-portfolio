// ---------------------------------------------------------------
// Edit this file to change the content of the whole portfolio.
// ---------------------------------------------------------------

export const profile = {
  name: 'Venkadesh Thirugnanam', // change if your display name is different
  handle: 'Venkadesh Thirugnanam', // GitHub username (repos load live from GitHub)
  roles: [
    'Full-stack developer',
    'React and Next.js engineer',
    'Adobe Experience Manager developer',
    'Node.js and Nest.js developer',
  ],
  intro:
    'I build fast, accessible web apps for large brands, from the React interface down to the APIs behind it.',
  location: 'Bengaluru, India',
  photo: `${import.meta.env.BASE_URL}assets/profile_img.webp`, // put your photo in public/images and set e.g. '/images/me.jpg'
  mobile: '9789528043',
  email: 'venkat.tv.raja@gmail.com', // add your email, e.g. 'you@example.com'
  linkedin: 'https://www.linkedin.com/in/venkadesht2508', // add your LinkedIn URL
  github: 'https://github.com/Thiruvenkatraja',
};

export const about = [
  "I'm a full-stack developer with four years of experience, most of it in React and Next.js on large commercial sites. At Verizon I worked on the Total Wireless and Straight Talk e-commerce platforms, at Ford on the Ford Next website, and today I build components for Bridgestone Americas on Adobe Experience Manager, with Java services behind them.",
  'Day to day I care about reusable components, tests that catch regressions, accessibility and pages that load quickly. I also enjoy the server side: Node.js, Express, Nest.js, PostgreSQL and MongoDB.',
];

export const facts = [
  { label: 'Based in', value: 'Bengaluru, India' },
  { label: 'Right now', value: 'Full-stack Developer at Bridgestone Americas' },
  { label: 'Main tools', value: 'React, Next.js, Node.js, SCSS, AEM' },
];

export const experience = [
  {
    id: 'bridgestone',
    role: 'Full-stack Developer',
    company: 'Bridgestone Americas',
    period: 'Sep 2025 to present',
    place: 'Bengaluru, hybrid',
    points: [
      'Build scalable, high-performance React.js apps with SCSS and modern JavaScript.',
      'Lead the design of reusable UI components that follow enterprise design systems.',
      'Build and customize Adobe Experience Manager (AEM) components that connect to Java backend services.',
      'Work with Java teams and architects on efficient APIs and data flow.',
      'Write unit and integration tests with Jest and React Testing Library, and use SonarQube and code reviews to keep quality high.',
      'Improve performance with lazy loading, code splitting and efficient rendering.',
      'Meet WCAG accessibility and SEO standards, mentor junior developers and take part in Agile ceremonies.',
    ],
    stack: ['React.js', 'SCSS', 'Node.js', 'AEM', 'Java services', 'Jest', 'React Testing Library', 'SonarQube'],
  },
  {
    id: 'verizon',
    role: 'Engineer 2, Software Developer',
    company: 'Verizon',
    period: 'Oct 2024 to Jun 2025',
    place: 'Chennai, hybrid',
    points: [
      'Built responsive React.js and Next.js apps for the Total Wireless and Straight Talk e-commerce platforms.',
      'Engineered modular UI components and integrated APIs to support consistent design systems and fast rendering.',
      'Developed custom AEM components and managed dynamic content for marketing-driven workflows.',
      'Wrote unit and integration tests with Jest and React Testing Library, and added SonarQube to CI pipelines.',
      'Met SEO and WCAG standards across browsers and devices, working with designers, backend engineers and QA.',
    ],
    stack: ['React.js', 'Next.js', 'AEM', 'Jest', 'React Testing Library', 'SonarQube', 'CI pipelines'],
  },
  {
    id: 'ford',
    role: 'Associate Full-stack Developer',
    company: 'Ford Motor Company',
    period: 'Jun 2023 to Oct 2024',
    place: 'Chennai, on-site',
    points: [
      'Played a key role in the front end of the Ford Next website using React and Next.js.',
      'Built back-end services with Node.js, Express.js and Nest.js, written in TypeScript.',
      'Designed and built data-visualization dashboards that gave stakeholders clear insights.',
      'Managed and optimized PostgreSQL and MongoDB databases.',
      'Containerized applications with Docker to speed up deployments.',
      'Implemented a Nest.js project communication service for the team and wrote tests with Jest and React Testing Library.',
    ],
    stack: ['React', 'Next.js', 'Node.js', 'Express.js', 'Nest.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Docker'],
  },
  {
    id: 'intellecto',
    role: 'Full-stack Developer',
    company: 'Intellecto Global Services',
    period: 'Nov 2022 to May 2023',
    place: 'Chennai, on-site',
    points: [
      'Delivered full-stack features with React, Redux, Node.js, MongoDB and MySQL.',
      'Developed APIs and server-side logic for secure, reliable performance.',
      'Partnered with UI/UX designers to build intuitive, user-centric interfaces.',
      'Built data-driven dashboards for stakeholders.',
    ],
    stack: ['React', 'Redux', 'Node.js', 'MongoDB', 'MySQL'],
  },
];

export const skills = [
  { group: 'Front end', items: ['React.js', 'Next.js', 'Redux', 'TypeScript', 'JavaScript', 'SCSS', 'HTML5', 'CSS3'] },
  { group: 'Back end', items: ['Node.js', 'Express.js', 'Nest.js', 'REST APIs', 'Java service integration'] },
  { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'MySQL'] },
  { group: 'Quality and delivery', items: ['Jest', 'React Testing Library', 'SonarQube', 'Docker', 'Git', 'CI pipelines'] },
  { group: 'Platforms and practice', items: ['Adobe Experience Manager', 'WCAG accessibility', 'SEO', 'Agile'] },
];
