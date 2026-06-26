# Migration Analysis Report: React Native & NativeWind Migration

This report details the current status and necessary modifications for migrating the `bus-ticketing-react-native` codebase's components to React Native with NativeWind.

---

## 1. TypeScript Validation Summary (`tsc --noEmit`)

Running type checking on the codebase reveals **192 typescript errors** (compiled in the task log). These errors fall into four primary categories:

### A. Missing `className` Typings for React Native Elements
Native elements (like `View`, `Text`, `TouchableOpacity`, `TextInput`) do not natively accept a `className` prop in React Native type definitions, causing errors like:
```
error TS2769: No overload matches this call.
  Property 'className' does not exist on type 'IntrinsicAttributes & IntrinsicClassAttributes<View> & Readonly<ViewProps>'.
```
* **Resolution**: Create a `nativewind-env.d.ts` file in the root of the project containing:
  ```typescript
  /// <reference types="nativewind/types" />
  ```
  This instructs TypeScript to extend the React Native component type definitions to support NativeWind's class attributes.

### B. Web-specific Routing and Libraries
Several components import modules that do not exist or are not supported in React Native:
* `react-router-dom`: Used in `Navbar.tsx` and `AdminSidebar.tsx`. Throws `"Cannot find module 'react-router-dom'"`.
  * **Resolution**: Replace with `expo-router` routing hooks and components (`useRouter`, `usePathname`, `Link`).
* `react-hot-toast`: Used in `useSeatSocket.ts`. Throws `"Cannot find module 'react-hot-toast'"`.
  * **Resolution**: Replace with `react-native-toast-message` or React Native's `Alert` API.
* `lucide-react`: Used in `ErrorState.tsx`, `BookingStepper.tsx`, `SeatMap.tsx`, `TripCard.tsx`, `Navbar.tsx`, and `AdminSidebar.tsx`. Throws `"Cannot find module 'lucide-react'"`.
  * **Resolution**: Replace all imports with `lucide-react-native` (which is already installed in `package.json`).

### C. Web Style Attributes on React Native Styles
`Navbar.tsx` passes web styles to `StyleProp<ViewStyle>` causing errors like:
```
error TS2353: Object literal may only specify known properties, and 'color' does not exist in type 'ViewStyle'.
error TS2322: Type '{ padding: "8px"; minWidth: "auto"; ... }' is not assignable to type 'StyleProp<ViewStyle>'.
  Type '"8px"' is not assignable to type 'DimensionValue | undefined'.
```
* **Resolution**: Fully replace inline `style` objects with NativeWind `className` utilities. React Native styles must use numeric dimensions (e.g., `8` instead of `"8px"`) and use native properties like `backgroundColor` instead of `background`.

### D. Web Environment Variables
`useSeatSocket.ts` references `import.meta.env.VITE_API_URL` which throws:
```
error TS2339: Property 'env' does not exist on type 'ImportMeta'.
```
* **Resolution**: Replace with `process.env.EXPO_PUBLIC_API_URL` to access environment variables in Expo.

---

## 2. Component Migration Specifications

### A. `src/components/ui/Select.tsx`
* **Current State**: A pure web component wrapping a native HTML `<select>` element inside a `<label>` with `<small>` for errors.
* **Migration Requirements**:
  1. **Remove Web Imports & Types**: Remove `SelectHTMLAttributes` and `HTMLSelectElement`.
  2. **Import Native Components**: Import `View`, `Text`, `TouchableOpacity` (or `Pressable`), `Modal`, and `FlatList` from `react-native`.
  3. **Manually Define `SelectProps`**:
     ```typescript
     type SelectOption = { label: string; value: string | number }
     type SelectProps = {
       label: string
       selectedValue?: string | number
       onValueChange?: (value: string | number) => void
       options: SelectOption[]
       error?: string
       placeholder?: string
       className?: string
     }
     ```
  4. **Structure Changes**:
     * Replace `<label>` wrapper with `<View className={`mb-4 ${className}`}>`.
     * Replace `<span>{label}</span>` with `<Text className="text-sm font-medium text-gray-700 mb-1">{label}</Text>`.
     * Replace `<select>` element. Since React Native has no native dropdown picker element, build a custom select box:
       * A `TouchableOpacity` representing the select field trigger, showing the currently selected option's label (or `placeholder`).
       * A `Modal` that is visible when the select field is pressed.
       * A `FlatList` inside the `Modal` displaying all options as selectables.
       * A `TouchableOpacity` inside the `FlatList` rendering item text. Clicking an option calls `onValueChange` and closes the modal.
     * Replace `<small className="field-error">{error}</small>` with `{error ? <Text className="text-xs text-red-500 mt-1">{error}</Text> : null}`.

---

### B. `src/components/ui/Badge.tsx`
* **Current State**: A simple web component rendering a `<span>` with web classes `badge` and `badge-${tone}`.
* **Migration Requirements**:
  1. **Import Native Components**: Import `View` and `Text` from `react-native`.
  2. **Replace Web Tags**: Change `<span>` to `<View>` containing a `<Text>` element. (This preserves padding and border-radius rendering across Android and iOS).
  3. **Map Tones to Tailwind**: Map the `tone` prop (neutral, success, danger, warning, etc.) to specific Tailwind colors:
     ```typescript
     const toneStyles = {
       success: { container: 'bg-green-100', text: 'text-green-800' },
       danger: { container: 'bg-red-100', text: 'text-red-800' },
       warning: { container: 'bg-yellow-100', text: 'text-yellow-800' },
       info: { container: 'bg-blue-100', text: 'text-blue-800' },
       neutral: { container: 'bg-gray-100', text: 'text-gray-800' }
     }
     ```
  4. **Implement Tailwind Classes**:
     * Outer `<View>`: `px-2.5 py-1 rounded-full self-start items-center justify-center ${toneStyles[tone]?.container || toneStyles.neutral.container}`.
     * Inner `<Text>`: `text-xs font-semibold ${toneStyles[tone]?.text || toneStyles.neutral.text}`.

