# Todo

A minimal terminal todo manager for adding, completing, deleting and filtering tasks.

<img src="../docs/todo.gif" alt="Todo demo" width="720">

## Features

- Add, complete and delete tasks
- Filter by all, completed or incomplete
- Separate view and add modes
- Keyboard-driven navigation

## Install

### From source

```bash
git clone https://github.com/Azzarox/cli-tools.git
cd cli-tools/todo
npm install
npm run build
npm link
```

## Usage

```bash
todo
```

## Keys

| Key | Action |
| --- | --- |
| `↑` / `↓` | Move between tasks |
| `Enter` | Toggle task completion |
| `a` | Switch to add mode |
| `v` | Switch to view mode |
| `d` | Delete the selected task |
| `f` | Cycle the filter (all, completed, incomplete) |
| `Esc` | Cancel adding a task |

## Development

```bash
npm run dev      # watch mode
npm run build    # build
```

## License

Released under the [MIT License](../LICENSE).
