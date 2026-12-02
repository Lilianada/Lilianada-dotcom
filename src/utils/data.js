import { SiClickup, SiFirebase, SiGit, SiHtml5, SiJavascript, SiTailwindcss, SiTypescript } from 'react-icons/si';

// Contact details and links used across the site. Change them here once.
export const site = {
    name: 'Lilian Okeke',
    email: 'lilianokeke.ca@gmail.com',
    calLink: 'https://cal.com/lilian-okeke-s3usyz/30min',
    cvLink: '/Lilian-Okeke-CV.pdf',
    location: 'remote or Abuja/Lagos',
    studioLink: 'https://buildingbloques.com',
};

export const socials = [
    { label: 'Email', handle: site.email, href: `mailto:${site.email}` },
    { label: 'LinkedIn', handle: '@lilianada', href: 'https://linkedin.com/in/lilianada' },
    { label: 'GitHub', handle: '@lilianada', href: 'https://github.com/lilianada' },
    { label: 'X', handle: '@lilian_ada_', href: 'https://x.com/lilian_ada_' },
];

export const experiences = [
    {
        period: 'Jul 2025 – Oct 2026',
        company: 'PayInvert',
        role: 'Technical Product Manager',
        description: 'Owned the customer onboarding journey at a payments company, from first client conversation to working account. I turned client requests into clear specs, kept engineering and product working from the same plan, and saw projects through from scope to release.'
    },
    {
        period: 'Jul 2022 – Jan 2025',
        company: 'Supreme Marketing Limited',
        role: 'Lead Frontend Developer',
        description: 'Built and owned the frontend of an investment platform used by client firms across Europe. Their customers used it to browse and start investments in bonds, fixed-term deposits, IPOs and crypto. When the product is people\'s money, every screen has to be clear, fast and trustworthy, and that\'s what I built for.'
    },
    {
        period: 'Jan 2023 – Apr 2025',
        company: 'She Code Africa',
        role: 'Frontend Technical Lead (community, volunteer)',
        description: 'Led the frontend track and mentored 100+ women in tech. I hosted monthly webinars, ran technical programmes and built learning resources with the other leads.'
    },
    {
        period: 'Apr 2022 – Present',
        company: 'Building Bloques Creative Studio',
        role: 'Founder',
        description: 'My design and development studio. We plan, design and build websites and web apps for founders and small businesses in finance, health, fashion and fitness.'
    },
    {
        period: 'Mar 2022 – Nov 2022',
        company: 'Coloring Cultures',
        role: 'Product & Project Manager',
        description: 'Hired a team of 8 (developers, QA and a designer) in two weeks and led them through building a mobile and web app, on time and on budget. I also built the web dashboard and the marketing landing page myself.'
    },
];

// `image` is optional: drop a screenshot into public/image/ and set the path
// here (e.g. '/image/minispace.png'). Cards without one show text only.
export const projects = [
    {
        name: 'Minispace',
        label: 'Own product',
        description: 'A small, simple site builder for people who want their own corner of the internet: a journal, a digital garden, a school project archive, a fan page. I designed and built it end to end, with the focus on making publishing feel easy for non-technical people.',
        image: '',
        links: [{ label: 'Visit Minispace', href: 'https://mini.lilyslab.xyz/' }]
    },
    {
        name: 'NoteIt-Down',
        label: 'Own product · Next.js 15, TypeScript',
        description: 'A markdown note-taking app for writing, organising and linking notes. I built it to keep my own notes in one calm place, and used it to go deeper with Next.js 15 and TypeScript.',
        image: '',
        links: [{ label: 'Visit NoteIt-Down', href: 'https://notes.lilyslab.xyz/' }]
    },
    {
        name: 'Firmco',
        label: 'Fintech · React, Tailwind, Firebase',
        description: 'A portfolio management platform with two sides: a client app where investors track their holdings, and an admin dashboard where the team manages users and transactions. I built the frontend for both. Demo logins are on each site.',
        image: '',
        links: [
            { label: 'Admin demo', href: 'https://firmco-admin.vercel.app/' },
            { label: 'Client demo', href: 'https://firmco-client.vercel.app/' }
        ]
    },
    {
        name: 'BeBlended',
        label: 'Client work',
        description: 'A booking platform that connects Black clients in Canada with specialised hairstylists. I built key flows for three types of users: clients booking appointments, stylists managing their work, and admins running the platform.',
        image: '',
        links: [{ label: 'Visit BeBlended', href: 'https://www.beblended.ca/' }]
    },
    {
        name: 'Apex Media',
        label: 'Client work · Business website',
        description: 'A website for a branding studio, with services, a portfolio of client work and a quote request form. Built to make a strong first impression and make it easy for new clients to get in touch.',
        image: '',
        links: [{ label: 'Visit Apex Media', href: 'https://apexmedia.vercel.app/' }]
    },
];

