# Pomodoro

A Pomodoro timer with work and break sessions, a progress bar and a notification when a session ends.

<img src="../docs/pomodoro.gif" alt="Pomodoro demo" width="720">

## Features

- Customizable work sessions (25 minutes by default)
- Automatic 5-minute breaks
- Color-coded timer states and a progress bar
- Desktop notification with sound when a session ends

## Install

### From source

```bash
git clone https://github.com/Azzarox/cli-tools.git
cd cli-tools/pomodoro
npm install
npm run build
npm link
```

## Usage

```bash
pomodoro                        # 25-minute work session
pomodoro --min=30               # custom work duration
pomodoro --mode=break           # start in break mode
pomodoro --min=45 --mode=work   # combine options
```

## Keys

| Key | Action |
| --- | --- |
| `s` | Start or stop the timer |
| `m` | Switch between work and break |
| `r` | Reset the timer |
| `q` | Quit |

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `--min` | number | 25 | Work session duration in minutes |
| `--mode` | string | `work` | Starting mode, `work` or `break` |

## Development

```bash
npm run dev      # watch mode
npm run build    # build
```

## License

Released under the [MIT License](../LICENSE).
