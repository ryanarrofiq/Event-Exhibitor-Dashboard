# Copilot Instructions for Event Exhibitor Dashboard

## Project Overview
This is a React-based Event Exhibitor Dashboard. The project is set up with Vite, TypeScript, Tailwind CSS, and Redux Toolkit.

## Design & UI
- **Source of Truth**: The `design/` folder contains the UI mockups.
- **Responsiveness**: Designs include both desktop and mobile versions (e.g., `[mobile] ...`). Ensure components are responsive and match both viewports.
- **File Naming**: Match component names to the design files where appropriate (e.g., `LoginAccess`, `ReportSummary`, `StaffDashboard`).

## Tech Stack
- **Framework**: React (Vite + TypeScript)
- **Styling**: Tailwind CSS
- **State Management**: Redux Toolkit
- **Routing**: React Router DOM
- **Icons**: Lucide React

## Project Structure
- `src/layouts`: Contains `MainLayout` (Sidebar + Header) and `AuthLayout`.
- `src/pages`: Contains page components matching the design files.
- `src/features`: Redux slices (e.g., `authSlice`).
- `src/store`: Redux store configuration and typed hooks.
- `src/components/ui`: Reusable UI components.

## Development Workflow
1.  **Analyze Design**: Before generating code for a view, analyze the corresponding PNG in `design/` to understand the layout and components.
2.  **Component Structure**: Break down designs into reusable components.
3.  **State**: Use Redux for global state (auth, user data) and local state for UI interactions.
4.  **Routing**: Add new routes in `App.tsx` and update `MainLayout` navigation if necessary.

## Conventions
- **Code Style**: Follow standard React best practices (Functional components, Hooks).
- **Typing**: Use TypeScript interfaces for props and state.
- **Styling**: Use Tailwind utility classes. Avoid custom CSS unless necessary.
- **Comments**: Document complex logic, especially if inferring business logic from visual designs.
