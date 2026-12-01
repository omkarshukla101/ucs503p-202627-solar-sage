# Weekly Progress Journal - Sahil Soni

- **Name:** Sahil Soni
- **Roll No:** 1024030760
- **Project Name:** Solar Sage AI
- **Role:** Full-Stack Developer (Frontend lead; report synthesis, chat and deployment backend)

---

## Week 1 (Aug 3 - Aug 9): UI/UX Ideation & System Flow Planning

- Collaborated on understanding the solar-panel maintenance problem and defining the MVP requirements for Solar Sage AI.
- Worked with Omkar to split the web application between us: I lead the frontend and own the report, chat and deployment parts of the backend.
- Designed the initial UI/UX structure for presenting panel conditions, inspection results and maintenance recommendations.
- Planned the application navigation (Home, Inspect, Gallery, History, Compare) and the reusable component structure.

---

## Week 2 (Aug 10 - Aug 16): Wireframing & Frontend Setup

- Set up the Next.js, React, TypeScript and Tailwind CSS frontend and organised the component structure.
- Created wireframes for the inspection workspace, the executive report dashboard and the per-panel report sheet.
- Built the design system: colour tokens, typography, severity colour scale and motion guidelines.
- Defined the shared data types (panel analysis and fleet report) with Omkar so the frontend and backend could be built in parallel.

---

## Week 3 (Aug 17 - Aug 23): Report Dashboard & Synthesis Backend

- Developed the executive report dashboard: fleet health score, severity counts, ranked risks, recommendations and energy loss.
- Built the panel cards and the full-screen panel report sheet with defect bounding boxes drawn on the image.
- Implemented the report synthesis backend that sends the panel findings to GPT-OSS 120B on Groq and validates the returned JSON.
- Added the `/api/synthesize` route so a saved report can be rewritten for different audiences and languages.

---

## Week 4 (Aug 24 - Aug 30): History, Compare, Chat & Simulator

- Implemented inspection history stored in the browser (IndexedDB), with the History and saved-inspection pages.
- Built the Compare and Timeline pages for side-by-side and before/after panel comparison.
- Developed the chat and defect-explainer features with their `/api/chat` and `/api/explain` routes, plus the what-if repair simulator.
- Added PDF and JSON export of reports and the shareable report link page.

---

## Week 5 (Aug 31 - Sep 6): Deployment, Polish & Testing

- Deployed the application to Vercel and configured environment variables and the image-processing library for serverless use.
- Refined the dashboard design, responsiveness and animations for a polished, consistent interface.
- Added a local fallback report so users still get results if the synthesis service fails.
- Conducted frontend and end-to-end testing with Omkar and prepared the application for the project demonstration.
