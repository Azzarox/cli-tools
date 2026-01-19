# 🍅 Pomodoro CLI

A simple and beautiful Pomodoro timer for your terminal. Stay focused, take breaks, and boost your productivity!

## Features

- Customizable work sessions (default: 25 minutes)
- Automatic break periods (5 minutes)
- Color-coded timer states
- Simple keyboard controls
- Audio notifications when sessions complete

## Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/pomodoro-cli
cd pomodoro-cli

# Install dependencies
npm install

# Link globally (makes 'pomodoro' command available everywhere)
npm link

# Run it!
pomodoro
```

## Usage

### Basic Commands

```bash
# Start with defaults (25 min work session)
pomodoro

# Custom work duration
pomodoro --min=30

# Start in break mode
pomodoro --mode=break

# Combine options
pomodoro --min=45 --mode=work
```

### Keyboard Controls

| Key | Action                          |
| --- | ------------------------------- |
| `s` | Start/Stop timer                |
| `m` | Toggle between work/break modes |
| `r` | Reset timer                     |
| `q` | Quit                            |

## Example Workflow

1. Run `pomodoro` to start a 25-minute work session
2. Press `s` to start the timer
3. Focus on your work until the timer completes
4. Timer automatically switches to a 5-minute break
5. Press `s` to start your break
6. Repeat!

## Options

| Option   | Type   | Default | Description                      |
| -------- | ------ | ------- | -------------------------------- |
| `--min`  | number | 25      | Work session duration in minutes |
| `--mode` | string | 'work'  | Starting mode: 'work' or 'break' |

## Development

```bash
# Run in development mode (auto-reload on changes)
npm run dev

# In another terminal, test your changes
pomodoro
```
