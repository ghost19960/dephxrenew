# DepthX Innovations Website

## 1. Project Overview

**Concept & Vision:**
DepthX Innovations is a forward-thinking technology company dedicated to transforming cutting-edge scientific research into real-world, patented innovations. The corporate website serves as the primary digital showcase for our work, our team, and our vision. It is designed to be a modern, immersive, and professional platform that reflects our commitment to excellence and our position at the forefront of technology.

**Goals:**
- To clearly communicate our mission, vision, and the groundbreaking projects we undertake.
- To attract and engage potential investors, strategic partners, and collaborators.
- To showcase our talented team and recruit top-tier scientists, engineers, and designers.
- To establish a strong brand identity that is synonymous with innovation, quality, and progress.

**User Interaction:**
Users navigate a sleek, animated interface to explore the company's portfolio. The experience is designed to be intuitive and engaging, with interactive elements that respond to user input. From the particle background that follows the cursor to the animated timeline of our history, every interaction is crafted to draw the user deeper into the world of DepthX Innovations.

---

## 2. Main Features

- **Interactive Particle Background:** A dynamic, canvas-based background on the homepage that responds to mouse movements, creating an immersive visual effect.
- **Animated Hero Section:** The homepage features a hero section with the animated "DepthX" logo and a typewriter effect that reveals the company tagline.
- **Theme Toggle:** Users can switch between a light and a dark theme for optimal viewing comfort. The selected theme is saved in the user's browser.
- **Glassmorphism UI:** A modern "glass card" effect is used across the site for cards and navigation elements, creating a sense of depth and translucency.
- **Smooth Page Transitions:** All pages feature a smooth fade-in and slide-up animation on load, enhancing the user experience.
- **Responsive Navigation:**
    - **Desktop:** A floating header with a central navigation menu.
    - **Mobile:** A floating header with the logo and theme toggle, paired with a floating navigation bar at the bottom for easy access to key pages.
- **Projects Showcase:** An accordion-style, interactive gallery on the Projects page that expands on hover/click to reveal details about each innovation. Individual project pages feature detailed descriptions, key metrics, and progress charts.
- **Team Showcase:** A similar accordion-style gallery on the Team page to introduce key team members. Individual member pages serve as a digital CV, detailing their experience and skills.
- **Animated Timeline:** On the About page, the company's history is presented through a vertically animated timeline that reveals milestones as the user scrolls.
- **Dynamic Homepage Widgets:** The homepage includes a visitor counter that animates up to its target number and a notification card that cycles through recent project and company news.

---

## 3. Technology Stack

