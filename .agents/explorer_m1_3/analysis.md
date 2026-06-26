# Codebase Audit: Web Tags, Inline Styles, and Lucide-React Imports

This analysis report provides a detailed catalog of web tags, inline web-only styles, and `lucide-react` imports that need to be migrated in `src/components/booking/` and the application router files under `src/app/`.

---

## Executive Summary

Across the audited files, we found:
1. **Lucide-React Imports**: Multiple imports of icons from `lucide-react` (rather than `lucide-react-native`).
2. **Web HTML Tags**: Broad usage of web-only tags (`nav`, `div`, `span`, `aside`, `h2`, `h3`, `strong`, `button`, `article`, `option`, `style`).
3. **Web Inline CSS**: Heavy reliance on web-specific CSS properties and values (e.g., `display: 'flex'`, `display: 'inline-flex'`, `display: 'grid'`, `gridTemplateColumns`, CSS animations, shorthand padding/margins/borders, string representations of numerical measurements with `'px'`, numeric `fontWeight`, and `cursor: 'pointer'`).
4. **Web Event Handlers**: Form select usage relying on synthetic browser events (`event.target.value`).
5. **Global CSS**: Layout files importing standard Tailwind global CSS which requires configuration/migration to NativeWind.

---

## Detailed File Analysis

### 1. `src/components/booking/BookingStepper.tsx`

This stepper component tracks user progress through seat selection, pickup selection, and checkout. It is implemented entirely using web tags and inline CSS.

* **Lucide Imports**:
  * Line 1: `import { ChevronRight } from 'lucide-react'` (needs to be `lucide-react-native`)

* **Web Tags**:
  * `<nav>` (Lines 11, 54)
  * `<div>` (Lines 27, 51)
  * `<span>` (Lines 28, 34, 47, 49)

* **Inline Web Styles**:
  * `<nav>` style (Lines 11-23):
    * `display: 'flex'` (default in RN, but defaults to flexDirection 'column')
    * `alignItems: 'center'`
    * `gap: '8px'` (supported in modern RN, but flex/margin layout is safer)
    * `backgroundColor: '#fff'`
    * `padding: '12px 20px'` (shorthand values with space are not supported; must use `paddingVertical: 12` and `paddingHorizontal: 20` or similar)
    * `borderRadius: '12px'` (should be numeric: `12`)
    * `border: '1px solid #e2e8f0'` (border shorthand is not supported; must specify `borderWidth: 1` and `borderColor: '#e2e8f0'`)
    * `fontSize: '13px'` (fontSize is a Text style only, and must be numeric `13`, not a View style)
    * `fontWeight: 600` (must be a string: `'600'`, not numeric)
    * `color: '#64748b'` (color is a Text style only, not a View style)
    * `boxShadow: '0 1px 3px rgba(0,0,0,0.02)'` (boxShadow is not supported; must use shadow properties or elevation for Android)
  * `<div>` style (Line 27):
    * `display: 'flex'`
    * `alignItems: 'center'`
    * `gap: '8px'`
  * `<span>` style (Lines 28-33):
    * `color: isActive ? '#0f766e' : '#64748b'` (color is Text style only)
    * `display: 'flex'` (not supported on Text components; must wrap with `View`)
    * `alignItems: 'center'` (not supported on Text components)
    * `gap: '6px'` (not supported on Text components)
  * Inner `<span>` style (Lines 34-45):
    * `display: 'inline-flex'` (not supported in React Native)
    * `width: '20px'` (must be numeric: `20`)
    * `height: '20px'` (must be numeric: `20`)
    * `borderRadius: '50%'` (must be numeric or string, preferred numeric `10` for a circular 20x20 view)
    * `backgroundColor: isActive ? '#0f766e' : '#f1f5f9'`
    * `color: isActive ? '#fff' : '#64748b'`
    * `alignItems: 'center'`
    * `justifyContent: 'center'`
    * `fontSize: '11px'` (must be numeric: `11`)
    * `border: isActive ? 'none' : '1px solid #cbd5e1'` (shorthand not supported; needs conditional `borderWidth` and `borderColor` settings)

---

### 2. `src/components/booking/BookingSummary.tsx`

This panel lists the running total, selected route/trip details, and stops.

* **Lucide Imports**: None.

* **Web Tags**:
  * `<aside>` (Lines 34, 95)
  * `<h2>` (Line 35)
  * `<div>` (Lines 38, 42, 48, 54, 60, 66, 73, 79, 85, 91)
  * `<span>` (Lines 39, 43, 49, 55, 57, 60, 67, 74, 76, 79, 86, 92)
  * `<strong>` (Lines 40, 44, 50, 56, 68, 75, 87, 93)

