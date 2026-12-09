// All content in one place — edit here, as in the original src/Details.js.
// Facts below are taken verbatim from the original repo (Dec 2026).
// Image imports follow the original Details.js mapping exactly.

import profile from './assets/profile.jpg'
import projectImage1 from './assets/project1.png'
import projectImage2 from './assets/project2.png'
import projectImage3 from './assets/project3.png'
import projectImage4 from './assets/project4.png'
import projectImage5 from './assets/project5.webp'
import projectImage6 from './assets/project6.webp'
import projectImage7 from './assets/project7.webp'
import projectImage8 from './assets/project8.webp'
import projectImage9 from './assets/project9.webp'
import projectImage10 from './assets/project10.webp'

import htmlIcon from './assets/html.png'
import cssIcon from './assets/css.png'
import phpIcon from './assets/php.png'
import pythonIcon from './assets/python.png'
import bootstrapIcon from './assets/bootstrap.png'
import jsIcon from './assets/js.png'
import reactIcon from './assets/react.png'
import vscodeIcon from './assets/vscode.png'
import githubIcon from './assets/github.png'
import gitIcon from './assets/git.png'
import npmIcon from './assets/npm.png'
import postmanIcon from './assets/postman.png'

export const personal = {
  name: 'Imran Shah',
  shortName: 'Imran Shah',
  role: 'Web Developer, Designer & Digital Marketing Specialist',
  tagline:
    'All-in-One Creative: Web Developer, Designer, Digital Marketing Specialist and Freelance Dynamo.',
  about:
    "From crafting stunning websites to mastering digital marketing, and perfecting photo and video edits, I'm your all-in-one creative freelancer.",
  location: 'Dubai, UAE',
  img: profile,
  currentRole: 'E-Commerce Manager',
  currentCompany: 'Hamta Electronics Trading LLC',
  email: 'imirwp@gmail.com',
  phone: '+971 52 3132998',
  socials: {
    linkedin: 'https://www.linkedin.com/in/syed-imran-hussain-zia/',
    github: 'https://www.github.com/whatimran',
    twitter: 'https://twitter.com/whoimran',
    instagram: 'https://www.instagram.com/imran.zip',
  },
}

export const services = [
  {
    title: 'Web Development',
    desc: 'Modern, fast websites in React and WordPress — built to look clean and work on every device.',
    tags: ['React', 'WordPress', 'PHP', 'JavaScript'],
  },
  {
    title: 'E-commerce & WooCommerce',
    desc: 'Online stores and custom tools for selling — from product configurators to full catalogue sites.',
    tags: ['WooCommerce', 'PHP', 'WordPress Plugins'],
  },
  {
    title: 'Digital Marketing, SEO & Design',
    desc: 'SEO, social media and creative assets that help a website get found — and look good when it is.',
    tags: ['SEO', 'Social Media', 'Figma', 'Photoshop'],
  },
]

export const projects = [
  {
    title: 'DXB Gamers',
    image: projectImage1,
    description: 'DXB Gamers is a leading computer parts provider in UAE which deals in multiple categories.',
    tech: ['PHP', 'CSS', 'WordPress'],
    category: 'WordPress',
    link: 'https://dxbgamers.com',
    linkLabel: 'Visit live site',
  },
  {
    title: 'Next Level Car Rental',
    image: projectImage2,
    description: 'Next Level Car Rental is a UAE based trusted and reliable car rental solution.',
    tech: ['PHP', 'CSS', 'WordPress'],
    category: 'WordPress',
    link: 'https://nextlevelcar.ae',
    linkLabel: 'Visit live site',
  },
  {
    title: 'Altaysir Travel Agency',
    image: projectImage3,
    description: 'Al Taysir Travel and Tourism Agency is a Dubai based company with 16 years of customer satisfaction.',
    tech: ['PHP', 'CSS', 'WordPress'],
    category: 'WordPress',
    link: 'https://altaysir.net',
    linkLabel: 'Visit live site',
  },
  {
    title: 'DeeperLX',
    image: projectImage6,
    description: 'DeeperLX is a dynamic DJ based in the UAE, captivating audiences with electrifying beats and unforgettable performances.',
    tech: ['PHP', 'CSS', 'WordPress'],
    category: 'WordPress',
    link: 'https://deeperlx.com',
    linkLabel: 'Visit live site',
  },
  {
    title: 'Ibiza',
    image: projectImage7,
    description: 'Ibiza is a vibrant website dedicated to celebrating the electrifying world of Ibiza music.',
    tech: ['PHP', 'CSS', 'WordPress'],
    category: 'WordPress',
    // No live link: https://ibiza.com was checked 9 Dec 2026 and is a domain-for-sale page, not this project.
    // Do not restore a link here without the correct project URL from Imran.
    link: '',
    linkLabel: '',
  },
  {
    title: 'Hamta Electronics',
    image: projectImage8,
    description: 'Hamta Electronics is a leading technology provider in the UAE, offering a wide range of laptops, computer accessories, and IT equipment.',
    tech: ['PHP', 'CSS', 'WordPress'],
    category: 'WordPress',
    link: 'https://hamta.ae',
    linkLabel: 'Visit live site',
  },
  {
    title: 'PC Builder Configurator WordPress Plugin',
    image: projectImage5,
    description: 'A PC Builder Configurator WordPress Plugin for WooCommerce.',
    tech: ['PHP', 'JavaScript', 'CSS'],
    category: 'React & Tools',
    link: 'https://github.com/whatimran/PC-Builder-Configurator-WordPress-Plugin',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'GoogleIndexer',
    image: projectImage4,
    description: 'Index URLs to Google Search Engine with Google API Indexer.',
    tech: ['Python'],
    category: 'React & Tools',
    link: 'https://github.com/whatimran/GoogleIndexer',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'Profile Picture Viewer',
    image: projectImage9,
    description: 'A simple Chrome extension that lets you view full-size Facebook profile pictures.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    category: 'React & Tools',
    link: 'https://github.com/whatimran/profile-picture-viewer',
    linkLabel: 'View on GitHub',
  },
  {
    title: 'Follow Request Canceller',
    image: projectImage10,
    description: 'A Chrome extension that bulk-cancels pending Instagram follow requests, one by one, from an exported list.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    category: 'React & Tools',
    link: 'https://github.com/whatimran/follow-request-canceller',
    linkLabel: 'View on GitHub',
  },
]

