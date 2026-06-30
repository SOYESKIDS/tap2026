/* eslint-disable @typescript-eslint/no-require-imports */
const sharp = require('sharp');
const path = require('path');

const SRC = path.join(__dirname, '..', 'public', 'images');
const OUT = SRC;

async function whiteToTransparentTrim(inputFile, outputFile) {
  const input = path.join(SRC, inputFile);
  const img = sharp(input).ensureAlpha();
  const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const avg = (r + g + b) / 3;
    if (avg > 232) {
      const alpha = Math.max(0, 255 - (avg - 232) * 11);
      data[i + 3] = Math.min(data[i + 3], alpha);
    }
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 10 })
    .resize({ width: 600, withoutEnlargement: true })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, outputFile));
  console.log('done', outputFile);
}

async function trimKeep(inputFile, outputFile, maxWidth) {
  let pipeline = sharp(path.join(SRC, inputFile)).trim({ threshold: 10 });
  if (maxWidth) pipeline = pipeline.resize({ width: maxWidth, withoutEnlargement: true });
  await pipeline.png({ compressionLevel: 9 }).toFile(path.join(OUT, outputFile));
  console.log('done', outputFile);
}

async function resizePhoto(inputFile, outputFile, maxWidth = 1400) {
  await sharp(path.join(SRC, inputFile))
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT, outputFile));
  console.log('done', outputFile);
}

async function main() {
  await trimKeep('로고2.png', 'logo-horizontal.png');
  await trimKeep('로고1.png', 'logo-stacked.png');

  await trimKeep('캐릭터_메인.png', 'characters-group.png', 900);

  await whiteToTransparentTrim('캐릭터11.png', 'character-cat.png');
  await whiteToTransparentTrim('캐릭터33.png', 'character-elephant.png');
  await whiteToTransparentTrim('캐릭터44.png', 'character-monkey.png');
  await whiteToTransparentTrim('캐릭터55.png', 'character-dino.png');
  await whiteToTransparentTrim('캐릭터66.png', 'character-bear.png');

  await resizePhoto('발레수업1.JPG', 'class-ballet.jpg');
  await resizePhoto('요가수업1.JPG', 'class-yoga.jpg');
  await resizePhoto('수업사진1.JPG', 'class-art.jpg');
  await resizePhoto('체험수업1.JPG', 'class-experience.jpg');

  await resizePhoto('발레1.JPG', 'class-ballet-2.jpg');
  await resizePhoto('요가2.JPG', 'class-yoga-2.jpg');
  await resizePhoto('수업사진2.JPG', 'class-art-2.jpg');
  await resizePhoto('수업사진3.JPG', 'class-art-3.jpg');

  console.log('ALL DONE');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
