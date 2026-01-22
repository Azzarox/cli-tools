#!/usr/bin/env node
import React from 'react';
import {render} from 'ink';
import meow from 'meow';
import App from './app.js';

meow(
	`
Usage
  $ passgen

Modes
  passphrase   Word-based passphrase (default)
  password     Random character password
  PIN          Numeric PIN

Global controls
  r            Regenerate
  c            Copy to clipboard
  m            Change mode
  q / Ctrl+C   Exit

Passphrase mode
  ↑ / ↓        Change word count (3–9)
  s            Cycle separator (- . _ ! ? space)
  Shift+C      Toggle capitalization
  Shift+N      Toggle numbers

Password mode
  ↑ / ↓        Change length (12-32)
  Shift+S      Toggle symbols
  Shift+N      Toggle numbers

PIN mode
  ↑ / ↓        Change length (6-10)

Tips
  • Use 'm' to switch modes interactively
  • Press 'q' or 'Ctrl+C' to exit.
`,
	{
		importMeta: import.meta,
	},
);
render(<App />, {exitOnCtrlC: true});
