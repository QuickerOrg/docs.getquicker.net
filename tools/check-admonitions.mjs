import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

// 只检查实际生成的正文。示例里的 Markdown、脚本和注释不属于提示框。
export function leakedMarkers(html) {
  if (!html.includes(':::')) return [];
  const text = html
    .replace(/<!--[\s\S]*?-->|<(pre|code|script|style|textarea)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<\/?(?:p|div|li|br|blockquote|td|th|h[1-6])\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '');
  return text.split(/\r?\n/).map(line => line.trim())
    .filter(line => /^:{3,}(?:[a-z][\w-]*.*)?$/i.test(line));
}

function checkBuild() {
  const root = fileURLToPath(new URL('../build/', import.meta.url));
  const pages = fs.readdirSync(root, {recursive: true}).filter(file => file.endsWith('.html'));
  if (!pages.length) throw new Error('未找到构建后的 HTML 页面。');
  let failures = 0;
  for (const file of pages) {
    const markers = leakedMarkers(fs.readFileSync(path.join(root, file), 'utf8'));
    if (!markers.length) continue;
    failures++;
    console.error(file, markers.map(line => line.slice(0, 100)));
  }
  if (failures) {
    throw new Error(failures + ' 个页面显示了未解析的提示框标记。请用 :::note[标题]，示例请放在代码块中。');
  }
  console.log('提示框渲染检查通过，共检查 ' + pages.length + ' 个 HTML 页面。');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) checkBuild();