---

### C. `src/components/ui/EmptyState.tsx`
* **Current State**: Web component rendering a `div` wrapper, `h2` title, and `p` child content.
* **Migration Requirements**:
  1. **Import Native Components**: Import `View` and `Text` from `react-native`.
  2. **Replace Web Tags**:
     * Replace `div` with `View`.
     * Replace `h2` with `Text`.
     * Replace `p` with `Text`.
  3. **Map to NativeWind Styling**:
     * Container: `flex-1 items-center justify-center p-6 bg-gray-50` (or dynamic layout classes depending on context).
     * Title: `text-lg font-bold text-gray-800 mb-1`.
     * Children: `text-sm text-gray-500 text-center`.

---

### D. `src/components/ui/Spinner.tsx`
* **Current State**: Web component rendering a `div` with web classes, a custom CSS `spinner` span, and a label `span`.
* **Migration Requirements**:
  1. **Import Native Components**: Import `View`, `Text`, and `ActivityIndicator` from `react-native`.
  2. **Replace Spinner Element**: Replace `<span className="spinner" />` with `<ActivityIndicator size="small" color="#0f766e" />` (using the application's primary teal color).
  3. **Replace Layout Tags**:
     * Replace the wrapper `div` with `<View className="flex-row items-center justify-center space-x-2 p-4">`.
     * Replace the label `span` with `<Text className="text-sm font-medium text-gray-600">{label}</Text>`.

---

### E. Layout Components (`src/components/layout/`)

#### 1. `Navbar.tsx`
* **Current State**: Web navigation bar featuring sticky/fixed layout positioning, React Router navigation links (`Link`, `NavLink`), web CSS styles, raw HTML tags, and inline web-only gradients and shadows.
* **Migration Requirements**:
  1. **Update Navigation Hook**: Change `useNavigate` from `react-router-dom` to `useRouter` from `expo-router`. Replace `<Link>` and `<NavLink>` with Expo Router's `<Link>` or programmatically navigate with `router.push()`.
  2. **Replace Icons**: Change `lucide-react` import to `lucide-react-native`.
  3. **Eliminate Web Styling & Injected Styles**: Remove the `<style>` block and all inline `style` objects. Replace them with NativeWind styling.
     * Container: `absolute top-4 left-4 right-4 z-50 flex-row items-center justify-between bg-white/80 p-3 rounded-2xl border border-white/60 shadow-md` (use `backdrop-blur` if supported, or transparent styling).
     * Brand: A `TouchableOpacity` calling `router.push('/')` containing the logo icon and text.
     * Brand Icon background: Replace linear-gradient string with `bg-teal-700` or import `expo-linear-gradient`.
     * Navigation menu: Replace `NavLink` items with `TouchableOpacity` elements using dynamic styling:
       ```typescript
       const isActive = pathname === targetPath;
       // apply classes: `flex-row items-center space-x-1.5 px-3 py-2 rounded-xl`
       // active state: `bg-white text-teal-700 shadow-sm`
       // inactive state: `text-gray-500`
       ```
  4. **Avatar Image**: Replace `<img>` with standard React Native `<Image>` (or `expo-image`'s `<Image>`) using Tailwind size utility `w-9 h-9 rounded-full`.
  5. **Header Redundancy Check**: Note that React Native apps typically use a bottom tab bar layout (as seen in `(tabs)/_layout.tsx`) and native headers. A top floating navbar is a web-centric pattern. If this navbar is intended for mobile screens, it should be adjusted to act as a custom header rather than a fixed global navigation bar.

#### 2. `AdminSidebar.tsx`
* **Current State**: A vertical layout sidebar for desktop admin panels, complete with folding menu categories, React Router hooks, collapsible layout state, and custom CSS classes.
* **Migration Requirements**:
  1. **Replace React Router Hooks**:
     * Replace `useLocation().pathname` with `usePathname()` from `expo-router`.
     * Replace `useNavigate()` with `useRouter()` from `expo-router`.
     * Replace `<Link>` and `<NavLink>` with `<TouchableOpacity>` calling `router.push()`.
  2. **Replace Web Tags**:
     * Change `<aside>` wrapper to a `<View>` or a scrollable `<ScrollView>` component.
     * Change `<nav>` to `<View>`.
     * Change `<button>` to `<TouchableOpacity>` or `<Pressable>`.
     * Change `<span>` and `<Circle>` references to text/native components.
  3. **Rewrite Styling with NativeWind**:
     * Main sidebar container: `h-full bg-slate-900 border-r border-slate-800 ${collapsed ? 'w-20' : 'w-64'} transition-all`.
     * Menu groups and submenu items: Vertically aligned `View` containers with hover/active states mapped to NativeWind classes (`bg-slate-800` when active).
     * Toggle buttons: Positioned at the header/footer of the container using standard flexbox utilities (`flex-col justify-between`).

#### 3. `Footer.tsx`
* **Current State**: Injects `<footer>` and `<span>` elements with a custom web `app-footer` class.
* **Migration Requirements**:
  1. **Import Native Components**: Import `View` and `Text` from `react-native`.
  2. **Replace HTML Tags**: Wrap the text content inside `<View className="bg-gray-100 p-6 items-center border-t border-gray-200">` and render each text line using `<Text className="text-xs text-gray-500 text-center mb-1">`.
