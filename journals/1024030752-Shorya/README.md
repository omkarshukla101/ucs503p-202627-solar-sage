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
- Documented the drone and hardware setup for the final report and project demonstration.
