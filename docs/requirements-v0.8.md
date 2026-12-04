# CalcForge v0.8 — Mobile Application

## Overview

Extend CalcForge to mobile devices using React Native and Expo, providing standard and scientific calculation modes with persistent local calculation history.

## Functional Requirements

- FR29: Provide a native mobile calculator interface using React Native.
- FR30: Support standard and scientific calculation modes.
- FR31: Provide a touch-friendly keypad and responsive mobile layout.
- FR32: Integrate with the existing FastAPI backend for calculations.
- FR33: Store calculation history locally using AsyncStorage.
- FR34: Allow users to view, reuse, and clear previous calculations.
- FR35: Validate user inputs and display calculation results and error messages.
- FR36: Maintain consistent styling and functionality with the existing calculator interfaces.

## Acceptance Criteria

- [x] Mobile application runs successfully on Android.
- [x] Standard calculations produce correct results.
- [x] Scientific calculations produce correct results.
- [x] Touch-based keypad inputs work correctly.
- [x] Mobile application communicates with the FastAPI backend.
- [x] Calculation history persists after restarting the application.
- [x] Previous results can be reused.
- [x] Calculation history can be cleared.
- [x] Invalid inputs are handled correctly.
- [x] Users can switch between standard and scientific modes.

## Release Condition

v0.8 is complete when the mobile calculator is implemented and all acceptance criteria pass on Android.

**Status:** Completed

**Release tag:** `v0.8.0`