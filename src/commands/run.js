import chalk from 'chalk';

export async function runCommand(name) {
    console.log(chalk.yellow(`🚧 pc run ${name} is under construction...`));
    console.log(chalk.dim('This checks the .prompt file, compiles variables, and calls the LLM API.'));
}