export const work = [
  {
    position: 'E-Commerce Manager',
    company: 'Hamta Electronics Trading LLC',
    location: 'Dubai, UAE',
    type: 'Full Time',
    duration: 'July 2024 - Present',
  },
  {
    position: 'Digital Marketing Specialist',
    company: 'Gamers Tycoon Technology LLC',
    location: 'Dubai, UAE',
    type: 'Full Time',
    duration: 'Sep 2023 - June 2024',
  },
  {
    position: 'Administrative Assistant',
    company: 'Rawalpindi Polytechnic Institute',
    location: 'Rawalpindi, Pakistan',
    type: 'Full Time',
    duration: 'Feb 2023 - Jul 2023',
  },
  {
    position: 'Data Entry Operator',
    company: 'ONELINK Service Provider',
    location: 'Islamabad, Pakistan',
    type: 'Full Time',
    duration: 'Oct 2020 - Nov 2022',
  },
]

export const education = [
  {
    position: 'Bachelor of Science in Information Technology',
    company: 'University of the Punjab',
    location: 'Lahore, Pakistan',
    type: 'Full Time',
    duration: '2019 - 2023',
  },
  {
    position: 'Diploma in Information Technology',
    company: 'National Training Bureau',
    location: 'Islamabad, Pakistan',
    type: 'Full Time',
    duration: '2018 - 2019',
  },
]

export const techGroups = [
  {
    heading: 'Languages & Frameworks',
    items: [
      { name: 'HTML', icon: htmlIcon },
      { name: 'CSS', icon: cssIcon },
      { name: 'JavaScript', icon: jsIcon },
      { name: 'React', icon: reactIcon },
      { name: 'PHP', icon: phpIcon },
      { name: 'Python', icon: pythonIcon },
      { name: 'Bootstrap', icon: bootstrapIcon },
    ],
  },
  {
    heading: 'Tools',
    items: [
      { name: 'Git', icon: gitIcon },
      { name: 'GitHub', icon: githubIcon },
      { name: 'VS Code', icon: vscodeIcon },
      { name: 'npm', icon: npmIcon },
      { name: 'Postman', icon: postmanIcon },
    ],
  },
]

export const wordCloud = [
  'Web Development',
  'E-Commerce',
  'WordPress',
  'UI Design',
  'SEO',
  'Digital Marketing',
  'Photo & Video Editing',
  'Front-End Development',
]

export const howIWork = [
  {
    step: '01',
    title: 'Listen & research',
    desc: 'Understand what the business needs, who it serves, and what competitors are doing — before anything is designed.',
  },
  {
    step: '02',
    title: 'Wireframe & prototype',
    desc: 'Map the pages and the journey, then shape the layout in Figma so the structure is agreed before the build.',
  },
  {
    step: '03',
    title: 'Design & build',
    desc: 'Build the site in WordPress or React, with clean, responsive pages, product catalogues and the tools a store needs.',
  },
  {
    step: '04',
    title: 'Launch & grow',
    desc: 'Launch, then keep it found: SEO, social media and photo/video assets that bring people back.',
  },
]