// Each tool shows either an image from public/image/ or a brand icon from
// react-icons (with its brand colour). Ordered with frontend tools first.
export const stacks = [
    { name: 'React', tags: 'Frontend library', image: '/image/react.png' },
    { name: 'Next.js', tags: 'React framework', image: '/image/next.png' },
    { name: 'TypeScript', tags: 'Language', icon: SiTypescript, color: '#3178C6' },
    { name: 'JavaScript', tags: 'Language', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'Tailwind CSS', tags: 'Styling', icon: SiTailwindcss, color: '#06B6D4' },
    { name: 'HTML & CSS', tags: 'Markup & styling', icon: SiHtml5, color: '#E34F26' },
    { name: 'Node.js', tags: 'JavaScript runtime', image: '/image/node.png' },
    { name: 'Express', tags: 'Backend framework', image: '/image/express.png' },
    { name: 'Firebase', tags: 'Backend & database', icon: SiFirebase, color: '#FFCA28' },
    { name: 'Git', tags: 'Version control', icon: SiGit, color: '#F05032' },
    { name: 'Figma', tags: 'Design', image: '/image/figma.png' },
    { name: 'Notion', tags: 'Productivity', image: '/image/notion.png' },
    { name: 'Jira', tags: 'Project management', image: '/image/jira.png' },
    { name: 'ClickUp', tags: 'Project management', icon: SiClickup, color: '#7B68EE' },
];

export const navSections = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Selected work' },
    { id: 'tools', label: 'Tools' },
    { id: 'work-with-me', label: 'Work with me' },
    { id: 'contact', label: 'Contact' }
];

export const desSections = [
    { id: 'desktop-about', label: 'About' },
    { id: 'desktop-experience', label: 'Experience' },
    { id: 'desktop-projects', label: 'Selected work' },
    { id: 'desktop-tools', label: 'Tools' },
    { id: 'desktop-work-with-me', label: 'Work with me' },
    { id: 'desktop-contact', label: 'Contact' }
];

export const themeConfig = {
    default: {
        background: '#242424',
        primaryText: '#FFFFFF',
        secondaryText: 'rgba(209, 209, 214, 1)',
        accent: '#F5BF6A',
        card: '#2E2E2E'
    },
    darkCyan: {
        background: '#051a1c',
        primaryText: '#c3ebf1',
        secondaryText: 'rgba(183, 212, 245, 0.4)',
        accent: '#2998a1',
        card: '#1b4d51'
    },
    oceanDusk: {
        background: '#182938',
        primaryText: '#b7d4f5',
        secondaryText: 'rgba(183, 212, 245, 0.01)',
        accent: '#1872be',
        card: '#2e475d'
    },
    twilightLavender: {
        background: '#2e3248',
        primaryText: '#cfbcec',
        secondaryText: 'rgba(154, 109, 223, 0.5)',
        accent: '#855ccd',
        card: '#3a3f5d'
    },
    pastelRose: {
        background: '#40364f',
        primaryText: '#f8a6d3',
        secondaryText: 'rgba(208, 138, 178, 0.6)',
        accent: '#f66aa8',
        card: '#4e4160'
    },
    strawberryCream: {
        background: '#ffcfe9',
        primaryText: '#40364f',
        secondaryText: 'rgba(255, 207, 233, 0.15)',
        accent: '#ff8fcc',
        card: '#fddfef'
    },
    vintageBeige: {
        background: '#f3e6cf',
        primaryText: '#774e34',
        secondaryText: 'rgba(119, 78, 52, 0.25)',
        accent: '#f9ac5e',
        card: '#F6EDD6'
    },
    iceBlue: {
        background: '#deebee',
        primaryText: '#1e282a',
        secondaryText: 'rgba(46, 62, 64, 0.5)',
        accent: '#28b3cf',
        card: '#e5fbff'
    },
    frostedGlass: {
        background: '#f2fbfd',
        primaryText: '#12191a',
        secondaryText: 'rgba(18, 25, 26, 0.3)',
        accent: '#40c3cb',
        card: '#D5E2E5'
    },
    light: {
        background: '#ffffff',
        primaryText: '#000000',
        secondaryText: 'rgba(82, 82, 91, 0.5)',
        accent: '#D94A1F',
        card: '#F8F8F8'
    },
};