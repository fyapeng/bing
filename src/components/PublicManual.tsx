import { useState } from 'react';
import { chapters } from '../manual-catalog';

const aliases: Record<string, string[]> = {
  心房颤动: ['房颤', 'AF'], 心力衰竭: ['心衰'], 慢性阻塞性肺疾病: ['慢阻肺', 'COPD'],
  胃食管反流性疾病: ['GERD'], 阿尔茨海默病: ['阿尔茨海默症'], 磁共振: ['MRI'],
};
const normalize = (value: string) => value.normalize('NFKC').trim().toLowerCase();
const catalog = chapters.flatMap((chapter, index) => chapter.topics.map(([title, print]) => ({
  chapter: index, title, print, aliases: aliases[title] ?? [], volume: index < 13 ? '上册' : '下册',
})));

export function PublicManual() {
  const [term, setTerm] = useState('');
  const query = normalize(term);
  const matches = catalog.filter(row =>
    [row.title, chapters[row.chapter].title, ...row.aliases].some(label => normalize(label).includes(query))
  );

  return <section className="hall-sheet public-manual">
    <a href="/">← 返回病厅</a>
    <h1>医学资料查询</h1>
    <p>按病名、简称或章节查找《默克诊疗手册》2014 年中文版的卷册和印刷页码。</p>
    <label>检索目录
      <input type="search" value={term} onChange={e => setTerm(e.target.value)} placeholder="例如：房颤、胃肠道疾病"/>
    </label>
    <p role="status">{matches.length ? '共 ' + matches.length + ' 条目录记录' : '没有找到匹配的目录记录。试试病名或器官系统名称。'}</p>
    {chapters.map((chapter, index) => {
      const rows = matches.filter(row => row.chapter === index);
      if (!rows.length) return null;
      return <section key={chapter.first}><h2>{chapter.title}</h2><ul>{rows.map(row =>
        <li key={row.print}><span>{row.title}</span><span>{row.volume} · 第 {row.print} 页</span></li>
      )}</ul></section>;
    })}
  </section>;
}
