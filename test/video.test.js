import test from "node:test";
import assert from "node:assert/strict";
import {
  parseYouTube,
  parseTime,
  validateVideo,
  videoFromFields,
  videoFacade,
  embedUrl,
} from "../public/video.js";

const ID = "dQw4w9WgXcQ";

test("recognizes every common YouTube link and rejects others", () => {
  for (const url of [
    ID,
    `https://www.youtube.com/watch?v=${ID}`,
    `youtube.com/watch?v=${ID}&list=PL123`,
    `https://m.youtube.com/watch?v=${ID}`,
    `https://youtu.be/${ID}`,
    `https://www.youtube.com/shorts/${ID}`,
    `https://www.youtube.com/embed/${ID}`,
    `https://www.youtube-nocookie.com/embed/${ID}`,
    `https://www.youtube.com/live/${ID}`,
  ])
    assert.equal(parseYouTube(url)?.id, ID, url);
  assert.equal(parseYouTube(`https://youtu.be/${ID}?t=95`).start, 95);
  assert.equal(parseYouTube(`https://www.youtube.com/watch?v=${ID}&t=1m30s`).start, 90);
  for (const bad of [
    "",
    "https://vimeo.com/123",
    `https://evil.com/watch?v=${ID}`,
    `https://youtube.com.evil.com/watch?v=${ID}`,
    "https://www.youtube.com/watch?v=corto",
    `javascript:alert(1)//${ID}`,
  ])
    assert.equal(parseYouTube(bad), null, bad);
});

test("times accept seconds, m:ss and h/m/s notation", () => {
  assert.equal(parseTime(""), null);
  assert.equal(parseTime("90"), 90);
  assert.equal(parseTime("1:30"), 90);
  assert.equal(parseTime("1:02:03"), 3723);
  assert.equal(parseTime("2m"), 120);
  assert.ok(Number.isNaN(parseTime("hola")));
});

test("teacher fields become a validated video", () => {
  assert.equal(videoFromFields({ url: "" }), undefined);
  assert.deepEqual(
    videoFromFields({ url: `https://youtu.be/${ID}?t=30`, title: " Ecuaciones ", start: "", end: "3:00" }),
    { id: ID, title: "Ecuaciones", start: 30, end: 180 },
  );
  assert.deepEqual(
    videoFromFields({ url: `https://youtu.be/${ID}?t=30`, title: "E", start: "1:00" }),
    { id: ID, title: "E", start: 60 },
    "explicit start wins over the link",
  );
  assert.throws(() => videoFromFields({ url: "https://vimeo.com/1", title: "x" }), /enlace/);
  assert.throws(() => videoFromFields({ url: ID, title: "" }), /título/);
  assert.throws(() => videoFromFields({ url: ID, title: "x", start: "2:00", end: "1:00" }), /posterior/);
  assert.throws(() => videoFromFields({ url: ID, title: "x", end: "mañana" }), /tiempo|escribirse/);
  assert.throws(() => validateVideo({ id: "<script>", title: "x" }), /enlace/);
});

test("the facade loads nothing external and the player uses youtube-nocookie", () => {
  const html = videoFacade({ id: ID, title: "<b>Balanza</b>", start: 30, end: 180 }, "equations");
  assert.doesNotMatch(html, /<iframe|<img|ytimg|googleapis/);
  assert.match(html, /&lt;b&gt;Balanza/);
  assert.match(html, /0:30–3:00 · 2:30 min/);
  const url = new URL(embedUrl({ id: ID, title: "t", start: 30, end: 180 }));
  assert.equal(url.hostname, "www.youtube-nocookie.com");
  assert.equal(url.searchParams.get("start"), "30");
  assert.equal(url.searchParams.get("end"), "180");
  assert.equal(url.searchParams.get("rel"), "0");
});

