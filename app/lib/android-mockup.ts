import { z } from "zod";

/**
 * Pure helpers for the Android front-end mockup at /android.
 *
 * The mockup keeps its state in search params (`?screen=…&course=…`) so every
 * screen is linkable and works without client JavaScript.
 */

export enum AndroidScreen {
  Home = "home",
  Browse = "browse",
  Learning = "learning",
  Profile = "profile",
}

export const ANDROID_SCREENS: readonly {
  screen: AndroidScreen;
  label: string;
}[] = [
  { screen: AndroidScreen.Home, label: "Home" },
  { screen: AndroidScreen.Browse, label: "Browse" },
  { screen: AndroidScreen.Learning, label: "My learning" },
  { screen: AndroidScreen.Profile, label: "Profile" },
];

const searchSchema = z.object({
  screen: z.nativeEnum(AndroidScreen).catch(AndroidScreen.Home),
  course: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/)
    .max(200)
    .optional()
    .catch(undefined),
  q: z
    .string()
    .trim()
    .max(100)
    .transform((value) => (value === "" ? undefined : value))
    .optional()
    .catch(undefined),
});

export type AndroidMockupState = z.infer<typeof searchSchema>;

/**
 * Reads mockup state from search params. Unknown or malformed values fall
 * back to defaults rather than failing: a mockup should always render.
 */
export function parseAndroidMockupState(
  searchParams: URLSearchParams
): AndroidMockupState {
  return searchSchema.parse({
    screen: searchParams.get("screen") ?? undefined,
    course: searchParams.get("course") ?? undefined,
    q: searchParams.get("q") ?? undefined,
  });
}

/** Builds the mockup URL for a given state, omitting defaults. */
export function androidMockupHref(state: {
  screen: AndroidScreen;
  course?: string;
  q?: string;
}): string {
  const params = new URLSearchParams();
  if (state.screen !== AndroidScreen.Home) params.set("screen", state.screen);
  if (state.course) params.set("course", state.course);
  if (state.q) params.set("q", state.q);
  const query = params.toString();
  return query ? `/android?${query}` : "/android";
}

/** Android-style 24h status bar clock, e.g. "09:05". */
export function formatStatusBarTime(date: Date): string {
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${hours}:${minutes}`;
}

/** Whole-number completion percentage, clamped to 0–100. */
export function progressPercent(completed: number, total: number): number {
  if (total <= 0) return 0;
  const percent = Math.round((completed / total) * 100);
  return Math.min(100, Math.max(0, percent));
}

/** A time-of-day greeting for the home screen header. */
export function greetingFor(date: Date): string {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}
