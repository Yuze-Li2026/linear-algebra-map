import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const notesDirectory = join(root, 'concepts');
const errors = [];
const check = (condition, message) => {
  if (!condition) errors.push(message);
};
const read = (file) => readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const section = (doc, heading) => doc.split(`\n## ${heading}\n`)[1]?.split('\n## ')[0] ?? '';
const markdownLinks = (doc) => [...doc.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)].map((match) => match[1]);
const compareSets = (a, b) => a.size === b.size && [...a].every((value) => b.has(value));
const lecturesIn = (doc) => markdownLinks(doc).flatMap((target) => {
  const lecture = target.match(/^https:\/\/ocw\.mit\.edu\/courses\/18-06-linear-algebra-spring-2010\/resources\/lecture-(\d+b?)-/);
  return lecture ? [lecture[1]] : [];
});

const notes = new Map(readdirSync(notesDirectory)
  .filter((file) => file.endsWith('.md'))
  .sort()
  .map((file) => {
    const path = join(notesDirectory, file);
    return [path, read(path)];
  }));

const readmePath = join(root, 'README.md');
const readme = read(readmePath);
const zhReadmePath = join(root, 'README.zh-CN.md');
const zhReadme = existsSync(zhReadmePath) ? read(zhReadmePath) : '';

function localLinks(doc, source) {
  return markdownLinks(doc)
    .filter((target) => !/^[a-z][\w+.-]*:/i.test(target) && !target.startsWith('#'))
    .map((target) => {
      const path = resolve(dirname(source), decodeURIComponent(target.split('#')[0]));
      check(existsSync(path), `${source} broken relative link: ${target}`);
      return path;
    });
}

function noteLinks(doc, source) {
  return localLinks(doc, source).filter((path) => notes.has(path));
}

function checkMath(doc, name) {
  const displays = doc.match(/^\$\$$/gm) ?? [];
  check(displays.length % 2 === 0, `${name} unbalanced display math delimiters`);
  doc.split('\n').forEach((line, index) => {
    const dollars = line.match(/(?<!\\)\$/g) ?? [];
    check(dollars.length % 2 === 0, `${name} line ${index + 1} unbalanced inline math delimiters`);
  });
  for (const match of doc.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g)) {
    const formula = match[1] ?? match[2];
    const line = doc.slice(0, match.index).split('\n').length;
    check(match[2] === undefined || match.index === 0 || /\s/.test(doc[match.index - 1]),
      `${name} line ${line} missing leading space before inline math`);
    check(match[2] === undefined || !/\\begin\{/.test(formula),
      `${name} line ${line} matrix/align environment must be in display math`);
    check(!/\\[,;{}| ]/.test(formula),
      `${name} line ${line} uses backslash escape stripped by GitHub Markdown`);
    check(!/\\\\/.test(formula),
      `${name} line ${line} should use \\cr instead of \\\\ in matrices/aligned blocks`);
  }
}

const headings = ['一句话定义', '核心公式', '推导与说明', '例题与检验',
  '逻辑依赖', '后续概念', '简要总结', '课程资料'];
const prerequisites = new Map();
const successors = new Map();

for (const [path, doc] of notes) {
  const slug = path.slice(notesDirectory.length + 1, -3);
  check(/^[a-z0-9-]+$/.test(slug), `${slug}.md must use lowercase ASCII kebab-case filename`);
  const titleMatch = doc.match(/^# ([^\n]+)\n/);
  check(Boolean(titleMatch && titleMatch[1].trim()), `${slug}.md missing H1 title`);
  const actualHeadings = [...doc.matchAll(/^## (.+)$/gm)].map((match) => match[1]);
  check(actualHeadings.join('|') === headings.join('|'), `${slug}.md missing or misordered sections`);
  for (const heading of headings) {
    check(section(doc, heading).trim(), `${slug}.md section "${heading}" is empty`);
  }
  localLinks(doc, path);
  checkMath(doc, slug);

  for (const [heading, graph] of [['逻辑依赖', prerequisites], ['后续概念', successors]]) {
    const targets = localLinks(section(doc, heading), path);
    const unique = new Set(targets);
    check(targets.every((target) => notes.has(target)), `${slug}.md "${heading}" must link to concept notes`);
    check(!unique.has(path) && targets.length === unique.size, `${slug}.md "${heading}" has self-loop or duplicate link`);
    graph.set(path, unique);
  }
}

localLinks(readme, readmePath);
checkMath(readme, 'README.md');
if (zhReadme) {
  localLinks(zhReadme, zhReadmePath);
  checkMath(zhReadme, 'README.zh-CN.md');
}

for (const [note, before] of prerequisites) {
  for (const dependency of before) {
    check(successors.get(dependency)?.has(note), `Edge ${dependency} -> ${note} missing successor backlink`);
  }
  for (const successor of successors.get(note)) {
    check(prerequisites.get(successor)?.has(note), `Edge ${note} -> ${successor} missing prerequisite backlink`);
  }
}

const depths = new Map();
const visiting = new Set();
function depth(note) {
  if (depths.has(note)) return depths.get(note);
  if (visiting.has(note)) {
    errors.push(`Cycle detected in dependency graph involving ${note}`);
    return 0;
  }
  visiting.add(note);
  const result = 1 + Math.max(-1, ...[...(prerequisites.get(note) ?? [])].filter((p) => notes.has(p)).map(depth));
  visiting.delete(note);
  depths.set(note, result);
  return result;
}

const depthHeading = section(readme, 'Dependency Depth') ? 'Dependency Depth' : '依赖深度';
const listed = new Map();
for (const row of section(readme, depthHeading).matchAll(/^\| (\d+) \|.*$/gm)) {
  for (const note of noteLinks(row[0], readmePath)) {
    check(!listed.has(note), `Dependency depth table duplicates ${note}`);
    listed.set(note, Number(row[1]));
  }
}
for (const note of notes.keys()) {
  check(listed.get(note) === depth(note), `Dependency depth table for ${note} should be depth ${depth(note)}`);
}

const expectedLectures = Array.from({ length: 34 }, (_, i) => String(i + 1));
expectedLectures.splice(24, 0, '24b');
const reviewLectures = new Set(['13', '24b', '32', '34']);
const lectureHeading = section(readme, 'Lecture Video Index') ? 'Lecture Video Index' : '课程视频索引';
const indexedLectures = [];
const lecturesByNote = new Map([...notes.keys()].map((note) => [note, new Set()]));
for (const row of section(readme, lectureHeading).matchAll(/^\| (\d+b?) \|.*$/gm)) {
  const id = row[1];
  indexedLectures.push(id);
  check(lecturesIn(row[0]).join() === id, `Lecture ${id} OCW link mismatch`);
  const targets = noteLinks(row[0], readmePath);
  check(reviewLectures.has(id) === (targets.length === 0), `Lecture ${id} concept mapping mismatch`);
  for (const note of targets) lecturesByNote.get(note)?.add(id);
}
check(indexedLectures.join() === expectedLectures.join(), 'Lecture video index incomplete or out of order');
for (const [note, doc] of notes) {
  const ids = lecturesIn(section(doc, '课程资料'));
  check(ids.length > 0 && compareSets(new Set(ids), lecturesByNote.get(note)), `Lecture index mismatch with ${note}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  const edges = [...prerequisites.values()].reduce((sum, values) => sum + values.size, 0);
  console.log(`PASS: ${notes.size} concepts, ${edges} edges, ${indexedLectures.length} lectures verified.`);
}