* **Inline Web Styles**:
  * `<div>` stops container styles (Lines 54 and 73):
    * `flexDirection: 'column'`
    * `alignItems: 'flex-start'`
    * `gap: '2px'`
    * `padding: '12px 0'` (must be mapped to `paddingVertical: 12` or separate paddings)
  * Label `<span>` style (Lines 55 and 74):
    * `fontSize: '13px'` (must be numeric: `13`)
    * `color: '#64748b'`
  * Bold stop name `<strong>` style (Lines 56 and 75):
    * `fontSize: '14px'` (must be numeric: `14`)
    * `color: '#1e293b'`
  * Province info `<span>` style (Lines 57 and 76):
    * `fontWeight: 400` (must be string: `'400'`)
    * `color: '#64748b'`
    * `fontSize: '12px'` (must be numeric: `12`)
  * Stop time badge `<span>` style (Lines 60 and 79):
    * `fontSize: '11px'` (must be numeric: `11`)
    * `color: '#2563eb'` / `'#059669'`
    * `backgroundColor: '#eff6ff'` / `'#d1fae5'`
    * `padding: '1px 6px'` (shorthand not supported; use `paddingVertical: 1`, `paddingHorizontal: 6`)
    * `borderRadius: '4px'` (must be numeric: `4`)
    * `fontWeight: 500` (must be string: `'500'`)
    * `marginTop: '2px'` (must be numeric: `2`)

* **Non-RN Styled ClassNames**:
  * uses CSS classes `summary-panel` (Line 34), `summary-row` (Lines 38, 42, etc.), and `summary-total` (Line 91). These need to be rewritten to NativeWind classes or RN StyleSheets.

---

### 3. `src/components/booking/RouteStopSelect.tsx`

This selects the boarding and drop-off points.

* **Lucide Imports**: None.

* **Web Tags**:
  * `<option>` (Lines 17, 19, 21)

* **Web Event Handlers & Props**:
  * Line 15: `onChange={(event) => onChange(stops.find((stop) => stop.id === event.target.value) || null)}`
    * React Native custom `Select` picker components typically pass the selected value directly as the first argument, e.g., `(value) => ...`. Accessing `event.target.value` will crash in native environments.

* **Migration Dependencies**:
  * Relies on the custom UI element `components/ui/Select.tsx`, which itself is composed entirely of web elements (`label`, `select`, `option`, `small` and references web types like `SelectHTMLAttributes<HTMLSelectElement>`).

---

### 4. `src/components/booking/SeatMap.tsx`

This displays the visual representation of the bus cabin decks and allows seat selection. It contains extensive CSS layout concepts that are highly incompatible with React Native.

* **Lucide Imports**:
  * Line 4: `import { Compass } from 'lucide-react'` (needs to be `lucide-react-native`)

* **Web Tags**:
  * `<button>` (Lines 95, 244, 263)
  * `<div>` (Lines 130, 147, 162, 175, 185, 195, 197, 207, 210, 213, 219, 230, 234, 286, 295, 312)
  * `<span>` (Lines 140, 188, 190, 304, 321)
  * `<style>` (Line 330) — Contains active CSS keyframes, media queries, and hover styles.

