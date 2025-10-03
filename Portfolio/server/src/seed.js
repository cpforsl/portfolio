import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import { connectDB } from './db.js';
import { Profile } from './models/Profile.js';
import { User } from './models/User.js';

dotenv.config();

const data = {
  name: 'Clinton Forslund',
  preferredName: 'Clint',
  location: 'Pontypool, UK',
  phone: '07889 203149',
  email: 'cpforsl@gmail.com',
  github: 'https://github.com/cpforsl/',
  summary:
    'Motivated and detail-oriented professional transitioning into web development after completing the HyperionDev/University of Manchester Full Stack Bootcamp. Skilled in HTML, CSS, JavaScript, React, Node.js, and MongoDB, with a background in technical support, troubleshooting, and team leadership. Focused on building clean, scalable, user-friendly applications while continuously expanding technical expertise.',
  technicalSkills: {
    languagesFrameworks: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React', 'Node.js', 'Express'],
    databases: ['MongoDB'],
    tools: ['Git', 'GitHub', 'VS Code', 'Vite', 'REST APIs', 'Responsive Design'],
    other: ['Technical Support', 'Debugging', 'Cross-Browser Compatibility']
  },
  projects: [
    {
      title: 'Full-Stack Media Search Application',
      description: 'Full-stack app integrating iTunes API for media search with React frontend and Express backend.',
      tech: ['React', 'Express', 'JWT', 'iTunes API'],
      highlights: [
        'Search across multiple media types',
        'Favourites list with smooth state updates',
        'Secured endpoints with JWT',
        'Clean REST routes and documented setup'
      ],
      links: []
    },
    {
      title: 'Portfolio Website Deployment',
      description: 'Responsive React-based portfolio showcasing skills and projects with accessible, semantic UI. Deployed to GitHub Pages/Netlify.',
      tech: ['React', 'GitHub Pages', 'Netlify'],
      highlights: ['Semantic structure','Version control best practices'],
      links: []
    },
    {
      title: 'Event Planner Application',
      description: 'Event management app with authentication, CRUD features, and responsive UI.',
      tech: ['React', 'Context API'],
      highlights: ['Auth + CRUD features','Global state via Context API'],
      links: []
    },
    {
      title: "Chef's Favourite Meals Ordering System",
      description: 'JavaScript app using TheMealDB API. Available on GitHub.',
      tech: ['JavaScript', 'TheMealDB API'],
      highlights: [],
      links: []
    }
  ],
  education: [
    { title: 'Full Stack Web Development Bootcamp', org: 'HyperionDev / University of Manchester', year: '2025' },
    { title: 'CompTIA A+ IT Technician Certification', org: '', year: '2009' },
    { title: 'Cryptologic Technician (Communications) School', org: '', year: '1997' }
  ],
  experience: [
    { role: 'Foster Carer', company: 'Foster Wales', location: 'Wales, UK', period: '2025 – Present', bullets: ['Provide a stable, supportive environment for children in care.'] },
    { role: 'PC/CCTV IT Technician, Technical Author & Desktop Support', company: 'DGP Security Inc.', location: 'USA', period: '2009 – 2014', bullets: ['Researched, developed, and maintained documentation for surveillance, access control, and solar-powered security systems.','Spearheaded documentation overhaul, reducing configuration-related support tickets by ~30%.'] },
    { role: 'Cryptologic Technician', company: 'United States Navy', location: '', period: '1997 – 2009', bullets: ['Operated, monitored, and secured Navy global communications supporting real-time mission operations.','Troubleshot secure voice/data/satellite networks; authored operational documentation and shift guides.'] },
    { role: 'Barista & Coffee Master', company: 'Starbucks Coffee', location: 'UK', period: '2015 – 2019', bullets: ['Delivered customer service, trained staff, and supported promotional activities.'] }
  ],
  additionalInfo: ['Volunteer: Oxfam (2010 – 2017).','References available upon request.']
};

async function run() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/cforslund_portfolio';
  const conn = await connectDB(uri);

  await Profile.deleteMany({});
  await User.deleteMany({});

  await Profile.create(data);

  const username = process.env.ADMIN_USERNAME || 'admin';
  const password = process.env.ADMIN_PASSWORD || 'change-me';
  const passwordHash = await bcrypt.hash(password, 10);
  await User.create({ username, passwordHash });

  console.log('Seeded profile + admin user.');
  await conn.close();
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
