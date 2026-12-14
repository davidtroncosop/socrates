import { registerRoot, Composition } from "remotion";
import { CinemaReel } from "./CinemaReel.jsx";
import { buildTimeline, FPS } from "./timeline.js";
import { cinemaReels } from "../reels/cinema-index.mjs";

const manifests = require.context("./generated", false, /^\.\/reel-.*-cine\.json$/);
const narrated = Object.fromEntries(manifests.keys().map((k) => [manifests(k).id, manifests(k)]));

registerRoot(() =>
  cinemaReels
    .filter((r) => narrated[r.id])
    .map((lesson) => {
      const timeline = buildTimeline(lesson, narrated[lesson.id]);
      return (
        <Composition
          key={lesson.id}
          id={lesson.id}
          component={CinemaReel}
          durationInFrames={timeline.duration}
          fps={FPS}
          width={1080}
          height={1920}
          defaultProps={{ lesson, timeline }}
        />
      );
    }),
);
