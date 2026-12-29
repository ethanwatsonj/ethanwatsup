// Saves the first frame of every looping video beside it, under the same name,
// and lists each video's size in lib/video-sizes.json. LoopingVideo uses both.
// Run it after adding a video: node scripts/video-stills.mjs (needs ffmpeg).
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const list = (dir) =>
  readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));

const text = ["app", "components", "content", "lib"]
  .flatMap(list)
  .filter((file) => /\.(tsx?|mdx)$/.test(file))
  .map((file) => readFileSync(file, "utf8"))
  .join("\n");

// These wait for the visitor to press play and have stills of their own.
const pressPlay = [
  "/admin-tools/axis-launch-film.mp4",
  "/lab/figma-code-layers-demo.mp4",
  "/lab/figma-skill-demo.mp4",
];
const videos = [...new Set(text.match(/\/[\w./-]+\.mp4/g))]
  .filter((src) => !pressPlay.includes(src))
  .sort();

const sizes = {};
for (const src of videos) {
  const video = join("public", src);
  if (!existsSync(video)) {
    console.warn(`Missing: ${src}`);
    continue;
  }

  const [stream] = JSON.parse(
    execFileSync("ffprobe", [
      ...["-v", "error", "-select_streams", "v:0", "-of", "json"],
      ...["-show_entries", "stream=width,height,color_space"],
      video,
    ]),
  ).streams;
  sizes[src] = [stream.width, stream.height];

  const still = video.replace(/\.mp4$/, ".jpg");
  if (existsSync(still)) continue;

  // Recordings without a color tag play as BT.709, so their stills should match.
  const matrix = /bt470bg|smpte170m/.test(stream.color_space) ? "bt601" : "bt709";
  execFileSync("ffmpeg", [
    ...["-v", "error", "-i", video, "-frames:v", "1", "-q:v", "3"],
    ...["-vf", `scale='min(1920,iw)':-1:flags=lanczos:in_color_matrix=${matrix}:out_color_matrix=bt601:out_range=pc,format=yuvj444p`],
    still,
  ]);
  console.log(`Saved ${still}`);
}

writeFileSync(
  "lib/video-sizes.json",
  `{\n${Object.entries(sizes)
    .map(([src, size]) => `  ${JSON.stringify(src)}: ${JSON.stringify(size)}`)
    .join(",\n")}\n}\n`,
);
