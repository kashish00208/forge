#!/usr/bin/env node
import { Command } from 'commander';
import { loadCommands } from './commands/github';
const program = new Command();
program
.name('forge')
.description('Autonomous CLI coding agent that plans, edits, and executes code directly from your terminal.')
.version('1.0.0');
loadCommands(program);
program.parse(process.argv);