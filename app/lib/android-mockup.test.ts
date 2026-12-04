import { describe, it, expect } from "vitest";
import {
  AndroidScreen,
  ANDROID_SCREENS,
  androidMockupHref,
  formatStatusBarTime,
  greetingFor,
  parseAndroidMockupState,
  progressPercent,
} from "./android-mockup";

describe("parseAndroidMockupState", () => {
  it("defaults to the home screen", () => {
    expect(parseAndroidMockupState(new URLSearchParams())).toEqual({
      screen: AndroidScreen.Home,
      course: undefined,
      q: undefined,
    });
  });

  it("reads a known screen", () => {
    const state = parseAndroidMockupState(
      new URLSearchParams("screen=learning")
    );
    expect(state.screen).toBe(AndroidScreen.Learning);
  });

  it("falls back to home for an unknown screen", () => {
    const state = parseAndroidMockupState(new URLSearchParams("screen=nope"));
    expect(state.screen).toBe(AndroidScreen.Home);
  });

  it("accepts a slug-shaped course", () => {
    const state = parseAndroidMockupState(
      new URLSearchParams("course=intro-to-react")
    );
    expect(state.course).toBe("intro-to-react");
  });

  it("drops a malformed course", () => {
    const state = parseAndroidMockupState(
      new URLSearchParams("course=..%2Fetc")
    );
    expect(state.course).toBeUndefined();
  });

  it("trims the search query and drops it when empty", () => {
    expect(
      parseAndroidMockupState(new URLSearchParams("q=%20react%20")).q
    ).toBe("react");
    expect(parseAndroidMockupState(new URLSearchParams("q=%20")).q).toBe(
      undefined
    );
  });
});

describe("androidMockupHref", () => {
  it("omits defaults", () => {
    expect(androidMockupHref({ screen: AndroidScreen.Home })).toBe("/android");
  });

  it("round-trips through parseAndroidMockupState", () => {
    const href = androidMockupHref({
      screen: AndroidScreen.Browse,
      course: "intro-to-react",
      q: "hooks",
    });
    const params = new URL(href, "http://x").searchParams;
    expect(parseAndroidMockupState(params)).toEqual({
      screen: AndroidScreen.Browse,
      course: "intro-to-react",
      q: "hooks",
    });
  });
});

describe("ANDROID_SCREENS", () => {
  it("lists every screen once", () => {
    expect(ANDROID_SCREENS.map((s) => s.screen).sort()).toEqual(
      Object.values(AndroidScreen).sort()
    );
  });
});

describe("formatStatusBarTime", () => {
  it("pads hours and minutes", () => {
    expect(formatStatusBarTime(new Date(2026, 0, 1, 9, 5))).toBe("09:05");
    expect(formatStatusBarTime(new Date(2026, 0, 1, 23, 59))).toBe("23:59");
  });
});

describe("progressPercent", () => {
  it("is 0 when there are no lessons", () => {
    expect(progressPercent(0, 0)).toBe(0);
  });

  it("rounds to a whole number", () => {
    expect(progressPercent(1, 3)).toBe(33);
  });

  it("clamps to 100", () => {
    expect(progressPercent(5, 4)).toBe(100);
  });
});

describe("greetingFor", () => {
  it("varies with the hour", () => {
    expect(greetingFor(new Date(2026, 0, 1, 8))).toBe("Good morning");
    expect(greetingFor(new Date(2026, 0, 1, 13))).toBe("Good afternoon");
    expect(greetingFor(new Date(2026, 0, 1, 20))).toBe("Good evening");
  });
});
