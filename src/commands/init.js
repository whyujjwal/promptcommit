import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import inquirer from 'inquirer';

const DEFAULT_CONFIG = {
    project_name: path.basename(process.cwd()),
    version: "0.1.0",
    prompts_dir: "./prompts",
    envs: ["development", "production"],
    targets: {
        openai: {
            enabled: true,
            default_model: "gpt-4o"
        },
        anthropic: {
            enabled: false,
            default_model: "claude-3-5-sonnet-20240620"
        }
    },
    remote: {
        sync_url: "",
        project_id: ""
    }
};

export async function initCommand() {
    console.log(chalk.bold.blue('\n🚀 Initializing Prompt Commit Environment...\n'));

    // 1. Create promptcommit.json
    const configPath = path.join(process.cwd(), 'promptcommit.json');
    if (fs.existsSync(configPath)) {
        console.log(chalk.yellow('⚠️  promptcommit.json already exists. Skipping creation.'));
    } else {
        try {
            const answers = await inquirer.prompt([
                {
                    type: 'input',
                    name: 'project_name',
                    message: 'Project Name:',
                    default: DEFAULT_CONFIG.project_name
                },
                {
                    type: 'input',
                    name: 'prompts_dir',
                    message: 'Prompts Directory:',
                    default: DEFAULT_CONFIG.prompts_dir
                }
            ]);

            const config = { ...DEFAULT_CONFIG, ...answers };
            fs.writeFileSync(configPath, JSON.stringify(config, null, 2));
            console.log(chalk.green('✅ Created promptcommit.json'));

            // Update DEFAULT_CONFIG with answers for subsequent steps if needed
            DEFAULT_CONFIG.prompts_dir = answers.prompts_dir;

        } catch (error) {
            console.error(chalk.red('❌ Failed to create config file:', error));
            return;
        }
    }

    // 2. Create Prompts Directory
    const promptsDir = path.resolve(process.cwd(), DEFAULT_CONFIG.prompts_dir);
    if (!fs.existsSync(promptsDir)) {
        fs.mkdirSync(promptsDir, { recursive: true });
        console.log(chalk.green(`✅ Created directory: ${DEFAULT_CONFIG.prompts_dir}`));
    } else {
        console.log(chalk.dim(`ℹ️  Directory ${DEFAULT_CONFIG.prompts_dir} already exists`));
    }

    // 3. Create .pc Directory (for internal metadata/logs)
    const pcDir = path.resolve(process.cwd(), '.pc');
    if (!fs.existsSync(pcDir)) {
        fs.mkdirSync(pcDir, { recursive: true });
        console.log(chalk.green('✅ Created .pc/ directory'));
    }

    // 4. Check .env
    const envPath = path.join(process.cwd(), '.env');
    if (!fs.existsSync(envPath)) {
        console.log(chalk.yellow('⚠️  No .env file found. Creating a template...'));
        const envTemplate = `# Prompt Commit Keys
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
PC_REMOTE_TOKEN=
`;
        fs.writeFileSync(envPath, envTemplate);
        console.log(chalk.green('✅ Created .env template'));
    }

    // 5. Update .gitignore
    const gitignorePath = path.join(process.cwd(), '.gitignore');
    const ignoreEntries = ['\n# Prompt Commit', '.env', '.pc/', 'promptcommit.local.json'];

    let gitignoreContent = '';
    if (fs.existsSync(gitignorePath)) {
        gitignoreContent = fs.readFileSync(gitignorePath, 'utf-8');
    }

    const newEntries = ignoreEntries.filter(entry => !gitignoreContent.includes(entry.trim()));

    if (newEntries.length > 0) {
        fs.appendFileSync(gitignorePath, newEntries.join('\n') + '\n');
        console.log(chalk.green('✅ Updated .gitignore'));
    }

    console.log(chalk.bold.green('\n🎉 Prompt Commit initialization complete!'));
    console.log(chalk.dim('Run `pc new <name>` to create your first prompt.'));
}
