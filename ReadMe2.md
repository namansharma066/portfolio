# Naman Sharma — Embedded Portfolio

Five Arduino-based projects, each fully simulated in [Tinkercad Circuits](https://www.tinkercad.com/circuits) and increasing in complexity from sensor I/O up to hardware-in-the-loop control.

| # | Project | Theme | Difficulty |
|---|---------|-------|------------|
| 1 | [Adaptive Traffic Light Controller](01-adaptive-traffic-light) | FSM + sensor-driven priority + pedestrian request | Beginner |
| 2 | IoT Environmental Monitor | Multi-sensor + LCD HMI + MATLAB live dashboard | Beginner+ |
| 3 | 4-DOF Robotic Arm with IK | Servos + analytical inverse kinematics | Intermediate |
| 4 | Obstacle-Avoiding Robot (PID) | DC motors + L293D + closed-loop PID + Simulink tuning | Intermediate+ |
| 5 | Self-Balancing Pendulum | Sensor fusion + hardware-in-the-loop with Simulink | Advanced |

Each project ships with:

- The complete Arduino sketch, commented for readability.
- Wiring diagrams or schematic illustrations.
- Sample telemetry data and an analysis script (MATLAB or Python).
- A README explaining the design decisions, not just the wiring.

## How the curriculum is structured

Project 1 establishes the daily-driver patterns of embedded code — finite state machines, `millis()` scheduling, structured CSV telemetry. Project 2 layers in sensor integration and a desktop dashboard. Project 3 jumps into actuators and the geometry of motion. Project 4 closes the feedback loop with PID, with a real system-identification + Simulink tuning workflow. Project 5 is the capstone: an inverted pendulum balanced via hardware-in-the-loop co-simulation.

By the end the portfolio shows every kind of code an embedded engineer writes: I/O, sensor fusion, motion control, and full plant–controller co-simulation.

## How to read this repo

Start with Project 1. Each project folder is self-contained and includes its own README with the build steps, schematic, code, and analysis. Tinkercad links are embedded so you can run the simulations directly in your browser without any Arduino hardware on hand.

## Tools used

- **Tinkercad Circuits** for all simulation
- **Arduino IDE** for compilation
- **MATLAB R2023b+** for telemetry analysis (Projects 1–3) and **Simulink** for control design and HIL (Projects 4–5)
- **Python + matplotlib** as a free alternative for plotting where MATLAB isn't available
