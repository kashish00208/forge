#!/usr/bin/env node
// Entry point of application

import { Command } from 'commander';
import * as fs from 'fs';
import * as path from 'path';

const program = new Command();

program
	.name('forge')
	.description('Forge CLI - A tool for code generation and management')
	.version('1.0.0');

program
	.command('init')
	.description('Initialize a new project')
	.action(() => {
		const cwd = process.cwd();
		const configPath = path.join(cwd, 'forge.config.json');
		if (fs.existsSync(configPath)) {
			console.log('Project already initialized.');
		} else {
			fs.writeFileSync(configPath, JSON.stringify({ name: path.basename(cwd) }, null, 2));
			console.log('Project initialized.');
		}
	});

program
	.command('generate <type> <name>')
	.description('Generate a new component, module, or file')
	.action((type, name) => {
		// Example: generate a file
		const filePath = path.join(process.cwd(), `${name}.${type}.ts`);
		if (fs.existsSync(filePath)) {
			console.log(`${type} named ${name} already exists.`);
		} else {
			fs.writeFileSync(filePath, `// ${type} ${name}\n`);
			console.log(`${type} ${name} generated at ${filePath}`);
		}
	});

program
	.command('list')
	.description('List files in the current directory')
	.action(() => {
		const files = fs.readdirSync(process.cwd());
		files.forEach(f => console.log(f));
	});

program.parse(process.argv);
