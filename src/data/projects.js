// Edit your projects here. Screenshots live in public/screenshots/.
export const projects = [
  {
    title: 'LENSIZE',
    badge: 'Live',
    description:
      'Eyewear e-commerce store with AR virtual try-on for glasses and contact lenses, full admin panel and 3D frames made in Blender.',
    chips: ['React', 'Node.js', 'MongoDB', 'Three.js', 'MediaPipe'],
    link: { label: 'Visit live site', href: 'https://lensize.com.pk' },
    image: '/screenshots/lensize.png',
  },
  {
    title: 'Hospital Management System',
    description:
      'Multi-tenant, multi-role system for an eye clinic: OPD and walk-ins, inventory, optical shop, vendors, P&L reports and encrypted backups.',
    chips: ['MERN', 'Role-based access', 'AES-256 backups'],
    link: { label: 'GitHub', href: 'https://github.com/Rimshazia' },
    image: '/screenshots/hms.png',
  },
  {
    title: 'Chatbot App',
    badge: 'In progress',
    description:
      "Android chatbot app I'm building during my internship, with a Kotlin app and a Python backend.",
    chips: ['Kotlin', 'Python', 'Android'],
    note: 'Details coming soon', // shown instead of a button when there is no link
    image: '/screenshots/chatbot.png',
    mockup: 'chat', // phone mockup shown until the screenshot exists
  },
];

// TODO: replace the placeholder descriptions and point each link at its repo.
export const moreProjects = [
  {
    title: 'English Learning App',
    description: 'Short description of this app goes here.',
    href: 'https://github.com/Rimshazia',
  },
  {
    title: 'Glass UI Web Page',
    description: 'Short description of this page goes here.',
    href: 'https://github.com/Rimshazia',
  },
  {
    title: 'Gym Website',
    description: 'Short description of this website goes here.',
    href: 'https://github.com/Rimshazia',
  },
];