- **Frontend Framework:** [Next.js](https://nextjs.org/) (with App Router)
- **UI Library:** [React](https://reactjs.org/)
- **UI Components:** [ShadCN UI](https://ui.shadcn.com/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Generative AI (Planned):** [Genkit](https://firebase.google.com/docs/genkit)
- **Deployment & Hosting:** [Firebase App Hosting](https://firebase.google.com/docs/app-hosting)
- **Database (Planned):** [Cloud Firestore](https://firebase.google.com/docs/firestore)
- **Authentication (Planned):** [Firebase Authentication](https://firebase.google.com/docs/auth)

---

## 4. Website Structure

The website follows a clear and logical sitemap, ensuring users can easily find information.

- **/ (Home):** The main landing page. Features the hero section, interactive background, and dynamic widgets (Visitor Counter, Notification Card).
- **/projects:** An interactive gallery of the company's key innovation projects.
- **/projects/[slug]:** A detailed page for a specific project, showcasing its goals, progress, and key metrics.
- **/team:** An interactive gallery introducing the core team members.
- **/team/[slug]:** A detailed CV-style page for a specific team member, highlighting their bio, experience, and skills.
- **/about:** Contains the company's mission and vision, along with an animated timeline of historical milestones.
- **/contact:** Provides contact information (email, phone) and links to social media profiles.
- **/privacy:** The privacy policy page.

---

## 5. Component Architecture

The project is built with a reusable, component-based architecture.

- **Layout Components (`/src/components/layout`):**
    - `Header.tsx`: The main site header, which adapts for desktop and mobile.
    - `FloatingNav.tsx`: The bottom floating navigation bar for mobile.
    - `NavMenu.tsx`: The navigation link component for the desktop header.
    - `PageWrapper.tsx`: A wrapper that applies standard padding and entrance animations to all pages.
- **UI Components (`/src/components/ui`):**
    - This directory contains all ShadCN UI components (e.g., `Button.tsx`, `Card.tsx`).
    - `GlassCard.tsx`: A custom component for the site-wide glassmorphism effect.
    - `AnimatedLogo.tsx`: The SVG and CSS animation for the DepthX logo.
    - `ThemeToggle.tsx`: The light/dark mode switch.
- **Feature Components (`/src/components/[feature]`):**
    - `/home`: Components specific to the homepage, like `Typewriter.tsx` and `ParticleBackground.tsx`.
    - `/about`: The `Timeline.tsx` component.
    - `/projects`: Components for the projects gallery (`AccordionProjects.tsx`) and individual project pages.
    - `/team`: Components for the team gallery (`AccordionTeam.tsx`) and individual member pages.

---

## 6. Design System

- **Colors:** The theme is defined in `src/app/globals.css` using HSL CSS variables, allowing for easy switching between light and dark modes.
    - **Primary:** Deep Blue (`#1E3A8A`) - `hsl(224, 64%, 32%)`
    - **Background (Dark):** Dark Gray (`#111827`) - `hsl(222, 47%, 11%)`
    - **Accent:** Electric Indigo (`#663399`) - `hsl(270, 50%, 40%)` - *Modified to Green (`hsl(140, 50%, 45%)`)*
- **Typography:**
    - **Font:** 'Inter' (sans-serif), served from Google Fonts. Used for both body and headlines to maintain a clean, modern feel.
- **Spacing:** Spacing is managed via Tailwind CSS's utility classes, following a consistent scale (e.g., `p-4`, `m-8`, `gap-2`).
- **Responsiveness:** The layout uses a mobile-first approach. The primary breakpoint is `md` (768px), where the layout shifts from mobile-optimized (floating bottom nav) to desktop-optimized (full header nav).

---

## 7. User Interactions

- **Hover Effects:**
    - Project and Team accordions expand on hover.
    - Buttons and links change color or background on hover.
- **Scroll Effects:**
    - The animated timeline on the About page is triggered by scrolling, with items animating into view as they become visible.
- **Particle Background:** The particles on the homepage background subtly repel from the user's cursor, creating a sense of interactivity and depth.
- **Animations:**
    - **Page Load:** Pages fade in and slide up.
    - **Typewriter:** The hero tagline is typed out character by character.
    - **Accordion:** The project/team galleries expand and collapse smoothly with a combination of width and opacity transitions.

---

## 8. Mobile Behavior

The website is fully responsive and adapts its layout for a seamless mobile experience.

- **Navigation:** The most significant difference is the navigation system. The full top navigation menu on desktop is replaced by a compact, floating navigation bar at the bottom of the screen on mobile, keeping primary actions within easy reach.
- **Timeline:** The zigzag timeline on desktop transforms into a single, right-aligned vertical timeline on mobile, with content cards to the left for improved readability.
- **Grids:** Multi-column grids on desktop (e.g., on the Contact and About pages) stack into a single column on mobile.
- **Typography & Spacing:** Font sizes and padding are scaled down on mobile to fit smaller screens.

---

## 9. Data Model

All current data is hard-coded in `src/lib/data.ts`. This data structure serves as the blueprint for the future database schema.

- **`Project`**:
    - `id`: `string`
    - `title`: `string`
    - `slug`: `string` (URL-friendly identifier)
    - `description`: `string` (Short summary)
    - `longDescription`: `string` (Detailed explanation)
    - `image`: `string` (ID linking to a placeholder image)
    - `stats`: `Array<{ label: string; value: string; }>`
    - `chartData`: `Array<{ month: string; progress: number; }>`
- **`TeamMember`**:
    - `id`: `string`
    - `name`: `string`
    - `slug`: `string`
    - `role`: `string`
    - `bio`: `string`
    - `image`: `string`
    - `experience`: `Array<{ role, company, period }>`
    - `skills`: `Array<string>`
- **`TimelineEvent`**:
    - `year`: `string`
    - `title`: `string`
    - `description`: `string`

---

## 10. APIs (Real or Planned)

Currently, the website is static and does not consume any external APIs. Future plans include integrating with a Firebase backend.

- **Authentication API (Planned):** Firebase Authentication for managing admin user access.
- **Content API (Planned):** Firestore API endpoints to fetch and manage content for projects, team members, and timeline events dynamically. This will allow content to be updated via an admin dashboard without requiring code changes.

---

## 11. Future Features

- **Admin Dashboard:** A secure admin panel to manage all site content (projects, team, timeline, etc.).
- **Blog/News Section:** A CMS-driven section for company announcements and articles.
- **AI-Powered Search:** Integrating Genkit to allow natural language search across the site's content.
- **Contact Form:** A functional contact form with email notifications instead of just displaying an email address.
- **Internationalization (i18n):** Support for multiple languages.

---

## 12. Admin Dashboard Requirements (High-Level)

A future admin dashboard should provide full CRUD (Create, Read, Update, Delete) functionality for the following data models:

- **Projects:**
    - Add, edit, or delete projects.
    - Upload project images.
    - Update project stats and progress chart data.
- **Team Members:**
    - Add, edit, or delete team members.
    - Upload member portraits.
    - Manage experience history and skills.
- **Timeline Events:**
    - Add, edit, or delete historical milestones.
- **Site Settings:**
    - Manage general contact information.
    - Update social media links.

---

## 13. How to Install, Run, and Build the Project

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later)
- [npm](https://www.npmjs.com/) (or a compatible package manager like yarn or pnpm)

### Installation

1.  Clone the repository:
    ```bash
    git clone [repository-url]
    ```
2.  Navigate to the project directory:
    ```bash
    cd [project-directory]
    ```
3.  Install the dependencies:
    ```bash
    npm install
    ```

### Running the Development Server

To run the project in development mode with hot-reloading:

```bash
npm run dev
```

The application will be available at `http://localhost:9002`.

### Building for Production

To create an optimized production build:

```bash
npm run build
```

This command will compile the Next.js application and output the static files to the `.next` directory.

### Running the Production Server

To start the production server after building the project:

```bash
npm run start
```
