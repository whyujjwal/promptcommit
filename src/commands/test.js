import chalk from 'chalk';

export async function testCommand(name) {
    console.log(chalk.yellow(`🚧 pc test ${name} is under construction...`));
    console.log(chalk.dim('This runs test cases defined in the .prompt file against the LLM output.'));
}
