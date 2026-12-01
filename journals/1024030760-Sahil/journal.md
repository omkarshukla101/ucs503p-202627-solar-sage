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

- Connected the dashboard to the live analysis stream so panel cards appear as each result arrives.
- Refined the dashboard design, responsiveness and animations for a polished, consistent interface.
- Added PDF and JSON download buttons to the report dashboard.
- Conducted frontend and end-to-end testing with Omkar and prepared the application for the project demonstration.

---

## Week 6 (Sep 7 - Sep 13): Mid-Semester Preparation

- Polished the report dashboard and panel report sheet for the mid-semester demonstration.
- Built the controls for regenerating a report for different audiences (engineer, technician, claims, owner) and languages.
- Wrote the user-interface sections of the prototype report.

---

## Week 7 (Sep 14 - Sep 20): Mid-Semester Evaluation & Documentation Site

- Presented the dashboard and a live inspection demo at the mid-semester evaluation (Sep 15).
- Set up the GitHub Pages documentation site and redesigned the project README.
- Collected feedback from the evaluation on the user interface and report layout.

---

## Week 8 (Sep 21 - Sep 27): Acting on Evaluation Feedback

- Improved navigation between Inspect, History and Compare based on the feedback received.
- Added clear loading, empty and error states to the History, Inspect and Chat pages.
- Made animations respect the reduced-motion setting for accessibility.

---

## Week 9 (Sep 28 - Oct 4): Compare & Timeline Views

- Refined the Compare page so any two saved panels can be viewed side by side.
- Built the Timeline view that shows new, healed and persistent defects between two inspections.
- Improved the History list with health scores, panel counts and dates.

---

## Week 10 (Oct 5 - Oct 11): Repair Simulator & Activity Diagram

- Refined the what-if repair simulator with presets (fix all, fix by severity, fix by type, fix top losses).
- Started the activity diagram describing the end-to-end inspection workflow.
- Tested the simulator's energy-recovery figures against the saved reports.

---

## Week 11 (Oct 12 - Oct 18): Activity & ER Diagrams

- Finalised the activity diagram and the entity-relationship (ER) diagram for the documentation site.
- Updated the diagrams page and checked that each diagram matched the application.
- Reviewed the data model for saved inspections with Omkar.

---

## Week 12 (Oct 19 - Oct 25): Sharing & Export

- Built the read-only shared report page and the create-share-link flow.
- Improved the PDF report layout and the JSON export of inspection results.
- Tested exports and shared links with several saved inspections.

---

## Week 13 (Oct 26 - Nov 1): Responsive Design & Cross-Browser Testing

- Tested the interface on phones, tablets and desktop browsers and fixed layout issues.
- Worked with Omkar on the webcam capture flow inside the Inspect page.
- Polished typography, spacing and the severity colour scale across all pages.

---

## Week 14 (Nov 2 - Nov 8): Chat & Explainer Refinement

- Added suggested questions to the inspection chat to help non-expert users.
- Refined the defect explainer prompts so explanations stay short and in plain language.
- Checked that chat answers only use the data from the selected inspection.

---

## Week 15 (Nov 9 - Nov 15): Final Report Planning

- Planned the structure of the final report: architecture, implementation, testing and results.
- Reviewed the revised DFD and UML diagrams with Omkar.
- Listed the remaining issues to fix before the final submission.

---

## Week 16 (Nov 16 - Nov 22): Integration Testing

- Ran full end-to-end inspections from upload to saved report with Omkar.
- Investigated failures in report synthesis caused by an unavailable Groq model.
- Prepared the project for deployment to Vercel.

---

## Week 17 (Nov 23 - Nov 30): Fixes, Deployment & Final Report

- Switched report synthesis to the GPT-OSS 120B model on Groq and added a local fallback report.
- Deployed the application to Vercel and added browser-side image downscaling to stay within upload limits.
- Renamed the app from SOLPOP to Solar Sage, added the 24-file upload message, and completed the final report, diagrams and test cases.
