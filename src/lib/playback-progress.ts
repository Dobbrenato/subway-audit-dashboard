export type PlaybackProgress = {
  accumulated: number;
  position: number | null;
  wall: number | null;
};

// Count continuous playback, not seeks or time spent paused.
export function advancePlayback(previous: PlaybackProgress, position: number | null, wall: number): PlaybackProgress {
  if (position === null || !Number.isFinite(position)) {
    return { accumulated: previous.accumulated, position: null, wall: null };
  }
  let accumulated = previous.accumulated;
  if (previous.position !== null && previous.wall !== null) {
    const delta = position - previous.position;
    const elapsed = (wall - previous.wall) / 1000;
    if (delta > 0 && delta <= elapsed * 1.5 + 0.35) {
      accumulated += Math.min(delta, elapsed * 1.25 + 0.05);
    }
  }
  return { accumulated, position, wall };
}