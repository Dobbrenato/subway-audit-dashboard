import { describe, expect, it } from "vitest";
import { advancePlayback } from "../lib/playback-progress";

describe("Imported playback gate", () => {
  it("requires 45 seconds of continuous playback", () => {
    let progress = advancePlayback({ accumulated: 0, position: null, wall: null }, 0, 0);
    for (let second = 1; second <= 44; second++) {
      progress = advancePlayback(progress, second, second * 1000);
    }
    expect(progress.accumulated).toBe(44);
    expect(advancePlayback(progress, 45, 45000).accumulated).toBe(45);
  });
  it("does not count pauses or forward seeks", () => {
    const progress = { accumulated: 10, position: 10, wall: 10000 };
    expect(advancePlayback(progress, 10, 20000).accumulated).toBe(10);
    expect(advancePlayback(progress, 60, 10250).accumulated).toBe(10);
  });
});