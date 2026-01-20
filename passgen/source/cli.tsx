#!/usr/bin/env node
import React from 'react';
import {render} from 'ink';
import meow from 'meow';
import App from './app.js';

meow(
	`
	Usage
	  $ passgen

	Controls
	  up/down    Change word count (3-9)
	  s          Cycle separator (- . _ ! ? space)
	  C          Toggle capitalization
	  N          Toggle numbers
	  r          Regenerate passphrase
	  c          Copy to clipboard
`,
	{
		importMeta: import.meta,
	},
);

render(<App />);
