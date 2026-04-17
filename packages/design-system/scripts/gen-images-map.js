const fs = require('fs');
const path = require('path');

const ASSETS_DIR = path.resolve(__dirname, '../assets/images');
const OUT_FILE = path.resolve(__dirname, '../src/resources/images.ts');

const ALLOWED_EXT = new Set(['.png', '.jpg', '.jpeg', '.webp', '.gif']);
const SCALE_SUFFIX_RE = /@(\d+)x(?=\.)/;

function isScaleVariant(fileName) {
  return SCALE_SUFFIX_RE.test(fileName);
}

function toKeyName(name) {
  return name
    .replace(/\.[^/.]+$/, '')
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, ch) => ch.toUpperCase())
    .replace(/^[A-Z]/, m => m.toLowerCase());
}

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];

  for (const entry of entries) {
    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files = files.concat(walk(full));
    } else {
      const ext = path.extname(entry.name).toLowerCase();

      if (ALLOWED_EXT.has(ext)) {
        files.push(full);
      }
    }
  }

  return files;
}

function makeKeyFromRelative(rel) {
  const parts = rel.split(path.sep).map((part, index, arr) => {
    if (index === arr.length - 1) {
      return toKeyName(part);
    }

    return part.replace(/[^a-zA-Z0-9]+/g, '_');
  });

  return parts.join('_');
}

function generate() {
  if (!fs.existsSync(ASSETS_DIR)) {
    console.error(`Not found: ${ASSETS_DIR}`);
    process.exit(1);
  }

  const all = walk(ASSETS_DIR).sort();
  const baseFiles = all.filter(file => !isScaleVariant(path.basename(file)));

  const dirToFiles = new Map();

  for (const file of all) {
    const dir = path.dirname(file);

    if (!dirToFiles.has(dir)) {
      dirToFiles.set(dir, []);
    }

    dirToFiles.get(dir).push(path.basename(file));
  }

  for (const [dir, names] of dirToFiles) {
    const scales = names.filter(name => isScaleVariant(name));

    if (scales.length) {
      for (const scaleName of scales) {
        const baseName = scaleName.replace(SCALE_SUFFIX_RE, '');

        if (!names.includes(baseName)) {
          console.warn(
            `Warning: missing base image for scale variant ${path.join(
              dir,
              scaleName,
            )}; expected "${baseName}"`,
          );
        }
      }
    }
  }

  const lines = [];
  lines.push('// AUTO-GENERATED FILE. DO NOT EDIT.');
  lines.push('// Run: yarn images');
  lines.push('');
  lines.push('export const IMAGES = {');

  for (const full of baseFiles) {
    const relFromOut = path
      .relative(path.dirname(OUT_FILE), full)
      .split(path.sep)
      .join('/');
    const key = makeKeyFromRelative(path.relative(ASSETS_DIR, full));

    lines.push(`  ${key}: require('${relFromOut}'),`);
  }

  lines.push('} as const;');
  lines.push('');
  lines.push('export type ImageKeys = keyof typeof IMAGES;');
  lines.push('');

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, lines.join('\n'), 'utf8');
  console.log(`Generated ${OUT_FILE} with ${baseFiles.length} images.`);
}

generate();
