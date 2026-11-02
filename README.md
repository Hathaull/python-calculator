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

| Version | Milestone | Description | Status |
|---------|-----------|-------------|--------|
| v0.1 | Desktop Calculator | Build a functional Python calculator with CustomTkinter, basic arithmetic, error handling, and a clean interface. | Complete |
| v0.2 | Automated Testing | Introduce pytest, unit testing, edge cases, and regression testing. | Complete |
| v0.3 | Expression Evaluation | Implement BEDMAS, parentheses, operator precedence, and mathematical expression parsing. | Complete |
| v0.4 | FastAPI Backend + React + TypeScript + TailwindCSS | Expose the existing Python calculation engine and validator through a REST API to a React/Typescript web interface  | Complete |
| v0.5 | Scientific Calculator & Result Formatting | Implement scientific methods including exponents, trigonometry, logarithms, square roots and integrate that with frontend interface | In progress |
| v0.6 | Calculation History & Memory | Store, display, recall, and clear previous calculations; introduce calculator memory operations.| Planned | 
| v0.7 | Mobile Application (React Native + Expo) | Develop a mobile calculator interface using React Native and Expo. | Planned | 
| v0.8 | Practical Utilities & External APIs | Implement statistical calculations, academic grade tools, date/time utilities, and external API integrations. | Planned |

## Technology Stack

### Current

- **Python 3.12**
- **CustomTkinter** — Desktop GUI
- **Pytest** - Automated testing 
- **FastAPI** — REST API
- **React + TypeScript** — Web frontend
- **Vite** - frontend development tooling
- **Tailwind CSS** — Styling
- **Git & GitHub** — Version control


### Planned

- **React Native + Expo** — mobile application.
- **Database technology** — Python backend and REST API.
- **External APIs** — currency conversion.
- **Deployment infrastructure** — production hosting


## Project Structure

```text
PythonCalculator/
├── docs/                       # Planning and version requirements
│   ├── calculator app brainstorming
│   └── requirements-v0.x.md
│
├── frontend/                   # React + TypeScript web application
│   ├── public/                 # Static assets
│   ├── src/
│   │   ├── assets/             # Frontend assets
│   │   ├── App.tsx             # Root React component
│   │   ├── Calculator.tsx      # Calculator interface and state
│   │   ├── Keypad.tsx          # Calculator button layout
│   │   ├── index.css           # Tailwind CSS and styling
│   │   └── main.tsx            # React entry point
│   ├── index.html
│   ├── package.json            # Frontend dependencies and scripts
│   ├── package-lock.json
│   └── vite.config.ts          # Vite configuration
│
├── src/
│   └── calculator/             # Core Python calculator package
│       ├── __init__.py
│       ├── evaluator.py        # Arithmetic and scientific functions
│       ├── gui.py              # CustomTkinter desktop interface
│       ├── main.py             # Desktop application entry point
│       └── parser.py           # Expression parsing and BEDMAS
│
├── tests/                      # Automated pytest tests
│   ├── test_evaluator.py       # Mathematical operation tests
│   ├── test_gui.py             # Desktop GUI tests
│   └── test_parser.py          # Expression parser tests
│
├── api.py                      # FastAPI backend and REST endpoints
├── .gitignore
├── README.md
└── requirements.txt            # Python dependencies
```

The Python virtual environment (`.venv/`) is stored locally and excluded from version control.

## Getting Started

### Prerequisites

- Python 3.12
- Node.js and npm
- Git

### Local Setup

**1. Clone the repository**

```bash
git clone https://github.com/Hathaull/python-calculator.git
cd PythonCalculator
```

**2. Create and activate a Python virtual environment**

Windows (PowerShell):

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**3. Install Python dependencies**

```bash
pip install -r requirements.txt
```

### Running the Desktop Application

From the project root, run:

```powershell
$env:PYTHONPATH="src"
python -m calculator.main
```

This launches the CustomTkinter desktop calculator.

### Running the Web Application

The web application requires both the FastAPI backend and React frontend to be running.

**1. Start the FastAPI backend**

From the project root, with the Python virtual environment activated:

```powershell
$env:PYTHONPATH="src"
fastapi dev api.py
```

The backend runs at `http://127.0.0.1:8000` by default.

**2. Start the React frontend**

Open a second terminal and run:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser (typically `http://localhost:5173`).

### Running Automated Tests

From the project root, with the Python virtual environment activated:

```powershell
$env:PYTHONPATH="src"
python -m pytest tests/ -v
```

This runs the automated tests for the calculator's evaluator, parser, and desktop GUI.

### Notes

- Keep the FastAPI backend running while using the web calculator.
- The Python virtual environment (`.venv/`) and frontend dependencies (`node_modules/`) are installed locally and should not be committed to Git.
- The desktop and web applications share the same Python calculation engine.

## Development Approach

This project emphasizes independent software development and incremental improvement.

Each milestone focuses on understanding the underlying engineering concepts, including requirements gathering, modular design, debugging, testing, refactoring, documentation, and maintaining a clean Git history.

The calculator intentionally starts small and evolves into a more sophisticated application as new concepts and technologies are introduced.

## Project Status

**Current stage: v0.5 — Scientific Calculator & Result Formatting (In Progress)**

Version 0.4 has been completed and released, extending the Python Calculator into a web application using React, TypeScript, Vite, Tailwind CSS, and FastAPI.

The desktop and web applications reuse the same Python expression evaluation engine. The project includes automated testing using pytest.

Development of v0.5 is underway. Scientific mathematical functions, including exponentiation, square roots, trigonometric functions, and logarithms, have been implemented in the evaluator and tested successfully.

The next development steps involve integrating these operations into the expression parser, extending the desktop and web interfaces, and improving numerical result formatting.