* **Inline Web Styles**:
  * Seat `<button>` styles (Lines 104-126):
    * `aspectRatio: '1'` (must be numeric: `1`)
    * `width: '100%'`
    * `maxWidth: '56px'` (must be numeric: `56`)
    * `borderRadius: '12px 12px 6px 6px'` (shorthand not supported; must specify `borderTopLeftRadius`, `borderTopRightRadius`, `borderBottomLeftRadius`, `borderBottomRightRadius` individually)
    * `border: '2px solid'` (shorthand not supported; needs `borderWidth: 2`)
    * `cursor: cursorStyle` (web-only; not supported in RN)
    * `display: 'flex'`, `flexDirection: 'column'`, `alignItems: 'center'`, `justifyContent: 'center'` (RN defaults to flex/column, button must be replaced by `TouchableOpacity` or `Pressable`)
    * `transition: 'all 0.2s ...'` (not supported in RN; must use `Animated` or `LayoutAnimation` if transitions are desired)
    * `boxShadow: shadowStyle` (web-only; must be rewritten for shadowProps/elevation)
    * `padding: '4px'` (must be numeric: `4`)
    * `margin: '0 auto'` (not supported; use `alignSelf: 'center'`)
    * `outline: 'none'` (web-only; not supported in RN)
  * Seat Headrest `<div>` style (Lines 130-138):
    * `width: '60%'`
    * `height: '6px'` (must be numeric: `6`)
    * `borderRadius: '4px 4px 2px 2px'` (shorthand not supported)
    * `position: 'absolute'` (requires explicit positioning coordinates like `left` or `right` rather than just relying on margin auto)
    * `top: '4px'` (must be numeric: `4`)
  * Seat Number `<span>` style (Line 140):
    * `marginTop: '4px'` (must be numeric: `4`)
    * `zIndex: 2`
  * Deck Grid Container `<div>` style (Lines 147-160):
    * `border: '2px solid #cbd5e1'` (shorthand not supported)
    * `borderRadius: '24px'` (must be numeric: `24`)
    * `padding: '24px 20px'` (shorthand not supported; use `paddingVertical` and `paddingHorizontal`)
    * `maxWidth: '300px'` (must be numeric: `300`)
    * `margin: '0 auto'` (not supported; use `alignSelf: 'center'`)
    * `boxShadow: '0 4px 18px rgba(0,0,0,0.03)'` (web-only)
    * `gap: '20px'`
  * Windshield `<div>` style (Lines 162-171):
    * `height: '8px'` (must be numeric: `8`)
    * `borderRadius: '12px 12px 0 0'` (shorthand not supported)
    * `margin: '-24px -20px 0 -20px'` (negative/shorthand margins not supported; must specify negative values for `marginTop`, `marginLeft`, `marginRight` individually)
  * Driver dashboard `<div>` style (Lines 175-184):
    * `borderBottom: '2px dashed #edf2f7'` (shorthand not supported; use `borderBottomWidth`, `borderBottomColor`, `borderStyle: 'dashed'`)
    * `paddingBottom: '12px'` (must be numeric: `12`)
    * `fontSize: '11px'` (fontSize is Text style only, must be numeric: `11`)
    * `fontWeight: 600` (must be string: `'600'`)
    * `color: '#64748b'` (color is Text style only)
  * Steering Icon `<Compass>` style (Line 187):
    * `animation: 'spin 12s linear infinite'` (CSS animation property; not supported in RN)
  * Seat rows container `<div>` style (Line 195):
    * `gap: '16px'`
  * Seat Row `<div>` style (Lines 199-204):
    * `display: 'grid'` (CSS Grid is NOT supported in standard React Native)
    * `gridTemplateColumns: '1fr 1fr 1fr'` (not supported in RN; must be replaced by a standard flex row container containing three equally sized flex children, or using helper elements with `flex: 1` properties)
    * `gap: '16px'`
  * Rear Bumper `<div>` style (Lines 219-224):
    * `height: '10px'` (must be numeric: `10`)
    * `borderRadius: '0 0 20px 20px'` (shorthand not supported)
    * `margin: '0 -20px -24px -20px'` (shorthand not supported)
  * Wrapper `<div>` style (Line 230):
    * `display: 'grid'` (not supported)
    * `gap: '20px'`
  * Tabs Selector `<div>` style (Lines 234-243):
    * `display: 'none'` (display: 'none' is supported in RN, but CSS media queries that override it are not. This layout element should be conditionally rendered in TSX code depending on device dimensions or state, rather than using CSS display toggles)
    * `gap: '8px'`
    * `padding: '6px'` (must be numeric: `6`)
    * `borderRadius: '10px'` (must be numeric: `10`)
    * `maxWidth: '300px'` (must be numeric: `300`)
    * `margin: '0 auto'` (not supported)
  * Deck Selector `<button>` style (Lines 244 & 263):
    * `flex: 1`
    * `padding: '8px 16px'` (shorthand not supported)
    * `borderRadius: '8px'` (must be numeric: `8`)
    * `border: 'none'` (not supported; use `borderWidth: 0`)
    * `fontSize: '13px'` (fontSize must be numeric, and placed on a `Text` element)
    * `fontWeight: 700` (must be string: `'700'`)
    * `cursor: 'pointer'` (web-only)
    * `boxShadow: ...` (web-only)
    * `transition: 'all 0.15s ease'` (web-only)
  * Responsive Cabin Layout `<div>` style (Lines 286-293):
    * `flexWrap: 'wrap'`
    * `gap: '40px'`
    * `padding: '12px 0'` (shorthand not supported)
  * Deck Column Wrapper `<div>` style (Lines 297 & 314):
    * `gap: '12px'`
  * Deck Name `<span>` style (Lines 304 & 321):
    * `fontSize: '14px'` (must be numeric: `14`)
    * `fontWeight: 800` (must be string: `'800'`)
    * `letterSpacing: '0.05em'` (letterSpacing must be a numeric value, not a string with `em`)
    * `textTransform: 'uppercase'`

