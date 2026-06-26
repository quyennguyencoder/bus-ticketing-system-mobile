# Migration Changes Summary

Below is a detailed summary of the React Native component migration of the `bus-ticketing-react-native` codebase.

## 1. Environment Declaration
- **Created file**: `nativewind-env.d.ts` at the project root.
- **Content**: Included reference directive for NativeWind types and wildcard module declaration for CSS files:
  ```typescript
  /// <reference types="nativewind/types" />
  declare module "*.css";
  ```
  *Rationale*: Prevented TS2882 compile errors when importing global css files like `import '../global.css';`.

## 2. UI Components Migration (`src/components/ui/`)
- **Badge.tsx**:
  - Replaced HTML `span` with React Native `View` and `Text` components.
  - Implemented tailwind tone styling for `success` (teal/emerald), `danger` (rose), `warning` (amber), `info` (sky), and `neutral` (slate).
  - Dynamically wrapped text-only children in `Text` to guarantee native safety.
- **Select.tsx**:
  - Replaced `<select>` web element with a custom picker using `TouchableOpacity`, `Modal`, `FlatList`, and `Text`.
  - Added option selection list, backdrop click handler, and visual validation state indicators.
- **EmptyState.tsx**:
  - Converted `div` to `View`, `h2` and `p` to `Text`.
  - Scaled styles and padding to fit mobile viewport heights nicely.
- **ErrorState.tsx**:
  - Converted `div` to `View`, `h2` and `p` to `Text`.
  - Migrated `AlertTriangle` icon import from `lucide-react` to `lucide-react-native`.
- **Spinner.tsx**:
  - Converted wrapper `div` to `View`, inner spinner to `ActivityIndicator` (size="small", color="#0f766e").
  - Replaced text `span` with `Text`.

## 3. Booking Components Migration (`src/components/booking/`)
- **BookingStepper.tsx**:
  - Replaced HTML `nav`, `div`, and `span` tags with native `View` and `Text` components.
  - Converted string-based web styles (like `20px` border-radius or `1px solid`) into valid numeric React Native styling attributes.
  - Updated `ChevronRight` import to `lucide-react-native`.
- **BookingSummary.tsx**:
  - Replaced `aside`, `h2`, `div`, `span`, and `strong` tags with native `View` and `Text` components.
  - Rewrote inline styling structures as NativeWind classes or native style objects.
- **RouteStopSelect.tsx**:
  - Converted custom option render logic from HTML `<option>` tags to pass an array of `{ label: string, value: string }` options to the new `Select` component.
  - Updated the event handler to accept the selected ID directly instead of using a web `event.target.value` reader.
- **SeatMap.tsx**:
  - Replaced HTML `button`, `div`, and `span` elements with `TouchableOpacity`, `View`, and `Text`.
  - Designed custom native bus seats with top-rounded borders and visible headrest overlays.
  - Managed seat state color schemes using NativeWind classes (available, selected, sold, holding).
  - Designed deck tab switcher utilizing standard NativeWind toggled layout.
  - Updated `Compass` import to `lucide-react-native` and deleted the web `<style>` blocks.
- **TripCard.tsx**:
  - Replaced HTML `article`, `div`, `h3`, `span`, and `strong` elements with native layout components (`View`, `Text`).
  - Swapped out web click handler with native `onPress`.
  - Updated all icon imports (`ArrowRight`, `Armchair`, `BusFront`, `Clock`) to `lucide-react-native`.

## 4. Unused Layout Components (`src/components/layout/`)
- **Navbar.tsx**, **Footer.tsx**, **AdminSidebar.tsx**:
  - Cleaned all HTML elements, `lucide-react` imports, and `react-router-dom` links.
  - Exported standard React Native placeholder components rendering native `View` and `Text` to ensure flawless compilation and compatibility with page layout structure.

## 5. Hook Migration (`src/hooks/`)
- **useSeatSocket.ts**:
  - Replaced import of `react-hot-toast` with React Native's built-in `Alert` module.
  - Changed toast notifications to `Alert.alert('Thành công', ...)` / `Alert.alert('Thất bại', ...)` to notify user about seat hold status.
  - Updated configuration variable reference from `import.meta.env.VITE_API_URL` to Expo-compatible `process.env.EXPO_PUBLIC_API_URL`.

## 6. Verification Results
- **TypeScript compile check**: `npx tsc --noEmit` returned **0 compilation errors**.
- **Web elements check**: Scanned codebase to ensure no remaining HTML tags (`div`, `span`, `button`, `input`) or imports from `lucide-react` exist in `src/components` or `src/app`. Check completed successfully with **0 violations found**.
