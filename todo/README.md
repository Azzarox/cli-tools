# Todo CLI

Interactive terminal-based todo list built with Ink.
 
## Install

```bash
git clone <repo>
cd todo
npm install
npm run build
npm link
```

## Usage

```
$ todo
```

### Controls

| Key | Action |
|-----|--------|
| up/down | Navigate between todos |
| Enter | Toggle todo completion |
| a | Switch to Add mode |
| v | Switch to View mode |
| d | Delete selected todo |
| f | Cycle filter (All/Completed/Incomplete) |
| Escape | Cancel adding todo |

## Development

```bash
npm run dev      # Watch mode
npm run build    # Build
npm link         # Link globally after build
```
