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

- Added clear error events to the result stream so failed images are reported without stopping the batch.
- Added audit logging across the backend pipeline to track performance and capture errors during processing.
- Conducted end-to-end testing of the complete pipeline with Sahil, including edge cases and failure conditions.
- Finalized backend refinements in preparation for the project demonstration.

---

## Week 6 (Sep 7 - Sep 13): Multi-Panel Detection

- Tested panel detection and cropping on multi-module images (gallery sample 04).
- Added loading of the gallery sample images straight into the Inspect page.
- Prepared the analysis pipeline for the mid-semester demonstration.

---

## Week 7 (Sep 14 - Sep 20): Mid-Semester Evaluation

- Presented the backend architecture and a live analysis at the mid-semester evaluation (Sep 15).
- Updated the project README with the week-by-week progress.
- Noted feedback on the reliability and speed of the analysis pipeline.

---

## Week 8 (Sep 21 - Sep 27): Video & Location Support

- Added extraction of evenly spaced frames from flyover videos (MP4, MOV, WebM) for analysis.
- Added reading of GPS and camera details from photo metadata (EXIF).
- Tested both features with sample drone footage from Shorya.

---

## Week 9 (Sep 28 - Oct 4): Security Hardening

- Added rate limiting to every AI-calling route, plus body-size and file-type checks.
- Limited file count, file size and decoded image size to block abuse of the paid AI services.
- Enabled CodeQL security scanning and Dependabot dependency updates on GitHub.

---

## Week 10 (Oct 5 - Oct 11): Audit Logging & Model Versions

- Added an audit log that records every AI call with a hash of its input and the model version used.
- Versioned the AI prompts so results can be traced back to the exact prompt.
- Tested logging under normal and failing conditions.

---

## Week 11 (Oct 12 - Oct 18): Database Schema Design

- Designed a SQL database schema with Drizzle ORM (organisations, inspections, panel results, share links).
- Generated the first database migration for future server-side storage.
- Reviewed the data model with Sahil for the ER diagram.

---

## Week 12 (Oct 19 - Oct 25): Solar-Panel Gate

- Added a pre-check that rejects images that are not solar panels (confidence threshold 0.55).
- Streamed a clear 'rejected' message to the interface for such images.
- Tested the check with non-panel photos and difficult panel photos.

---

## Week 13 (Oct 26 - Nov 1): Pipeline Edge Cases

- Tested large files, HEIC photos and images with many panels.
- Improved the error messages streamed to the interface when a step fails.
- Worked with Sahil on the webcam capture flow in the upload box.

---

## Week 14 (Nov 2 - Nov 8): AI Response Robustness

- Added recovery of valid JSON from imperfect AI responses before schema validation.
- Added a fallback list of Gemini models in case the main model fails.
- Measured analysis time per panel and per image.

---

## Week 15 (Nov 9 - Nov 15): DFD & UML Revisions

- Revised the Level 0, 1 and 2 data flow diagrams in draw.io.
- Revised the use case diagram and other UML diagrams for the documentation site.
- Uploaded the updated diagrams to the repository.

---

## Week 16 (Nov 16 - Nov 22): Integration with Drone Images

- Ran drone-captured images from Shorya through the full analysis pipeline.
- Completed integration testing of the backend with Sahil.
- Found that some AI calls could hang when the vision service was overloaded.

---

## Week 17 (Nov 23 - Nov 30): Pipeline Reliability & Production Testing

- Added 30-second timeouts, a cooldown for failing models and a cap of 8 panels per image so the pipeline never hangs.
- Tested the deployed backend on Vercel: input validation, rate limiting and a full live analysis.
- Supported the final report and test-case results for the backend.
