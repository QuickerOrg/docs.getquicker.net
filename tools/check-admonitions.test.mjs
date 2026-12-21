import assert from 'node:assert/strict';
import test from 'node:test';
import {leakedMarkers} from './check-admonitions.mjs';

test('捕获标题和正文被合并为一段的提示框', () => {
  assert.deepEqual(leakedMarkers('<p>:::caution 启用前先了解记录范围\n内容\n:::</p>'),
    [':::caution 启用前先了解记录范围', ':::']);
});

test('捕获分段、单独结束符和未知类型', () => {
  assert.deepEqual(leakedMarkers('<p><b>:::note</b> 标题</p><p>说明</p><p>:::</p>'),
    [':::note 标题', ':::']);
  assert.deepEqual(leakedMarkers('<p>:::warnng[标题]</p>'), [':::warnng[标题]']);
  assert.deepEqual(leakedMarkers('<p>说明</p><p>:::</p>'), [':::']);
});

test('允许正常提示框、代码示例、非正文内容和行内冒号', () => {
  const html = '<div class="theme-admonition theme-admonition-warning"><p>注意</p></div>' +
    '<pre><code>:::note 示例\n:::</code></pre><p><code>:::tip</code></p>' +
    '<script>\n:::note\n</script><!-- :::note --> <p>示例 ::: 文字</p>';
  assert.deepEqual(leakedMarkers(html), []);
});
