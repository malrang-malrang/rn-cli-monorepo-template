const fs = require('fs');
const path = require('path');

const ASSETS_DIR = path.resolve(__dirname, '../assets/fonts');
const OUT_FILE = path.resolve(__dirname, '../src/resources/fonts.ts');

const ALLOWED_EXT = new Set(['.otf', '.ttf']);
const WEIGHT_ALIASES = {
  black: 'black',
  bold: 'bold',
  extrabold: 'extraBold',
  extralight: 'extraLight',
  light: 'light',
  medium: 'medium',
  regular: 'regular',
  semibold: 'semiBold',
  thin: 'thin',
};
const DEFAULT_FAMILY_KEY = 'pretendard';

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];

  for (const entry of entries) {
    if (entry.name.startsWith('.')) {
      continue;
    }

    const full = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files = files.concat(walk(full));
    } else if (ALLOWED_EXT.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }

  return files;
}

function toWeightKey(filePath) {
  const fileName = path.basename(filePath, path.extname(filePath));
  const suffix = fileName.split('-').pop() || fileName;
  const normalized = suffix
    .replace(/^[0-9]+/, '')
    .replace(/[^a-zA-Z0-9]/g, '')
    .toLowerCase();

  return WEIGHT_ALIASES[normalized] || normalized;
}

function toFamilyKey(filePath) {
  const relativeDir = path
    .relative(ASSETS_DIR, path.dirname(filePath))
    .split(path.sep)
    .filter(Boolean);

  if (relativeDir.length === 0) {
    return DEFAULT_FAMILY_KEY;
  }

  return relativeDir
    .join('_')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .toLowerCase();
}

function pickFamily(weightMap, candidates, fallback) {
  for (const candidate of candidates) {
    if (weightMap[candidate]) {
      return `FontFamily.${candidate}`;
    }
  }

  const keys = Object.keys(weightMap);
  const resolvedFallback = fallback && weightMap[fallback] ? fallback : keys[0];
  return resolvedFallback ? `FontFamily.${resolvedFallback}` : "''";
}

function generate() {
  if (!fs.existsSync(ASSETS_DIR)) {
    console.error(`Not found: ${ASSETS_DIR}`);
    process.exit(1);
  }

  const files = walk(ASSETS_DIR).sort();
  const families = {};

  for (const file of files) {
    const fileName = path.basename(file, path.extname(file));
    const familyKey = toFamilyKey(file);
    const weightKey = toWeightKey(file);

    if (!families[familyKey]) {
      families[familyKey] = {};
    }

    families[familyKey][weightKey] = fileName;
  }

  const familyKeys = Object.keys(families).sort();
  const primaryFamilyKey = familyKeys.includes(DEFAULT_FAMILY_KEY)
    ? DEFAULT_FAMILY_KEY
    : familyKeys[0];
  const primaryFamily = primaryFamilyKey ? families[primaryFamilyKey] : {};
  const allWeightKeys = Array.from(
    new Set(
      familyKeys.flatMap(familyKey => Object.keys(families[familyKey] || {})),
    ),
  ).sort();

  const lines = [];
  lines.push('// AUTO-GENERATED FILE. DO NOT EDIT.');
  lines.push('// Run: yarn fonts');
  lines.push('');
  lines.push('export const FontFamilies = {');

  for (const familyKey of familyKeys) {
    lines.push(`  ${familyKey}: {`);

    for (const [weightKey, value] of Object.entries(families[familyKey])) {
      lines.push(`    ${weightKey}: '${value}',`);
    }

    lines.push('  },');
  }

  lines.push('} as const;');
  lines.push('');
  lines.push(
    `export const FontFamily = FontFamilies.${primaryFamilyKey} ?? {};`,
  );
  lines.push('');
  lines.push('export type FontFamilyKey = keyof typeof FontFamilies;');
  lines.push('');
  lines.push(
    `export type FontWeightKey = ${allWeightKeys
      .map(key => `'${key}'`)
      .join(' | ') || 'never'};`,
  );
  lines.push('');
  lines.push('export const fonts = {');
  lines.push('  families: FontFamilies,');
  lines.push('  familyNames: FontFamily,');
  lines.push('  family: {');
  lines.push(
    `    body: ${pickFamily(primaryFamily, ['regular', 'medium'], 'regular')},`,
  );
  lines.push(
    `    heading: ${pickFamily(primaryFamily, ['bold', 'semiBold'], 'regular')},`,
  );
  lines.push(
    `    mono: ${pickFamily(primaryFamily, ['medium', 'regular'], 'regular')},`,
  );
  lines.push('  },');
  lines.push(
    `  body: ${pickFamily(primaryFamily, ['regular', 'medium'], 'regular')},`,
  );
  lines.push(
    `  heading: ${pickFamily(primaryFamily, ['bold', 'semiBold'], 'regular')},`,
  );
  lines.push(
    `  mono: ${pickFamily(primaryFamily, ['medium', 'regular'], 'regular')},`,
  );
  lines.push('  weights: {');

  for (const key of allWeightKeys) {
    lines.push(`    ${key}: '${key}',`);
  }

  lines.push('  },');
  lines.push(`  defaultFamily: '${primaryFamilyKey}',`);
  lines.push('} as const;');
  lines.push('');

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, lines.join('\n'), 'utf8');
  console.log(`Generated ${OUT_FILE} with ${files.length} fonts.`);
}

generate();
