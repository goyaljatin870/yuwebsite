/** Faculty mentors (2) + Executive Board students (14). Photos: /team/faces/01.jpg … 14.jpg (executive order; built from public/team/executive-cutout-3443.png via scripts/extract-team-portraits.js). */
export const facultyMembers = [
  {
    id: 'fac-1',
    name: 'Dr. Mukesh Dalal',
    initials: 'MD',
    photo: '/team/faculty/mukesh-dalal.jpg',
    role: 'Faculty Coordinator',
    department: 'Department of Electrical & Instrumentation Engineering',
    dept: 'EI',
    year: null,
    faculty: true,
    bio: 'Guides strategic direction, institute liaison, and ethical oversight for all Youth United programmes.',
    leadership: true,
    socials: { linkedin: 'https://www.linkedin.com/in/dr-mukesh-dalal-ba310926b/' },
  },
  {
    id: 'fac-2',
    name: 'Dr. Rajesh Dhayal',
    initials: 'RD',
    photo: '/team/faculty/rajesh-dhayal.jpg',
    photoPosition: '50% 28%',
    role: 'Faculty Coordinator',
    department: 'Department of Mathematics',
    dept: 'Math',
    year: null,
    faculty: true,
    bio: 'Supports community partnerships, volunteer training, and impact documentation across verticals.',
    leadership: true,
    socials: { linkedin: 'https://www.linkedin.com/in/rajesh-dhayal-87aaa8248/' },
  },
];

const members = [
  /* Row 1 — General Secretaries (2 cards) */
  {
    id: 1,
    row: 1,
    name: 'Jatin Goyal',
    initials: 'JG',
    role: 'General Secretary',
    department: 'Computer Science',
    dept: 'CSE',
    roleFilter: 'general-secretary',
    year: '3rd Year',
    bio: 'Leads strategic planning, administration liaison, and society operations across all verticals.',
    leadership: true,
    socials: {
      instagram: 'https://www.instagram.com/_goyal_jatin_/',
    },
  },
  {
    id: 2,
    row: 1,
    name: 'Bhoomi Garg',
    initials: 'BG',
    role: 'General Secretary',
    department: 'Computer Science',
    dept: 'CSE',
    roleFilter: 'general-secretary',
    year: '3rd Year',
    bio: 'Directs executive cadence, volunteer mobilization, and cross-team coordination.',
    leadership: true,
    socials: {
      instagram: 'https://www.instagram.com/bhoomiii_garg/',
    },
  },

  /* Row 2 — Joint Secretaries & Finance Secretary (3 cards) */
  {
    id: 3,
    row: 2,
    name: 'Parth Setia',
    initials: 'PS',
    role: 'Joint Secretary',
    department: 'Electronics & Computer',
    dept: 'ENC',
    roleFilter: 'joint-secretary',
    year: '3rd Year',
    bio: 'Oversees operational workflows, internal documentation, and scheduling.',
    leadership: true,
    socials: {
      instagram: 'https://www.instagram.com/p.sxtia/',
    },
  },
  {
    id: 4,
    row: 2,
    name: 'Ruhani Singla',
    initials: 'RS',
    role: 'Finance Secretary',
    department: 'Biotechnology',
    dept: 'Bio',
    roleFilter: 'finance-secretary',
    year: '3rd Year',
    bio: 'Manages budgeting, resource allocation, event finances, and chapter accounts.',
    leadership: true,
    socials: {
      instagram: 'https://www.instagram.com/1ruhanigupta/',
    },
  },
  {
    id: 5,
    row: 2,
    name: 'Shaffy Singla',
    initials: 'SS',
    role: 'Joint Secretary',
    department: 'Computer Engineering',
    dept: 'COE',
    roleFilter: 'joint-secretary',
    year: '3rd Year',
    bio: 'Coordinates chapter documentation, volunteer drives, and domain liaison.',
    leadership: true,
    socials: {
      instagram: 'https://www.instagram.com/_shaffy.21/',
    },
  },

  /* Row 3 — Domain Heads (6 columns) */
  {
    id: 6,
    row: 3,
    name: 'Ananya Sharma',
    initials: 'AS',
    role: 'Marketing Head',
    department: 'Computer Science',
    dept: 'CSE',
    roleFilter: 'heads',
    year: '3rd Year',
    bio: 'Heads digital marketing campaigns, outreach initiatives, and chapter promotions.',
    leadership: false,
  },
  {
    id: 7,
    row: 3,
    name: 'Arham Jain',
    initials: 'AJ',
    role: 'Event Management Head',
    department: 'Mechanical Engineering',
    dept: 'ME',
    roleFilter: 'heads',
    year: '3rd Year',
    bio: 'Supervises on-ground event execution, logistics, staging, and venue setups.',
    leadership: false,
    socials: {
      instagram: 'https://www.instagram.com/a._.jain613/',
    },
  },
  {
    id: 8,
    row: 3,
    name: 'Suyash Sahota',
    initials: 'SS',
    role: 'Tech Head',
    department: 'Computer Science',
    dept: 'CSE',
    roleFilter: 'heads',
    year: '3rd Year',
    bio: 'Directs technology strategy, web infrastructure, and digital solutions.',
    leadership: false,
    socials: {
      instagram: 'https://www.instagram.com/suyash_sahota11/?hl=en',
      linkedin: 'https://www.linkedin.com/in/suyash-sahota-90936a380/',
    },
  },
  {
    id: 9,
    row: 3,
    name: 'Gunn Goyal',
    initials: 'GG',
    role: 'Design Head',
    department: 'Computer Engineering',
    dept: 'COE',
    roleFilter: 'heads',
    year: '3rd Year',
    bio: 'Leads visual design, branding materials, event banners, and creative direction.',
    leadership: false,
    socials: {
      instagram: 'https://www.instagram.com/gunn_goyal7/',
    },
  },
  {
    id: 10,
    row: 3,
    name: 'Abhayaditya Sogi',
    initials: 'AS',
    role: 'Content Head',
    department: 'Computer Science',
    dept: 'CSE',
    roleFilter: 'heads',
    year: '3rd Year',
    bio: 'Manages editorial direction, event scripts, communication copy, and publications.',
    leadership: false,
    socials: {
      instagram: 'https://www.instagram.com/_abhayaaditya/',
    },
  },
  {
    id: 11,
    row: 3,
    name: 'Ishwin',
    initials: 'IS',
    role: 'Media Head',
    department: 'Electronics & Comm.',
    dept: 'ECE',
    roleFilter: 'heads',
    year: '3rd Year',
    bio: 'Directs photography, videography, aftermovies, and visual storytelling.',
    leadership: false,
    socials: {
      instagram: 'https://www.instagram.com/ishwin_90/',
    },
  },
];

