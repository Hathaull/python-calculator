# Python Calculator — v0.4 Requirements

## Functional Overview

Version 0.4 converts the existing Python calculator into a web application using React, TypeScript, Vite, Tailwind CSS, and FastAPI.

The web application shall reuse the existing Python parser and preserve all v0.3 functionality.

## Functional Requirements

### FR-08: Web Calculator Interface

- The calculator shall provide a web interface built with React, TypeScript, and Tailwind CSS.
- The interface shall support calculator buttons, input display, clear, backspace, and error messages.
- The interface shall be designed for desktop web browsers.

**Acceptance Criteria:**
- Users can enter and edit expressions through the web interface.
- All v0.3 calculator features remain accessible.
- The interface functions correctly in a desktop web browser.

### FR-09: Backend API

- The backend shall use FastAPI to expose a `POST /calculate` endpoint.
- The endpoint shall accept mathematical expressions as JSON.
- The backend shall reuse the existing Python parser without rewriting its logic.
- Invalid requests and expressions shall be handled without crashing.

**Acceptance Criteria:**
- Sending `{"expression": "3 + 5 * 2"}` returns a result of `13`.
- Invalid expressions return an appropriate error message.
- The endpoint can be tested through FastAPI's `/docs` interface.

### FR-10: Frontend-Backend Integration

- The React frontend shall communicate with FastAPI using `fetch()`.
- Calculations shall be processed by the backend and returned as JSON.
- Results and errors shall be displayed without reloading the webpage.

**Acceptance Criteria:**
- Entering `3 + 5 * 2 =` displays `13`.
- Entering `10 / (5 - 5) =` displays `Cannot divide by zero`.
- Multiple calculations can be performed without refreshing the page.

---

## Running the Application

From the project root, with the required dependencies installed:

- Start the FastAPI backend using its development server.
- Start the React frontend using `npm run dev`.
- Open the local web application in a browser.

## Release Condition

All functional requirements (FR-08 through FR-10) must pass verification, existing Python tests must continue passing, and the web calculator must operate correctly before v0.4 is considered complete.

**Status:** Completed

**Release tag:** `v0.4.0`