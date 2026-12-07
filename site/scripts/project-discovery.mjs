import { readFileSync, writeFileSync } from 'node:fs';

// Nimbus uses domain-root Skill URLs. A GitHub Pages project owns only its base path.
export function scopeProjectDiscovery(directory, base) {
  const updateJson = (file, update) => {
    const url = new URL(`.well-known/${file}`, directory);
    const data = JSON.parse(readFileSync(url, 'utf8'));
    update(data);
    writeFileSync(url, JSON.stringify(data, null, 2) + '\n');
  };
  const prefixSkillPath = (path) => path.startsWith('/.well-known/agent-skills/') ? base + path : path;

  updateJson('agent-skills/index.json', ({ skills }) => {
    for (const skill of skills) skill.url = prefixSkillPath(skill.url);
  });
  for (const file of ['ard.json', 'ai-catalog.json']) {
    updateJson(file, ({ entries }) => {
      for (const entry of entries) {
        const url = new URL(entry.url);
        url.pathname = prefixSkillPath(url.pathname);
        entry.url = url.href;
      }
    });
  }
}
