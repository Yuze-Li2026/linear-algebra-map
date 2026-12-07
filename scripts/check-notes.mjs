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
  .map((file) => {
    const path = join(notesDirectory, file);
    return [path, read(path)];
  }));
const readmePath = join(root, 'README.md');
const readme = read(readmePath);

function localLinks(doc, source) {
  return markdownLinks(doc)
    .filter((target) => !/^[a-z][\w+.-]*:/i.test(target) && !target.startsWith('#'))
    .map((target) => {
      const path = resolve(dirname(source), decodeURIComponent(target.split('#')[0]));
      check(existsSync(path), `${source} 相对链接失效：${target}`);
      return path;
    });
}

function noteLinks(doc, source) {
  return localLinks(doc, source).filter((path) => notes.has(path));
}

function checkMath(doc, name) {
  const displays = doc.match(/^\$\$$/gm) ?? [];
  check(displays.length % 2 === 0, `${name} 的独立公式定界符未配对`);
  doc.split('\n').forEach((line, index) => {
    const dollars = line.match(/(?<!\\)\$/g) ?? [];
    check(dollars.length % 2 === 0, `${name} 第 ${index + 1} 行的行内公式定界符未配对`);
  });
  for (const match of doc.matchAll(/\$\$([\s\S]*?)\$\$|\$([^$\n]+)\$/g)) {
    const formula = match[1] ?? match[2];
    const line = doc.slice(0, match.index).split('\n').length;
    check(match[2] === undefined || match.index === 0 || /\s/.test(doc[match.index - 1]),
      `${name} 第 ${line} 行的行内公式前应留空格，避免 GitHub 将定界符当作正文`);
    check(match[2] === undefined || !/\\begin\{/.test(formula),
      `${name} 第 ${line} 行的矩阵或对齐环境应放在独立公式块里`);
    check(!/\\[,;{}| ]/.test(formula),
      `${name} 第 ${line} 行包含 GitHub 会去掉反斜杠的命令，请改用具名 LaTeX 命令`);
    check(!/\\\\/.test(formula),
      `${name} 第 ${line} 行的矩阵或对齐环境请用 \\cr 换行，避免 GitHub 吞掉一条反斜杠`);
  }
}

const headings = ['一句话定义', '核心公式', '推导与说明', '例题与检验',
  '逻辑依赖', '后续概念', '简要总结', '课程资料'];
const prerequisites = new Map();
const successors = new Map();
for (const [path, doc] of notes) {
  const name = path.slice(notesDirectory.length + 1, -3);
  const actualHeadings = [...doc.matchAll(/^## (.+)$/gm)].map((match) => match[1]);
  check(doc.startsWith(`# ${name}\n`), `${name} 标题与文件名不同`);
  check(actualHeadings.join('|') === headings.join('|'), `${name} 的章节缺失或顺序有误`);
  for (const heading of headings) {
    check(section(doc, heading).trim(), `${name} 的「${heading}」为空`);
  }
  localLinks(doc, path);

  checkMath(doc, name);

  for (const [heading, graph] of [['逻辑依赖', prerequisites], ['后续概念', successors]]) {
    const targets = localLinks(section(doc, heading), path);
    const unique = new Set(targets);
    check(targets.every((target) => notes.has(target)), `${name} 的「${heading}」须指向知识点`);
    check(!unique.has(path) && targets.length === unique.size, `${name} 的「${heading}」包含自环或重复链接`);
    graph.set(path, unique);
  }
}
localLinks(readme, readmePath);
checkMath(readme, 'README.md');
for (const [note, before] of prerequisites) {
  for (const dependency of before) {
    check(successors.get(dependency)?.has(note), `依赖 ${dependency} → ${note} 缺少后续链接`);
  }
  for (const successor of successors.get(note)) {
    check(prerequisites.get(successor)?.has(note), `依赖 ${note} → ${successor} 缺少前置链接`);
  }
}

const depths = new Map();
const visiting = new Set();
function depth(note) {
  if (depths.has(note)) return depths.get(note);
  if (visiting.has(note)) {
    errors.push(`依赖图有环，涉及 ${note}`);
    return 0;
  }
  visiting.add(note);
  const result = 1 + Math.max(-1, ...[...(prerequisites.get(note) ?? [])].filter((p) => notes.has(p)).map(depth));
  visiting.delete(note);
  depths.set(note, result);
  return result;
}

const listed = new Map();
for (const row of section(readme, '依赖深度').matchAll(/^\| (\d+) \|.*$/gm)) {
  for (const note of noteLinks(row[0], readmePath)) {
    check(!listed.has(note), `依赖深度表重复列出 ${note}`);
    listed.set(note, Number(row[1]));
  }
}
for (const note of notes.keys()) {
  check(listed.get(note) === depth(note), `依赖深度表中的 ${note} 应位于第 ${depth(note)} 层`);
}

const expectedLectures = Array.from({ length: 34 }, (_, i) => String(i + 1));
expectedLectures.splice(24, 0, '24b');
const reviewLectures = new Set(['13', '24b', '32', '34']);
const indexedLectures = [];
const lecturesByNote = new Map([...notes.keys()].map((note) => [note, new Set()]));
for (const row of section(readme, '课程视频索引').matchAll(/^\| (\d+b?) \|.*$/gm)) {
  const id = row[1];
  indexedLectures.push(id);
  check(lecturesIn(row[0]).join() === id, `索引第 ${id} 讲的视频链接不匹配`);
  const targets = noteLinks(row[0], readmePath);
  check(reviewLectures.has(id) === (targets.length === 0), `索引第 ${id} 讲的知识点映射有误`);
  for (const note of targets) lecturesByNote.get(note)?.add(id);
}
check(indexedLectures.join() === expectedLectures.join(), '课程索引的讲次不全或顺序有误');
for (const [note, doc] of notes) {
  const ids = lecturesIn(section(doc, '课程资料'));
  check(ids.length > 0 && compareSets(new Set(ids), lecturesByNote.get(note)), `课程索引与 ${note} 的课程资料不匹配`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  const edges = [...prerequisites.values()].reduce((sum, values) => sum + values.size, 0);
  console.log(`通过：${notes.size} 篇笔记、${edges} 条依赖、${indexedLectures.length} 段课程视频。`);
}