export const techMembers = [
  {
    id: 'tech-1',
    name: 'Suyash Sahota',
    initials: 'SS',
    role: 'Website Developer',
    department: 'Tech Team',
    dept: 'Tech',
    year: '2nd Year',
    bio: 'Architected and engineered the Youth United digital platform, shaping the organization’s modern online presence.',
    leadership: true,
    socials: {
      instagram: 'https://www.instagram.com/suyash_sahota11/?hl=en',
      linkedin: 'https://www.linkedin.com/in/suyash-sahota-90936a380/',
    },
  },
];

const CORE_LIST = [
  { name: 'Aarav Singla', instagram: 'itz_aarav_singla' },
  { name: 'Aarushi Goyal', instagram: 'aarushiiii025' },
  { name: 'Abhinav Singla', instagram: 'abhixsinglaa' },
  { name: 'Anshi', instagram: 'itsanshigarg' },
  { name: 'Anushka Tripathi', instagram: '_.anushka.irl_' },
  { name: 'Armaan Aggarwal', instagram: 'armaan.aggarwal21' },
  { name: 'Avnish Garg', instagram: 'avnish_garg120' },
  { name: 'Bhavneet Kaur', instagram: 'bhavneet_13' },
  { name: 'Bhavya Garg', instagram: 'bhavyagarg74' },
  { name: 'Dhruv Goyal', instagram: null },
  { name: 'Hammad Tanweer', instagram: 'hmdred7' },
  { name: 'Hitakshi Sarwal', instagram: 'hitakshisarwal' },
  { name: 'Khushi Mittal', instagram: 'khushiiii_.05' },
  { name: 'Khushpreet', instagram: '404_khush_' },
  { name: 'Manthan Batra', instagram: 'manthanbatra19' },
  { name: 'Parth Jindal', instagram: 'parthh__31' },
  { name: 'Purva Goyal', instagram: 'purva.goyal20' },
  { name: 'Sanyam Sharma', instagram: 'issokie_sanyam' },
  { name: 'Tanmay Khurana', instagram: 'tanmayboi' },
  { name: 'Tarni Gupta', instagram: 'tarni_g.19' },
  { name: 'Uday Shekhawat', instagram: '_udayshekhawat' },
  { name: 'Vansh Veer Mittal', instagram: '_vanshveermittal_' },
  { name: 'Yashansh Gupta', instagram: 'gyashansh03' },
  { name: 'Yashnavi Saxena', instagram: 'yashnavi09x' },
].sort((a, b) => a.name.localeCompare(b.name));

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const coreMembers = CORE_LIST.map(({ name, instagram }, index) => ({
  id: `core-${index + 1}`,
  name,
  initials: getInitials(name),
  role: 'Core Member',
  year: '2nd Year',
  leadership: false,
  ...(instagram
    ? { socials: { instagram: `https://www.instagram.com/${instagram}/` } }
    : {}),
}));

export default members;
