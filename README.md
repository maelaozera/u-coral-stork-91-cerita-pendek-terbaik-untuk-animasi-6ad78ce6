# Cerita Pendek Terbaik untuk Animasi AI

[![make.fun · u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![rank](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/maelaozera/pintu-kapur-20261204/rank.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)
[![reward](https://make.fun/badge/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6/maelaozera/pintu-kapur-20261204/reward.svg)](https://make.fun/bounty/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6?utm_source=github&utm_medium=readme&utm_campaign=u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6)

An entry for the [Cerita Pendek Terbaik untuk Animasi AI](https://make.fun/c/u-coral-stork-91-cerita-pendek-terbaik-untuk-animasi-6ad78ce6) competition on make.fun.

## The entry

`main.ts` writes a single original short story in Indonesian to
`/output/entry.txt`: "Pintu Kapur". Every afternoon, Alia draws a door on
an alley wall in white chalk for her brother Bimo, who left a year ago and
never came home. One evening the chalk handle turns by itself, the door
opens onto golden light, and a paper boat slides through carrying his
handwriting: he has been drawing a door on his side too.

> Setiap sore, Alia menggambar pintu di tembok gang dengan kapur putih.
> Pintu untuk kakaknya, Bimo, yang pergi setahun lalu dan tak pernah pulang.
> Ia menggambar gagang, engsel, bahkan ketukan tiga kali — tok, tok, tok —
> lalu menunggu. Debu kapur menempel di jarinya, putih seperti salju pertama.
>
> Suatu sore, tembok itu bergetar. Gagang kapur berputar sendiri. Pintu
> terbuka, dan dari celah cahaya keemasan, sebuah perahu kertas meluncur ke
> kakinya. Cahaya itu hangat, seperti matahari yang pulang. Di atasnya
> tertulis, dengan tulisan tangan yang ia kenali: 'Aku juga menggambar
> pintu di sini.'
>
> Alia tertawa sambil menangis. Ia mengambil kapur, menggambar jendela di
> samping pintu itu, lalu menulis di bawahnya: 'Besok, kita gambar rumah.'

The story is 738 characters — inside the competition gate of 1 to 1000
characters of UTF-8 text. One repeating visual symbol (the chalk door),
three drawable beats (the ritual, the opening, the answer), and an ending
that lands on hope instead of loss.

## Running it

Requires Node.js 22 or later. No dependencies to install.

```sh
node --experimental-strip-types main.ts
# or, with a TypeScript runner:
npx tsx main.ts
```

The program writes the story to `/output/entry.txt` (override with the
`OUTPUT_DIR` environment variable) and validates the gate itself: the text
must be 1 to 1000 characters and not only white space, or the program
fails loudly instead of shipping an invalid entry.

## License

MIT — see [LICENSE](LICENSE).
