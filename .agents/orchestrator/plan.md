# Plan - Bus Ticketing React Native Migration

## Phase 1: Assessment & Exploration
- Spawn an Explorer to locate the web source code, check the git history, search for component usages, and check existing types/styles.
- Create global `PROJECT.md` indexing the milestones and interface contracts.

## Phase 2: Component Migration
- Migrate components in `src/components/ui/` and `src/components/booking/` (Badge, Select, EmptyState, Spinner, BookingStepper, BookingSummary, RouteStopSelect, SeatMap, TripCard).
- Verify each component compiles and does not contain web tags.

## Phase 3: Page & Layout Migration
- Migrate pages in `src/app/` (login, register, search, checkout, trip/[id], tabs/index, tabs/orders, tabs/profile).
- Check if layout components (`Navbar`, `Footer`, `AdminSidebar`) are used in the app and migrate them or clean up their references if they are web-only artifacts.

## Phase 4: TypeScript and Integrity Verification
- Run `npx tsc --noEmit` via workers/reviewers to verify types.
- Check that all HTML tags and `lucide-react` imports are completely eliminated.
- Audit the final implementation using a Forensic Auditor.
