# CalcForge

A modular, cross-platform calculator application designed to combine everyday arithmetic with useful mathematical and practical utilities.

## Overview

CalcForge is a personal software engineering project focused on building a practical calculator while exploring the complete software development lifecycle.

The application provides a clean, minimalistic interface with functionality extending beyond traditional calculators, including statistical calculations, date calculations, academic grade calculations, currency conversion, and unit conversions.

Originally developed as a Python desktop calculator, CalcForge has evolved into a cross-platform application available on web, Windows, and Android.

The long-term goal is to create a calculator useful enough to replace my everyday calculator, while gaining hands-on experience with software architecture, testing, APIs, frontend development, databases, version control, and deployment.

## Application Access

- **Web Application:** [Launch CalcForge](https://calcforge-app.vercel.app/)
- **Windows Application:** [GitHub Releases](https://github.com/Hathaull/python-calculator/releases)
- **Android Application:** [GitHub Releases](https://github.com/Hathaull/python-calculator/releases)
- **Backend API:** [FastAPI Documentation](https://calcforge-api.onrender.com/docs)

### Installation

**Windows:** Download the Windows ZIP file from GitHub Releases, extract the entire folder, and launch `CalcForge.exe`.

**Android:** Download the APK from GitHub Releases and install it on an Android device. Installation from external sources may need to be enabled.

**Web:** Open the deployed application in a desktop browser. No installation is required.

### Hosting Notice

The web and Android applications use Render's free hosting tier. After 15 minutes of inactivity, the backend may enter a suspended state. The first calculation may take approximately 60 seconds while the server starts up. Subsequent requests should respond normally.

The Windows desktop application runs locally and is unaffected by this limitation.

## Features

### Core Calculator

- Basic arithmetic operations: addition, subtraction, multiplication, and division.
- Decimal and negative number support.
- Order of operations (BEDMAS) and parentheses.
- Custom mathematical expression parser and evaluator.
- Scientific functions such as square roots, logarithms, exponents, and trigonometry.
- Calculation history with the ability to recall and clear previous calculations.

### Statistics and Aggregation

- Calculate count, sum, mean, median, minimum, and maximum.
- Calculate population variance and standard deviation.
- Enter multiple values for aggregation.

### Utility Tools

- Date difference calculator.
- Calculate dates relative to a starting date.
- Academic grade calculator for determining weighted averages and required assessment scores.
- GPA calculator using a 4.33 grading scale.
- Currency converter using external exchange-rate data.
- Unit conversions for length, area, volume, weight, temperature, speed, pressure, and power.

### User Experience

- Minimalistic, polished interface.
- Consistent forest-green styling across platforms.
- Standard and scientific calculator modes.
- Persistent local calculation history.
- Intuitive navigation between calculator modes and utility tools.
- Touch-friendly native Android interface.

### Platform Comparison

| Feature | Web | Windows | Android |
|---|---|---|---|
| Standard Calculator | Yes | Yes | Yes |
| Scientific Calculator | Yes | Yes | Yes |
| Calculation History | Yes | Yes | Yes |
| Unit and Currency Conversion | Yes | No | No |
| Grades and GPA | Yes | No | No |
| Date Calculations | Yes | No | No |
| Statistics | Yes | No | No |
| Offline Calculations | No | Yes | No |

The web application is currently optimized for desktop browsers. Android users can use the dedicated mobile application.

## Development Roadmap

| Version | Milestone | Description | Status |
|---|---|---|---|
| v0.1.0 | Desktop Calculator | Build a functional Python calculator with CustomTkinter, basic arithmetic, error handling, and a clean interface. | Complete |
| v0.2.0 | Automated Testing | Introduce pytest, unit testing, edge cases, and regression testing. | Complete |
| v0.3.0 | Expression Evaluation | Implement BEDMAS, parentheses, operator precedence, and mathematical expression parsing. | Complete |
| v0.4.0 | FastAPI Backend and React Web Application | Expose the Python calculation engine through a REST API to a React and TypeScript web interface. | Complete |
| v0.5.0 | Scientific Calculator and Result Formatting | Implement exponents, trigonometry, logarithms, square roots, and numerical result formatting. | Complete |
| v0.6.0 | Calculation History | Store, display, recall, and clear previous calculations using local persistent storage. | Complete |
| v0.7.0 | Practical Utilities and External APIs | Implement statistical calculations, academic grade tools, date calculations, unit conversions, and currency conversion. | Complete |
| v0.8.0 | Mobile Application | Develop a native mobile calculator using React Native and Expo. | Complete |
| v1.0.0 | Production Release | Deploy the web and backend applications, package Windows and Android applications, configure CI, and finalize documentation. | Complete |

## Technology Stack

### Backend

- **Python 3.12** — Core calculation engine
- **FastAPI** — REST API
- **Pydantic** — API request validation
- **Pytest** — Automated testing
- **Frankfurter API** — Currency exchange-rate data

### Web Application

- **React + TypeScript** — Web frontend
- **Vite** — Frontend development and build tooling
- **Tailwind CSS** — Styling
- **React Router** — Client-side navigation
- **localStorage** — Persistent calculation history

### Desktop Application

- **CustomTkinter** — Desktop GUI
- **SQLite** — Persistent calculation history
- **PyInstaller** — Windows application packaging

### Mobile Application

- **React Native + TypeScript** — Native mobile interface
- **Expo** — Mobile development tooling
- **AsyncStorage** — Persistent calculation history
- **Expo Application Services (EAS)** — Android application builds

### Deployment and Development Tools

- **Render** — FastAPI backend hosting
- **Vercel** — React web application hosting
- **GitHub Actions** — Continuous integration
- **GitHub Releases** — Application distribution
- **Git & GitHub** — Version control

## Application Architecture

The web and mobile applications communicate with a shared FastAPI backend through HTTP requests. The backend processes calculations using the Python calculation engine and returns JSON responses.

The desktop application uses the Python calculation engine directly, allowing it to operate independently without an internet connection or running backend server.

Each platform maintains its own local calculation history.

```text
React Web Application (Vercel)
              |
              | HTTPS / REST API
              v
       FastAPI Backend (Render)
              ^
              | HTTPS / REST API
              |
React Native Application (Android)


Python Desktop Application (Windows)
              |
              v
      Local Calculation Engine
              |
              v
            SQLite
```

## Project Structure

```text
python-calculator/
├── .github/
│   └── workflows/
│       └── ci.yml              # Continuous integration
│
├── docs/                       # Planning and version requirements
│
├── backend/
│   ├── src/
│   │   ├── calculator/         # Core Python calculator package
│   │   │   ├── assets/         # Desktop application assets
│   │   │   ├── evaluator.py    # Arithmetic and scientific functions
│   │   │   ├── parser.py       # Expression parsing and BEDMAS
│   │   │   ├── gui.py          # CustomTkinter desktop interface
│   │   │   ├── db.py           # SQLite calculation history
│   │   │   └── main.py         # Desktop application entry point
│   │   ├── api.py              # FastAPI REST endpoints
│   │   ├── launch_calcforge.py # Desktop packaging entry point
│   │   └── CalcForge.spec      # PyInstaller configuration
│   ├── tests/                  # Automated pytest tests
│   └── requirements-api.txt   # Backend deployment dependencies
│
├── frontend/                   # React + TypeScript web application
│   ├── public/                 # Static assets
│   ├── src/                   # Frontend components and utilities
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   └── vercel.json             # Production routing configuration
│
├── mobile/                     # React Native mobile application
│   ├── assets/                 # Mobile application icons
│   ├── components/             # Mobile interface components
│   ├── App.tsx
│   ├── app.json                # Expo application configuration
│   ├── eas.json                # Android build configuration
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

The Python virtual environment, local environment variables, generated databases, and build artifacts are excluded from version control.

## Getting Started

### Prerequisites

- Python 3.12
- Node.js and npm
- Git
- Expo Go (optional, for mobile development)

### Local Setup

**1. Clone the repository**

```bash
git clone https://github.com/Hathaull/python-calculator.git
cd python-calculator
```

**2. Create and activate a Python virtual environment**

Windows (PowerShell):

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

**3. Install Python dependencies**

```powershell
python -m pip install -r backend/requirements-api.txt
python -m pip install customtkinter pillow pytest
```

## Running the Desktop Application

From the project root, with the Python virtual environment activated:

```powershell
cd backend
$env:PYTHONPATH="src"
python -m calculator.main
```

This launches the CustomTkinter desktop calculator.

The desktop application does not require the FastAPI backend to be running.

## Running the Web Application

The web application requires both the FastAPI backend and React frontend to be running when using a local backend.

**1. Start the FastAPI backend**

From the project root, with the Python virtual environment activated:

```powershell
cd backend
$env:PYTHONPATH="src"
fastapi dev src/api.py
```

The backend runs at `http://127.0.0.1:8000` by default.

Interactive API documentation is available at `http://127.0.0.1:8000/docs`.

**2. Configure the frontend environment**

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

**3. Start the React frontend**

Open a second terminal from the project root:

```bash
cd frontend
npm ci
npm run dev
```

Open the local URL displayed by Vite in your browser, typically `http://localhost:5173`.

Alternatively, the deployed backend can be used by setting `VITE_API_URL` to `https://calcforge-api.onrender.com`.

## Running the Mobile Application

**1. Configure the mobile environment**

Create a `.env` file inside the `mobile` directory:

```env
EXPO_PUBLIC_API_URL=https://calcforge-api.onrender.com
```

**2. Install dependencies and start Expo**

From the project root:

```bash
cd mobile
npm ci
npx expo start
```

Scan the generated QR code using Expo Go on an Android device.

For local backend development, replace the API URL with the development computer's local network address and ensure the backend is accessible over the local network.

## Running Automated Tests

From the project root, with the Python virtual environment activated:

```powershell
cd backend
$env:PYTHONPATH="src"
python -m pytest tests/test_parser.py tests/test_evaluator.py tests/test_utilities.py -v
```

The automated unit tests cover mathematical operations, expression parsing, scientific calculations, and calculator utilities.

## Continuous Integration and Deployment

CalcForge uses GitHub Actions to automate testing and build validation.

The CI workflow contains three independent jobs:

| Job | Description |
|---|---|
| Python Unit Tests | Runs automated pytest tests for the parser, evaluator, and utilities. |
| React Web Build | Installs frontend dependencies and validates the production build. |
| React Native Type Check | Installs mobile dependencies and checks TypeScript for errors. |

The workflow runs automatically on pushes and pull requests and supports manual execution through GitHub Actions.

The backend and web applications are deployed through Render and Vercel, respectively, with automatic deployments connected to the GitHub repository.

Windows executables are packaged using PyInstaller, while Android APKs are built using Expo Application Services.

## Notes

- Keep the FastAPI backend running when using the web or mobile application with a local API configuration.
- The desktop application uses SQLite and does not require a separate database server.
- Environment variables and generated application files should not be committed to Git.
- The desktop, web, and mobile applications reuse the same Python calculation engine.
- Calculator utilities are currently exclusive to the web application.

## Development Approach

This project emphasizes independent software development and incremental improvement.

Each milestone focuses on understanding the underlying engineering concepts, including requirements gathering, modular design, debugging, testing, refactoring, documentation, and maintaining a clean Git history.

The calculator intentionally started small and evolved into a more sophisticated cross-platform application as new concepts and technologies were introduced.

Version-specific requirements and acceptance criteria are documented in the `docs` directory, with Git tags marking major development milestones.

## Project Status

**Current stage: v1.0.0 — Production Release**

CalcForge has evolved from a basic Python desktop calculator into a cross-platform application supporting web, Windows, and Android.

The project includes a custom mathematical expression parser, scientific calculation functionality, persistent calculation history, practical calculator utilities, automated unit tests, cloud deployment, application packaging, and continuous integration.

The initial production release represents the completion of the original development roadmap. Future improvements may include additional mobile utilities, responsive web layouts, expanded mathematical functionality, and improved application performance.