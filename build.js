const fs = require('fs');
const path = require('path');
const glob = require('glob');
const terser = require('terser');

async function build() {
  const files = glob.sync('{cheats,autoupdate}/**/*.js', { ignore: '**/*.min.js' });
  for (const file of files) {
    const code = fs.readFileSync(file, 'utf8');
    const result = await terser.minify(code);
    const outPath = path.join('dist', file.replace(/\.js$/, '.min.js'));
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, result.code, 'utf8');
  }
  console.log(`Minified ${files.length} files.`);
}

build().catch(err => {
  console.error(err);
  process.exit(1);
});
