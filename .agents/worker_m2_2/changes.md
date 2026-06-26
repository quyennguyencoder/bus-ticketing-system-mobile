# Summary of Changes

## 1. `src/components/booking/SeatMap.tsx`
Fixed the following Tailwind CSS class name typographical errors in `SeatMap.tsx`:
- Replaced `bg-slate-55` with `bg-slate-50` at line 71.
- Replaced `dark:bg-teal-650` with `dark:bg-teal-600` at line 76.
- Replaced `dark:border-teal-650` with `dark:border-teal-600` at line 76.
- Replaced `dark:bg-rose-955/20` with `dark:bg-rose-950/20` at line 80.
- Replaced `dark:bg-amber-955/20` with `dark:bg-amber-950/20` at line 84.
- Replaced `dark:bg-slate-805` with `dark:bg-slate-800` at line 137.

## 2. `src/components/booking/BookingSummary.tsx`
Fixed the Tailwind CSS text color class name typographical error in `BookingSummary.tsx`:
- Replaced `dark:text-slate-350` with `dark:text-slate-300` at line 98.

## Verification
- Ran TypeScript verification via `npx tsc --noEmit` and confirmed that no TypeScript compiler/type errors exist.
- Ran project linter `npx expo lint` and confirmed no style issues were introduced in the modified files.
