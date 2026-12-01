# Weekly Progress Journal - Omkar Shukla

- **Name:** Omkar Shukla
- **Roll No:** 1024030757
- **Project Name:** Solar Sage AI
- **Role:** Full-Stack Developer (Backend lead; AI vision pipeline and upload interface)

---

## Week 1 (Aug 3 - Aug 9): Team Formation & Problem Understanding

- Participated in team formation and initial discussions to define roles and responsibilities for the project.
- Studied the problem statement around solar-panel maintenance and inefficient cleaning practices.
- Worked with Sahil to split the web application between us: I lead the backend and own the upload and live-inspection parts of the frontend.
- Discussed the overall project scope and direction as a team before finalizing the concept.

---

## Week 2 (Aug 10 - Aug 16): Repository Setup & Documentation

- Created the project's GitHub repository by forking the provided course template and set up its structure.
- Formulated the introduction presentation, outlining the problem statement, proposed solution and project objectives.
- Contributed to drafting the project proposal report, detailing the system concept and intended approach.
- Defined the shared data types (panel analysis and fleet report) with Sahil so the frontend and backend could be built in parallel.

---

## Week 3 (Aug 17 - Aug 23): AI Vision Pipeline

- Designed and built the `/api/analyze` backend pipeline: image upload, validation, normalisation and panel detection.
- Integrated Google Gemini for the solar-panel check, panel detection and per-panel defect inspection against a 21-defect taxonomy.
- Implemented panel cropping with the `sharp` image library and validation of every AI response with Zod schemas.
- Added live streaming of results (NDJSON) so each panel appears as soon as it is analysed.

---

## Week 4 (Aug 24 - Aug 30): System Diagrams, Upload Interface & Security

- Created Data Flow Diagrams (DFDs) and Use Case Diagrams using draw.io to document the system's architecture and interactions.
- Built the upload interface: drag and drop, paste, webcam capture and video-frame extraction, with the 24-file and file-size limits.
- Built the live inspection view that shows each panel's progress, and the Gallery page of sample images.
- Implemented rate limiting and input checks to protect the system's AI calls from abuse and control operating costs.

---

## Week 5 (Aug 31 - Sep 6): Reliability, Logging & Testing

- Added timeouts, a model fallback chain and a cooldown for failing models so the pipeline never hangs.
- Added audit logging across the backend pipeline to track performance and capture errors during processing.
- Conducted end-to-end testing of the complete pipeline with Sahil, including edge cases and failure conditions.
- Finalized backend refinements in preparation for the project demonstration.
