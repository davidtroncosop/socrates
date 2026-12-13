import { registerRoot, Composition } from "remotion";
import { CinemaReel } from "./CinemaReel.jsx";
import { buildTimeline, FPS } from "./timeline.js";
import fraccionesCine from "../reels/fracciones-cine.mjs";
import narration from "./generated/reel-fracciones-cine.json";

const timeline = buildTimeline(fraccionesCine, narration);

registerRoot(() => (
  <Composition
    id={fraccionesCine.id}
    component={CinemaReel}
    durationInFrames={timeline.duration}
    fps={FPS}
    width={1080}
    height={1920}
    defaultProps={{ lesson: fraccionesCine, timeline }}
  />
));
