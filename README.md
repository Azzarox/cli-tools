<div align="center">

# CLI Tools

A collection of small, interactive command-line tools built as a hobby project.
The focus is on clean UX, fast feedback and experimenting with terminal interfaces using React.

[![npm](https://img.shields.io/npm/v/@azzarox/passgen?label=passgen&color=cb3837&logo=npm&logoColor=white)](https://www.npmjs.com/package/@azzarox/passgen)
[![MIT License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

</div>

| Tool | What it does | Get it |
| --- | --- | --- |
| [**Passgen**](#passgen) | Credential generator for passphrases, passwords and PINs | `npm install -g @azzarox/passgen` |
| [**Pomodoro**](#pomodoro) | Work and break timer with a progress bar | [Run from source](#run-from-source) |
| [**Todo**](#todo) | Terminal task manager | [Run from source](#run-from-source) |

---

## Passgen

A terminal generator for secure passphrases, passwords and PINs, with options you adjust live from the keyboard. Install it globally from npm and run it with `passgen`.

```bash
npm install -g @azzarox/passgen
passgen
```

<img src="docs/passgen.gif" alt="Passgen demo" width="720">

More details can be found in the [passgen README](passgen/README.md) or on [npm](https://www.npmjs.com/package/@azzarox/passgen).

---

## Pomodoro

A Pomodoro timer with work and break sessions, a progress bar and a notification when a session ends. Follow the [setup instructions](#run-from-source) to try it out.

<img src="docs/pomodoro.gif" alt="Pomodoro demo" width="720">

More details can be found in the [pomodoro README](pomodoro/README.md).

---

## Todo

A minimal terminal todo manager for adding, completing, deleting and filtering tasks. Follow the [setup instructions](#run-from-source) to try it out.

<img src="docs/todo.gif" alt="Todo demo" width="720">

More details can be found in the [todo README](todo/README.md).

---

## Run from source

To run any of the tools from source, clone the repository and follow the steps below.

```bash
git clone https://github.com/Azzarox/cli-tools.git
cd cli-tools/pomodoro   # or passgen, todo
npm install
npm run build
npm link
```

After `npm link` the command (`pomodoro`, `todo` or `passgen`) is available in the terminal.

---

## Tech stack

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Ink](https://img.shields.io/badge/Ink-000000?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![ava](https://img.shields.io/badge/ava-4B0CAC?logo=ava&logoColor=white)

---

## Purpose

The repository is a hands-on playground for terminal UX and Ink, built around small tools that are useful in everyday work.

## License

Released under the [MIT License](LICENSE).
