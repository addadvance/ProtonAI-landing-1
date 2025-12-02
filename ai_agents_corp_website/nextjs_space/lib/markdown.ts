import fs from 'fs';
import path from 'path';

export async function getMarkdownContent(filename: string): Promise<string> {
  try {
    const filePath = path.join(process.cwd(), 'public', 'content', filename);
    const content = fs.readFileSync(filePath, 'utf8');
    return content;
  } catch (error) {
    console.error(`Error reading markdown file ${filename}:`, error);
    return '';
  }
}

export function parseMarkdown(content: string) {
  const lines = content?.split('\n') ?? [];
  const sections: { title: string; content: string }[] = [];
  let currentSection: { title: string; content: string } | null = null;

  lines.forEach((line) => {
    if (line?.startsWith('# ')) {
      if (currentSection) {
        sections.push(currentSection);
      }
      currentSection = { title: line?.slice(2) ?? '', content: '' };
    } else if (line?.startsWith('## ')) {
      if (currentSection) {
        currentSection.content += `\n### ${line?.slice(3) ?? ''}\n`;
      }
    } else if (currentSection) {
      currentSection.content += line + '\n';
    }
  });

  if (currentSection) {
    sections.push(currentSection);
  }

  return sections;
}