* **Web CSS Stylesheet Blocks**:
  * Lines 330-353: `<style>{`...`}</style>` tag injecting global CSS rules for animations, hover states (`.seat-button-hover:hover`), and media queries (`@media (max-width: 640px)`). These will not render or run in React Native. The responsive toggle must be implemented inside the TSX rendering code (e.g., using `useWindowDimensions` hook and component state), and styling should use standard React Native style objects or NativeWind class modifiers.

---

### 5. `src/components/booking/TripCard.tsx`

This displays a single trip search result card with info, price, and select button.

* **Lucide Imports**:
  * Line 1: `import { ArrowRight, Armchair, BusFront, Clock } from 'lucide-react'` (needs to be `lucide-react-native`)

* **Web Tags**:
  * `<article>` (Lines 8, 36)
  * `<div>` (Lines 9, 10, 14, 25, 26, 35)
  * `<h3>` (Line 11)
  * `<span>` (Lines 15, 18, 19, 20, 24, 28, 31)
  * `<strong>` (Line 27)

* **Inline Web Styles**: None.

* **Non-RN Styled ClassNames**:
  * uses CSS classNames `trip-card` (Line 8), `trip-route` (Line 10), `trip-meta` (Line 14), and `trip-side` (Line 26), which must be refactored to NativeWind classNames or RN StyleSheets.

---

### 6. Application Router Files (`src/app/` folder)

* **`src/app/_layout.tsx`**:
  * Line 2: `import '../global.css';`
    * This imports `global.css`, which is a standard Tailwind CSS stylesheet containing `@tailwind base`, `@tailwind components`, and `@tailwind utilities`. This configuration needs to be verified/integrated with NativeWind (which typically compiles/maps classes to native views) or replaced with React Native theme style files if NativeWind isn't fully configured.

* **Placeholders (`checkout.tsx`, `login.tsx`, `register.tsx`, `search.tsx`, `(tabs)/index.tsx`, `(tabs)/orders.tsx`, `(tabs)/profile.tsx`, `trip/[id].tsx`)**:
  * These files are simple placeholders that already use standard React Native components (`View`, `Text`), and utilize Tailwind styling classNames (e.g., `flex-1 items-center justify-center bg-white`, `text-xl font-bold`).
  * No web tags, inline styles, or invalid `lucide-react` imports were found in these placeholders.

* **`src/app/(tabs)/_layout.tsx`**:
  * Line 2: `import { Home, Receipt, User } from 'lucide-react-native';`
    * Correctly uses `lucide-react-native`. No web tags or styles are present.

---

## Migration Action Items

1. **Primitive Replacements**:
   * Replace `nav`, `aside`, `article`, `div` with `<View>` (or `<SafeAreaView>` / `<ScrollView>` / `<KeyboardAvoidingView>` where applicable).
   * Replace `span`, `strong`, `h2`, `h3` with `<Text>` (or styled text components).
   * Replace `button` with `<Pressable>` or `<TouchableOpacity>`.
   * Replace `select`/`option` and browser-specific `onChange` event target inputs with standard React Native selector controls (e.g., `@react-native-picker/picker`, custom BottomSheet modals, or dropdown packages).

2. **Inline Style Fixes**:
   * Map all shorthands (e.g., `padding: '12px 20px'` -> `paddingVertical: 12, paddingHorizontal: 20`).
   * Remove web-specific layout directives (e.g., `display: 'grid'` and `gridTemplateColumns`, `display: 'inline-flex'`) and replace them with Flexbox layouts (`flexDirection: 'row'`, item wraps, etc.).
   * Remove browser hover rules and cursor styles; replace with active press handling using React Native's `<Pressable children={({ pressed }) => ...}>` or similar.
   * Strip pixel suffixes (`'px'`) and percentage heights/widths where they are unsupported, changing them to numbers (e.g. `fontSize: 13`).
   * Change number-type font weights to string equivalents (e.g. `fontWeight: '600'`).

3. **Responsive and Animation Refactoring**:
   * Remove `<style>` tags.
   * Handle deck switching responsive logic in TSX using Expo's `useWindowDimensions` hook to determine screen size and switch layout behavior dynamically.
   * Implement spin/rotation animation on the dashboard icon using React Native's `Animated` library or `react-native-reanimated`.

4. **Lucide Imports**:
   * Change all `from 'lucide-react'` imports to `from 'lucide-react-native'`.