test("own lesson videos take precedence and are served from our own domain", async () => {
  const { withLessonVideos, videoPlayer } = await import("../public/video.js");
  const own = { src: "/media/lessons/equations-ab12cd34.mp4", title: "La balanza", duration: 115 };
  const lessons = [
    { id: "equations", video: { id: ID, title: "YouTube" } },
    { id: "signs" },
    { id: "both" },
  ];
  const result = withLessonVideos(lessons, {
    equations: own,
    signs: { src: "https://evil.example/x.mp4", title: "x" },
  });
  assert.equal(result[0].video, own, "own video replaces YouTube");
  assert.equal(result[1].video, undefined, "only /media/lessons/ paths are accepted");
  assert.equal(result[2], lessons[2]);
  assert.equal(lessons[0].video.id, ID, "the catalog itself is untouched");

  const facade = videoFacade(own, "equations");
  assert.match(facade, /data-action="play-video:equations"/);
  assert.match(facade, /1:55 min/);
  assert.doesNotMatch(facade, /youtube|<video/i, "nothing loads before ▶");
  const player = videoPlayer(own);
  assert.match(player, /<video src="\/media\/lessons\/equations-ab12cd34\.mp4"[^>]* controls playsinline/);
  assert.doesNotMatch(player, /youtube/i);
});

test("phones held upright get the 9:16 version when the lesson has one", async () => {
  const { withLessonVideos, videoPlayer } = await import("../public/video.js");
  const own = { src: "/media/lessons/equations-ab12cd34.mp4", vertical: "/media/lessons/equations-vertical-ef56ab78.mp4", title: "La balanza", duration: 115 };
  const [lesson, bad] = withLessonVideos([{ id: "equations" }, { id: "signs" }], {
    equations: own,
    signs: { src: "/media/lessons/signs-1234.mp4", vertical: "https://evil.example/x.mp4", title: "x" },
  });
  assert.equal(lesson.video.vertical, own.vertical);
  assert.equal("vertical" in bad.video, false, "only /media/lessons/ paths are accepted");
  const tall = videoPlayer(lesson.video, false, true);
  assert.match(tall, /class="video-frame vertical"/);
  assert.match(tall, /src="\/media\/lessons\/equations-vertical-ef56ab78\.mp4"/);
  const wide = videoPlayer(lesson.video, false, false);
  assert.match(wide, /class="video-frame"><video src="\/media\/lessons\/equations-ab12cd34\.mp4"/);
  // Sin versión vertical, el celular usa la horizontal.
  assert.match(videoPlayer(bad.video, false, true), /class="video-frame"><video src="\/media\/lessons\/signs-1234\.mp4"/);
});

test("media function serves R2 videos with byte ranges and immutable caching", async () => {
  const { serveMedia } = await import("../functions/_lib/media.js");
  const bytes = new TextEncoder().encode("0123456789");
  const MEDIA = {
    headCalls: 0,
    async head(key) {
      this.headCalls++;
      if (key !== "lessons/equations-ab12.mp4") return null;
      return { size: 10, httpEtag: '"v1"' };
    },
    async get(key, { range, onlyIf }) {
      if (key !== "lessons/equations-ab12.mp4") return null;
      if (onlyIf.get("if-none-match") === '"v1"') return { size: 10, httpEtag: '"v1"' };
      const rawRange = range.get("range") ?? "";
      const suffix = rawRange.match(/bytes=-(\d+)/);
      if (suffix) {
        const s = Number(suffix[1]);
        // Como R2 real: las claves que no aplican vienen en undefined.
        return { size: 10, httpEtag: '"v1"', range: { offset: undefined, length: undefined, suffix: s }, body: bytes.slice(Math.max(0, 10 - s)) };
      }
      const m = rawRange.match(/bytes=(\d+)-(\d*)/);
      const offset = m ? Number(m[1]) : 0;
      const end = m && m[2] ? Number(m[2]) + 1 : 10;
      return {
        size: 10,
        httpEtag: '"v1"',
        range: m ? { offset, length: end - offset, suffix: undefined } : undefined,
        body: bytes.slice(offset, end),
      };
    },
  };
  const get = (path, headers = {}, method = "GET") =>
    serveMedia(new Request("https://socatres.pages.dev/media/" + path, { method, headers }), { MEDIA }, path.split("/"));

  const full = await get("lessons/equations-ab12.mp4");
  assert.equal(full.status, 200);
  assert.equal(full.headers.get("content-type"), "video/mp4");
  assert.match(full.headers.get("cache-control"), /immutable/);
  assert.equal(await full.text(), "0123456789");

  const headRes = await get("lessons/equations-ab12.mp4", {}, "HEAD");
  assert.equal(headRes.status, 200);
  assert.equal(headRes.headers.get("content-length"), "10");
  assert.equal(await headRes.text(), "");
  assert.equal(MEDIA.headCalls, 1, "HEAD uses R2 head() without opening a body stream");

  const part = await get("lessons/equations-ab12.mp4", { range: "bytes=2-5" });
  assert.equal(part.status, 206);
  assert.equal(part.headers.get("content-range"), "bytes 2-5/10");
  assert.equal(await part.text(), "2345");

  const bigSuffix = await get("lessons/equations-ab12.mp4", { range: "bytes=-500" });
  assert.equal(bigSuffix.status, 206);
  assert.equal(bigSuffix.headers.get("content-range"), "bytes 0-9/10");
  assert.equal(bigSuffix.headers.get("content-length"), "10");

  assert.equal((await get("lessons/equations-ab12.mp4", { "if-none-match": '"v1"' })).status, 304);
  assert.equal((await get("lessons/otro.mp4")).status, 404);
  for (const bad of ["../secret.mp4", "lessons/x.html", "otros/x.mp4"])
    assert.equal((await get(bad)).status, 404, bad);
  assert.equal((await serveMedia(new Request("https://x/media/lessons/a.mp4"), {}, ["lessons", "a.mp4"])).status, 404, "no bucket");
});

