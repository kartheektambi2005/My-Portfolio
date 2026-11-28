/** Any unique string. Add a project by adding one object to the list below. */
export type ProjectId = string

export interface Project {
  id: ProjectId
  name: string
  kind: string
  /** 960x600 WebP in public/images/projects. Without one, the card shows a monogram. */
  image?: { src: string; alt: string }
  featured?: boolean
  /** One line: the problem the project solves. */
  problem: string
  description: string
  tech: string[]
  /** Only facts that are true. No invented metrics. */
  outcomes: string[]
  /** A real number to count up on the card, if there is one. */
  stat?: { value: number; label: string }
  live?: string
  code: string
}

export const projects: Project[] = [
  {
    id: 'taskflow',
    name: 'TaskFlow',
    kind: 'Kanban board',
    image: { src: '/images/projects/taskflow.webp', alt: 'TaskFlow board with To Do, In Progress and Done columns' },
    featured: true,
    problem: 'A task board that works with a mouse, a keyboard or a screen reader, with no drag and drop library.',
    description:
      'Add, rename and delete columns and cards, and set priority, due date and labels. State lives in a typed reducer with Context.',
    tech: ['React 19', 'TypeScript', 'Vite', 'CSS Modules', 'Vitest'],
    outcomes: [
      'Native HTML5 drag and drop plus a keyboard Move menu',
      'Search, priority and label filters, undo, and localStorage saving with JSON import and export',
      'Component tests with Vitest and Testing Library, accessible dialogs, light and dark theme',
    ],
    live: 'https://taskflow-nine-sepia.vercel.app/',
    code: 'https://github.com/kartheektambi2005/TaskFlow',
  },
  {
    id: 'shophub',
    name: 'ShopHub',
    kind: 'E-commerce store',
    image: { src: '/images/projects/shophub.webp', alt: 'ShopHub home page with a fashion promotion banner' },
    featured: true,
    problem: 'A multi-page online store that loads, filters and sorts a real product catalogue from a REST API.',
    description:
      'Browse products, add them to a cart or wishlist, and switch to dark mode. Built from reusable components and Hooks.',
    tech: ['React', 'Vite', 'React Router', 'Bootstrap', 'DummyJSON API'],
    outcomes: [
      'Loads products from the DummyJSON REST API with category filters, search and sorting',
      'Cart, wishlist, login and register pages, an image carousel and a dark mode toggle',
      'Responsive layout with a skip link and ARIA labels',
    ],
    stat: { value: 176, label: 'products loaded from the API' },
    live: 'https://shophub-ecommerce-globalemarket.netlify.app',
    code: 'https://github.com/kartheektambi2005/shop-hub-ecommerce',
  },
  {
    id: 'villa',
    name: 'Villa Real Estate',
    kind: 'Website',
    image: { src: '/images/projects/villa.webp', alt: 'Villa Real Estate home page with a villa and pool at dusk' },
    problem: 'A real estate site that gives visitors a clear path from browsing properties to getting in touch.',
    description: 'A customised Bootstrap template turned into a responsive, mobile-first real estate website.',
    tech: ['HTML5', 'CSS3', 'Bootstrap 5'],
    outcomes: [
      'Home, properties, property details and contact pages',
      'Mobile-first layout using the Bootstrap grid and components',
      'Deployed on GitHub Pages',
    ],
    live: 'https://kartheektambi2005.github.io/villa-real-estate/',
    code: 'https://github.com/kartheektambi2005/villa-real-estate',
  },
  {
    id: 'donark-ai',
    name: 'Donark AI',
    kind: 'Android voice assistant',
    image: { src: '/images/projects/donark-ai.webp', alt: 'Donark AI cover graphic with a voice waveform' },
    problem: 'Getting answers on an Android phone by talking to an assistant instead of typing.',
    description: 'An Android voice assistant app powered by the Gemini API.',
    tech: ['Kotlin', 'Jetpack Compose', 'Gemini API'],
    outcomes: [
      'Native Android app written in Kotlin with a Jetpack Compose interface',
      'Uses the Gemini API to power the assistant',
    ],
    code: 'https://github.com/kartheektambi2005/DONARK-AI-Android-assistant',
  },
  {
    id: 'gitsync-ai',
    name: 'GitSync-AI',
    kind: 'GitHub agent',
    image: { src: '/images/projects/gitsync-ai.webp', alt: 'GitSync-AI cover graphic with a git commit graph' },
    problem: 'Publishing a new project to GitHub means repeating the same manual steps every time.',
    description: 'A Python tool that automates uploading projects to GitHub.',
    tech: ['Python'],
    outcomes: ['Automates the upload of a project to GitHub'],
    code: 'https://github.com/kartheektambi2005/GitSync-AI',
  },
]
