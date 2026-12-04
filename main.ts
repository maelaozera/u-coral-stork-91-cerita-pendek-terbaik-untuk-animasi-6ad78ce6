import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The entry: one original short story in Indonesian, written to be turned
// into an AI animation. Every afternoon a girl draws a chalk door on an
// alley wall for her brother, who left a year ago and never came home —
// and one evening the door opens from the other side. The chalk door is
// the story's one repeating visual symbol: drawn, knocked on three times,
// then opened by golden light, with a paper boat sliding through as proof
// that he has been drawing a door on his side too.
//
// Three beats, each one a shot an animator can draw:
//   1. the ritual — chalk dust on small fingers, three knocks, waiting;
//   2. the turn — the wall trembles, the chalk handle turns itself, golden
//      light spills out and a paper boat carries his handwriting;
//   3. the landing — she laughs through tears and answers with a window,
//      then a promise: tomorrow they draw a house together.
function buildStory(): string {
  const opening =
    "Setiap sore, Alia menggambar pintu di tembok gang dengan kapur putih. " +
    "Pintu untuk kakaknya, Bimo, yang pergi setahun lalu dan tak pernah pulang. " +
    "Ia menggambar gagang, engsel, bahkan ketukan tiga kali — tok, tok, tok — lalu menunggu. " +
    "Debu kapur menempel di jarinya, putih seperti salju pertama.";
  const turning =
    "Suatu sore, tembok itu bergetar. Gagang kapur berputar sendiri. " +
    "Pintu terbuka, dan dari celah cahaya keemasan, sebuah perahu kertas meluncur ke kakinya. " +
    "Cahaya itu hangat, seperti matahari yang pulang. " +
    "Di atasnya tertulis, dengan tulisan tangan yang ia kenali: " +
    "'Aku juga menggambar pintu di sini.'";
  const ending =
    "Alia tertawa sambil menangis. Ia mengambil kapur, " +
    "menggambar jendela di samping pintu itu, lalu menulis di bawahnya: " +
    "'Besok, kita gambar rumah.'";
  return [opening, turning, ending].join("\n\n");
}

// The competition gate: UTF-8 text of 1 to 1000 characters, not only
// white space. Fail loudly instead of shipping an invalid entry.
function checkGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry must be 1-1000 characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

function writeEntry(text: string): string {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
  return outputPath;
}

const story = buildStory();
checkGate(story);
const path = writeEntry(story);
console.log(`wrote ${[...story].length} characters to ${path}`);
