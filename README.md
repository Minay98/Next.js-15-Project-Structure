# Next.js 15 Starter Template

A clean and scalable Next.js 15 starter template with TypeScript, Tailwind CSS, React Query, and React Context.  
This project follows best practices for organizing Next.js 15 projects in 2025, ensuring maintainability, scalability, and performance.

# 📌 Features

- Next.js 15 with App Router
- TypeScript for type safety
- Tailwind CSS for fast UI development
- React Query for efficient server state management
- React Context for global state management
- Clean and modular `src/` structure
- Ready-to-use API routes in `app/api`

# 🗂 Project Structure

my-nextjs-project/
├── app/               → Pages and routes (App Router)
│   ├── layout.tsx     → Root layout
│   ├── page.tsx       → Home page
│   └── api/           → Internal API routes
├── public/            → Static assets (images, icons, etc.)
├── src/               → Application source code
│   ├── components/    → Reusable components
│   ├── context/       → React Context providers
│   ├── hooks/         → Custom React hooks
│   ├── lib/           → Utility functions and React Query setup
│   ├── styles/        → Global styles (Tailwind)
│   └── types/         → TypeScript type definitions
├── package.json       → Dependencies and scripts
└── next.config.js     → Next.js configuration

# 🚀 Getting Started

1. Clone the repository
git clone https://github.com/Minay98/Next.js-15-Project-Structure.git
cd my-nextjs-project


2. Install dependencies
npm install

3. Run development server
npm run dev

Open [http://localhost:3000](http://localhost:3000) in your browser.

# 💡 Why this structure?

This project follows Next.js 15 best practices (2025) for organizing your project:

* App Router (`app/`) makes routing intuitive and SEO-friendly
* `src/` folder separates source code from configs
* Modular organization (`components/`, `hooks/`, `lib/`, `context/`, `types/`)
* React Query for efficient server state
* Context API for global state

Reference:
Bajraye Joon, [Best Practices for Organizing Your Next.js 15 2025](https://dev.to/bajrayejoon/best-practices-for-organizing-your-nextjs-15-2025-53ji)

# 🛠 Tech Stack

* Next.js 15
* TypeScript
* Tailwind CSS
* React Query
* React Context API

