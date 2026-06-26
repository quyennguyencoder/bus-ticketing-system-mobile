# Context - Bus Ticketing React Native Migration

## Overview
We are tasked with migrating web UI components and pages from a React/Tailwind/HTML implementation to a React Native mobile implementation using NativeWind and lucide-react-native.

## Target Directories
- `src/components/ui/` (Badge, Select, EmptyState, Spinner, etc.)
- `src/components/booking/` (BookingStepper, BookingSummary, RouteStopSelect, SeatMap, TripCard)
- `src/components/layout/` (AdminSidebar, Footer, Navbar)
- `src/app/` (login.tsx, register.tsx, search.tsx, checkout.tsx, (tabs)/..., trip/[id].tsx)

## Constraints
- Do not write code directly from the orchestrator.
- Maintain Zustand and Axios store / logic unmodified.
- No HTML tags (`div`, `span`, `button`, `input`, etc.) should remain in migrated files.
- Replace `lucide-react` with `lucide-react-native`.
- Ensure TypeScript passes (`npx tsc --noEmit`).