test("read-aloud says math symbols in words and keeps parentheses meaningful", async () => {
  const { toSpeech } = await import("../public/speak.js");
  assert.equal(toSpeech("3 + 4 · 2"), "3 más 4 por 2");
  assert.equal(toSpeech("2x + 3 = 15"), "2 equis más 3 igual a 15");
  assert.equal(toSpeech("−8 + 2 · 6"), "menos 8 más 2 por 6");
  assert.equal(toSpeech("20 − 12 ÷ 4"), "20 menos 12 dividido en 4");
  assert.equal(toSpeech("4 · 2³"), "4 por 2 al cubo");
  assert.match(toSpeech("(x + 4)²"), /^abre paréntesis, equis más 4, cierra paréntesis al cuadrado$/);
  assert.equal(toSpeech("📦 Primero el paquete"), "Primero el paquete", "emojis are not read");
  assert.equal(toSpeech("Explica tu respuesta: x vale 7"), "Explica tu respuesta: equis vale 7", "words with x stay intact");
});

test("the landing demo is served from R2 with byte ranges, like the lessons; other folders are not", async () => {
  const { serveMedia } = await import("../functions/_lib/media.js");
  const bytes = new TextEncoder().encode("0123456789");
  const keys = [];
  const MEDIA = {
    async get(key, { range }) {
      keys.push(key);
      const m = (range.get("range") ?? "").match(/bytes=(\d+)-(\d*)/);
      const offset = m ? Number(m[1]) : 0;
      const end = m && m[2] ? Number(m[2]) + 1 : 10;
      return { size: 10, httpEtag: '"d1"', range: m ? { offset, length: end - offset } : undefined, body: bytes.slice(offset, end) };
    },
  };
  const get = (path, headers = {}) =>
    serveMedia(new Request("https://socatres.pages.dev/media/" + path, { headers }), { MEDIA }, path.split("/"));
  const part = await get("landing/demo-socatres-354da088e3.mp4", { range: "bytes=0-3" });
  assert.equal(part.status, 206, "Safari needs partial responses to play video");
  assert.equal(part.headers.get("content-range"), "bytes 0-3/10");
  for (const bad of ["otra/x.mp4", "landing/../lessons/x.mp4", "landing/x.webm", "landing/X.mp4"])
    assert.equal((await get(bad)).status, 404, bad);
  assert.deepEqual(keys, ["landing/demo-socatres-354da088e3.mp4"], "nothing else reaches R2");
});
