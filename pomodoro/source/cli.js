#!/usr/bin/env node
import React from 'react';
import {render} from 'ink';
import meow from 'meow';
import App from './app.js';

const cli = meow(
    `
    Usage
      $ pomodoro [options]

    Options
      --min <number>   Work session duration in minutes (default: 25)
      --mode <string>  Starting mode: 'work' or 'break' (default: 'work')

    Examples
      $ pomodoro
      Start with default settings (25 min work session)

      $ pomodoro --min=30
      Start with 30 minute work sessions

      $ pomodoro --mode=break
      Start in break mode (5 minutes)

      $ pomodoro --min=45 --mode=work
      Custom 45 minute work sessions

    Keyboard Controls
      s - Start/Stop timer
      m - Toggle between work/break modes
      r - Reset timer
      q - Quit (or Ctrl+C)

    About
      🍅 Pomodoro Timer - Focus on work, take breaks
      Work sessions: 25 minutes (customizable)
      Break sessions: 5 minutes
    `,
    {
        importMeta: import.meta,
        flags: {
            min: {
                type: 'number',
                alias: 'm',
            },
            mode: {
                type: 'string',
            },
        },
    },
);

render(<App {...cli.flags} />, {exitOnCtrlC: true});