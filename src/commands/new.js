import fs from 'fs';
import path from 'path';
import chalk from 'chalk';

export function newCommand(name) {
    if (!name) {
        console.error(chalk.red('❌ Please provide a prompt name. usage: pc new <name>'));
        return;
    }

    // Load config to find prompts dir (simplified for now)
    let promptsDir = './prompts';
    try {
        const config = JSON.parse(fs.readFileSync('promptcommit.json', 'utf-8'));
        if (config.prompts_dir) promptsDir = config.prompts_dir;
    } catch (e) {
        // ignore, use default
    }

    const filename = `${name}.prompt`;
    const filePath = path.join(promptsDir, filename);

    if (fs.existsSync(filePath)) {
        console.error(chalk.red(`❌ Prompt file already exists: ${filePath}`));
        return;
    }

    const template = `---
name: ${name}
version: 1.0.0
model: openai/gpt-4o
config:
  temperature: 0.7
  max_tokens: 1000
test_cases:
  - input:
      topic: "Quantum Computing"
    expected:
      contains: ["superposition"]
---

You are a helpful assistant acting as an explainer.
Explain the concept of {{topic}} to a 5 year old.
`;

    fs.writeFileSync(filePath, template);
    console.log(chalk.green(`✅ Created new prompt: ${filePath}`));
}
