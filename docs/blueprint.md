# **App Name**: Gator Glide

## Core Features:

- Global Idea Capture: A persistent top navigation bar featuring a prominent 'Drop an Idea' button. Clicking it opens a quick-capture modal where a user can input brain-dump style issues, feature requests, or ideas and submit them.
- Progress Console Dashboard: A dashboard page that reads ideas from the Firestore database and displays them in a structured Kanban board or a clean data table.
- Idea Management & Statuses: Allows users to click into an item, edit its text content, and change its status among: Triage, Documented, In Progress, Clarification Requested, Review, Addressed, and Closed, providing basic CRUD capabilities.
- LLM Issue Processing Endpoint: A placeholder server-side API route designed for future integration with Firebase Genkit. This route will eventually use an LLM tool to process raw brain-dump text into formatted GitHub issues.

## Style Guidelines:

- Primary color: A vibrant aqua-green (#4ADCBF) that evokes sleekness and modern movement, clearly visible against darker tones.
- Background color: A very dark muted blue-green (#253331), providing a deep 'swamp' aesthetic that allows primary and accent colors to pop.
- Accent color: A brilliant neon green (#52EF97), used for calls-to-action and highlights, capturing the vibrant 'neon accents' and 'playful momentum' aspects.
- Headline font: 'Space Grotesk' (sans-serif) for a modern, tech-forward feel. Body text font: 'Inter' (sans-serif) for clear readability in text-heavy sections.
- Utilize clean, modern line icons that suggest progress and motion, aligning with the 'smooth, fast, forward momentum' theme.
- A well-defined global navigation bar at the top. The main content area should be flexible, supporting either a Kanban-style board with multiple columns or a clean, scrollable data table.
- Implement subtle and smooth CSS transitions for modal openings, status changes, and interactive elements to reinforce the 'smooth, fast' visual theme.