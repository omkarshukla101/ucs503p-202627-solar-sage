# Weekly Progress Journal - Shorya Gupta

- **Name:** Shorya Gupta
- **Roll No:** 1024030752
- **Project Name:** Solar Sage AI
- **Role:** Drone & Hardware Lead (ArduPilot drone, camera payload and telemetry)

---

## Week 1 (Aug 3 - Aug 9): Project Ideation & Drone System Research

- Collaborated with the team to understand the problem of solar-panel dust accumulation and its impact on energy generation.
- Researched the feasibility of using drones for automated solar-panel inspection and condition-based cleaning.
- Studied the ArduPilot ecosystem, including flight controllers, autonomous flight modes, waypoint navigation, telemetry and mission planning.
- Identified how the drone acts as the image-capture component that feeds photos into the Solar Sage AI web application.

---

## Week 2 (Aug 10 - Aug 16): ArduPilot Setup & Drone Mission Planning

- Set up the ArduPilot development environment and explored drone configuration and simulation.
- Worked with flight modes, parameters, waypoint navigation and autonomous mission planning.
- Studied the camera payload (RGB, with thermal as an option) and the image quality needed for solar-panel inspection.
- Planned camera angle, flight altitude and overlap so each panel is clearly visible in the captured images.

---

## Week 3 (Aug 17 - Aug 23): Autonomous Flight & Inspection Workflow

- Developed and tested autonomous drone mission workflows using ArduPilot.
- Configured waypoints and flight parameters for systematic coverage of solar-panel areas.
- Worked on capturing panel images and video during flight, with GPS location recorded in the image metadata (EXIF).
- Defined how captured images and flyover videos are transferred from the drone for upload to the web application.

---

## Week 4 (Aug 24 - Aug 30): Telemetry & Hardware Integration

- Worked on telemetry-based communication and monitoring of drone status (battery, position, altitude) during autonomous missions.
- Tested image capture at different altitudes and lighting conditions to find settings that give the best inspection results.
- Integrated the drone with the software: its photos and flyover videos are uploaded through the Inspect page for AI analysis.
- Studied the targeted-cleaning hardware concept (ESP32 controller with servo and pump) as the next hardware stage.

---

## Week 5 (Aug 31 - Sep 6): System Testing & Final Refinements

- Conducted testing of the ArduPilot-based autonomous flight and inspection workflow.
- Refined waypoint missions, flight parameters and telemetry monitoring for more reliable operation.
- Tested drone-captured images end to end through the Solar Sage AI inspection pipeline.
- Documented the drone and hardware setup for the prototype report and project demonstration.

---

## Week 6 (Sep 7 - Sep 13): Field Test Flights

- Flew test missions over a small solar-panel array to check coverage and image quality.
- Tuned altitude, speed and image overlap so every panel is clearly visible.
- Captured the first set of drone images for testing the web application.

---

## Week 7 (Sep 14 - Sep 20): Mid-Semester Evaluation

- Presented the drone workflow and an ArduPilot mission demo at the mid-semester evaluation (Sep 15).
- Contributed the drone section of the prototype report.
- Noted feedback on drone safety and image quality.

---

## Week 8 (Sep 21 - Sep 27): Camera Settings & Glare

- Adjusted camera exposure and angle to reduce glare from the panel glass.
- Set the gimbal to point straight down for consistent panel images.
- Compared images taken at different times of day.

---

## Week 9 (Sep 28 - Oct 4): Flyover Videos & GPS Tags

- Recorded flyover videos so the app's video-frame feature could be tested.
- Checked that GPS location is stored in each photo's metadata (EXIF).
- Shared sample footage with Omkar for testing.

---

## Week 10 (Oct 5 - Oct 11): Telemetry & Battery Planning

- Logged telemetry (battery, position, altitude) during missions.
- Planned battery use for longer survey missions over bigger arrays.
- Wrote a pre-flight safety checklist.

---

## Week 11 (Oct 12 - Oct 18): Drone Images in the Web App

- Uploaded drone images through the Inspect page and reviewed the AI results.
- Documented which flight and camera settings gave the best detection results.
- Reported image-quality issues to the team.

---

## Week 12 (Oct 19 - Oct 25): Automatic Upload Design

- Designed how a companion computer (for example a Raspberry Pi) could send images automatically.
- Studied MAVLink communication between ArduPilot and the companion computer.
- Outlined uploading photos over Wi-Fi or 4G directly to the analysis API.

---

## Week 13 (Oct 26 - Nov 1): Cleaning Hardware Study

- Studied the ESP32 controller with servo and pump for targeted panel cleaning.
- Sketched wiring and a bench design for the cleaning unit.
- Listed the hardware needed for a future prototype.

---

## Week 14 (Nov 2 - Nov 8): Lighting & Weather Tests

- Repeated flights in different lighting and weather conditions.
- Built a small set of drone images for future testing.
- Compared detection results across conditions.

---

## Week 15 (Nov 9 - Nov 15): Hardware Documentation

- Contributed the drone and hardware view to the system and deployment documentation.
- Documented the mission planning steps in Mission Planner / QGroundControl.
- Reviewed the diagrams with the team.

---

## Week 16 (Nov 16 - Nov 22): Final Flight Tests

- Carried out final flight tests over the panel array.
- Prepared drone photos and material for the final presentation.
- Tested the drone images end to end with Omkar's backend.

---

## Week 17 (Nov 23 - Nov 30): Final Report & Presentation

- Wrote the drone and hardware parts of the final report and presentation.
- Described the limitations (drone and ESP32 not yet integrated) and the future integration plan.
- Prepared for the final evaluation and questions on the hardware.
