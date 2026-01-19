#!/usr/bin/env node

import { program } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';

console.log(
  chalk.green(
    figlet.textSync('PromptCommit', { horizontalLayout: 'full' })
  )
);

import { initCommand } from '../src/commands/init.js';
import { newCommand } from '../src/commands/new.js';
import { runCommand } from '../src/commands/run.js';
import { testCommand } from '../src/commands/test.js';
import { pushCommand } from '../src/commands/push.js';

program
  .command('init')
  .description('Initialize a new Prompt Commit project')
  .action(initCommand);

program
  .command('new <name>')
  .description('Create a new prompt file')
  .action(newCommand);

program
  .command('run <name>')
  .description('Run a prompt through the LLM')
  .action(runCommand);

program
  .command('test <name>')
  .description('Run test cases for a prompt')
  .action(testCommand);

program
  .command('push')
  .description('Push prompts to the remote registry')
  .action(pushCommand);

program.parse(process.argv);
