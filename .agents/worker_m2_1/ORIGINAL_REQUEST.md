## 2026-06-23T08:59:45Z
You are a React Native and NativeWind worker. Your working directory is D:\dev\projects\bus-ticketing-react-native\.agents\worker_m2_1.
Your task is to implement the React Native component migration of the bus-ticketing-react-native codebase located at D:\dev\projects\bus-ticketing-react-native.

Please perform the following changes:
1. Create `nativewind-env.d.ts` at the project root with the content:
```typescript
/// <reference types="nativewind/types" />
```
2. Migrate `src/components/ui/Badge.tsx`: Convert HTML `span` and web classes to React Native `View` and `Text` with Tailwind classes. Implement tone styles for 'success', 'danger', 'warning', 'info', and 'neutral'.
3. Migrate `src/components/ui/Select.tsx`: Convert from web-specific `<select>` element to a custom React Native picker component using `TouchableOpacity`, `Modal`, `FlatList` (or simple scroll), and `Text`.
4. Migrate `src/components/ui/EmptyState.tsx`: Convert `div` to `View`, `h2` and `p` to `Text` with standard tailwind styling.
5. Migrate `src/components/ui/ErrorState.tsx`: Convert `div` to `View`, `h2`/`p` to `Text`. Replace import from 'lucide-react' with 'lucide-react-native'.
6. Migrate `src/components/ui/Spinner.tsx`: Convert `div` to `View`, replace custom CSS spinner with React Native's `ActivityIndicator` (size="small", color="#0f766e").
7. Migrate `src/components/booking/BookingStepper.tsx`: Replace HTML elements (`nav`, `div`, `span`) with React Native views and texts. Map all inline style objects to valid React Native style objects or NativeWind classes (change string units to numeric, replace flex/gap styles, update ChevronRight import to 'lucide-react-native').
8. Migrate `src/components/booking/BookingSummary.tsx`: Replace HTML elements (`aside`, `h2`, `div`, `span`, `strong`) with native views and texts. Replace inline styles with NativeWind classes.
9. Migrate `src/components/booking/RouteStopSelect.tsx`: Convert the render logic from `<option>` elements to use the newly migrated `Select` component, passing options as an array of objects `{ label: string, value: string }` and updating the `onChange` event handler to receive the selected value directly.
10. Migrate `src/components/booking/SeatMap.tsx`: Replace HTML tags (`button`, `div`, `span`) with `TouchableOpacity` and `View`/`Text`. Replace CSS Grid / flex / custom styles with Native-compatible layout (e.g. map rows to `<View className="flex-row justify-between mb-3">`). Remove `<style>` blocks and custom web-hover classes. Update `Compass` import to 'lucide-react-native'.
11. Migrate `src/components/booking/TripCard.tsx`: Replace HTML tags (`article`, `div`, `h3`, `span`, `strong`) with native views and texts. Replace web class names and inline styles with NativeWind. Update lucide imports to 'lucide-react-native'.
12. Migrate `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`, and `src/components/layout/AdminSidebar.tsx`: Since these layouts are unused in the active page screens, migrate them to simple React Native placeholders to prevent typescript compilation errors and clear any HTML tags. For example, export standard React Native components that render simple Views and Texts.
13. Update `src/hooks/useSeatSocket.ts`: Replace import of `react-hot-toast` with standard `Alert` from `react-native` (or just remove the toast if preferred, using Alert.alert for hold-result alerts is recommended). Replace `import.meta.env.VITE_API_URL` with `process.env.EXPO_PUBLIC_API_URL`.

Verify your work:
- Run `npx tsc --noEmit` to ensure there are no TypeScript errors.
- Ensure that no files in `src/components` or `src/app` contain HTML tags (`div`, `span`, `button`, `input`) or import from 'lucide-react'.
Write a summary of your changes in D:\dev\projects\bus-ticketing-react-native\.agents\worker_m2_1\changes.md and a handoff report in D:\dev\projects\bus-ticketing-react-native\.agents\worker_m2_1\handoff.md.

MANDATORY INTEGRITY WARNING:
DO NOT CHEAT. All implementations must be genuine. DO NOT hardcode test results, create dummy/facade implementations, or circumvent the intended task. A Forensic Auditor will independently verify your work. Integrity violations WILL be detected and your work WILL be rejected.
