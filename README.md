# Python Calculator

A modular, extensible calculator application designed to combine everyday arithmetic with useful mathematical and practical utilities.

## Overview

Python Calculator is a personal software engineering project focused on building a practical calculator while exploring the complete software development lifecycle.

The application aims to provide a clean, minimalistic interface with functionality extending beyond traditional calculators, including statistical calculations, date and time differences, academic grade calculations, and currency conversion.

The long-term goal is to create a calculator useful enough to replace my everyday calculator, while gaining hands-on experience with software architecture, testing, APIs, frontend development, databases, version control, and deployment.

## Planned Features

### Core Calculator

- Basic arithmetic operations: addition, subtraction, multiplication, and division.
- Decimal and negative number support.
- Order of operations (BEDMAS) and parentheses.
- Scientific functions such as square roots, logarithms, and trigonometry.
- Calculation history with the ability to recall and clear previous calculations.

### Statistics and Aggregation

- Calculate mean, median, and other useful statistical values.
- Conveniently enter or select multiple values for aggregation.

### Utility Tools

- Date and time difference calculator.
- Academic grade calculator for determining required assessment scores.
- Currency converter using external exchange-rate data.
- Temperature and other unit conversions.

### User Experience

- Minimalistic, polished interface.
- Resizable desktop window.
- Responsive web interface supporting desktop and mobile browsers.
- Intuitive navigation between calculator modes and utility tools.

These features represent the long-term product vision and will be implemented incrementally.

## Development Roadmap

| Version | Milestone | Description |
|---------|-----------|-------------|
| v0.1 | Desktop Calculator | Build a functional Python calculator with CustomTkinter, basic arithmetic, error handling, and a clean interface. |
| v0.2 | Automated Testing | Introduce pytest, unit testing, edge cases, and regression testing. |
| v0.3 | Expression Evaluation | Implement BEDMAS, parentheses, operator precedence, and mathematical expression parsing. |
| v0.4 | FastAPI Backend | Expose the existing Python calculation engine through a REST API with validation and error handling. |
| v0.5 | React + TypeScript | Develop a responsive browser-based interface for desktop and mobile, connected to the FastAPI backend. |

Additional functionality and infrastructure will be planned as the project evolves.

## Technology Stack

### Current

- **Python 3.12**
- **CustomTkinter** — Desktop graphical interface.
- **Git & GitHub** — Version control and project management.

### Planned

- **pytest** — Automated testing.
- **FastAPI** — Python backend and REST API.
- **React** — Web frontend.
- **TypeScript** — Type-safe frontend development.

Additional technologies will be introduced when required by future milestones.

## Project Structure

```text
PythonCalculator/
├── docs/                  # Planning and development documentation
├── src/
│   └── calculator/
│       ├── __init__.py    # Python package initialization
│       ├── main.py        # Application entry point
│       ├── evaluator.py   # Mathematical calculation logic
│       └── desktop.py     # CustomTkinter desktop interface
├── .gitignore
├── README.md
└── requirements.txt
```

The Python virtual environment (`.venv/`) is stored locally and excluded from version control.

## Getting Started

### Prerequisites

- Python 3.12
- Git

### Local Setup

1. Clone the repository.
2. Create and activate a Python virtual environment.
3. Install dependencies using `requirements.txt`.
4. Run the application once the v0.1 implementation is complete.

Detailed setup and execution instructions will be added as development progresses.

## Development Approach

This project emphasizes independent software development and incremental improvement.

Each milestone focuses on understanding the underlying engineering concepts, including requirements gathering, modular design, debugging, testing, refactoring, documentation, and maintaining a clean Git history.

The calculator intentionally starts small and evolves into a more sophisticated application as new concepts and technologies are introduced.

## Project Status

**Current stage: v0.4 — Web Application Development..**

Version 0.3.0 has been completed and released, including chained arithmetic operations, BEDMAS operator precedence, nested parentheses, GUI integration, and automated testing.

Version 0.4 will extend the existing Python Calculator into a web application using React, TypeScript, Vite, Tailwind CSS, and FastAPI, while reusing the existing Python calculation engine.
