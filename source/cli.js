#!/usr/bin/env node
import React from 'react';
import {render} from 'ink';
import meow from 'meow';
import App from './app.js';

const cli = meow(
	`
		Usage
		  $ pomodoro

		Options
			--name  Your name
			--age  Your age
			--gender  Your gender
		Examples
		  $ pomodoro --name=Jane
		  Hello, Jane
	`,
	{
		importMeta: import.meta,
	},
);

render(<App {...cli.flags} />);
