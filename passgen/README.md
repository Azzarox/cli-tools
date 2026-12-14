# Passgen

A terminal generator for secure passphrases, passwords and PINs.

<img src="https://raw.githubusercontent.com/Azzarox/cli-tools/main/docs/passgen.gif" alt="Passgen demo" width="720">

## Features

- Passphrase, password and PIN modes
- Options adjusted live from the keyboard
- One-key copy to the clipboard
- Passphrases built from the EFF Large Wordlist

## Install

### From npm

```bash
npm install -g @azzarox/passgen
```

### From source

```bash
git clone https://github.com/Azzarox/cli-tools.git
cd cli-tools/passgen
npm install
npm run build
npm link
```

## Usage

```bash
passgen
passgen --help
```

## Keys

### General

| Key | Action |
| --- | --- |
| `r` | Regenerate |
| `c` | Copy to clipboard |
| `m` | Change mode |
| `q` / `Ctrl+C` | Exit |

### Passphrase mode

| Key | Action |
| --- | --- |
| `↑` / `↓` | Change word count (3-9) |
| `s` | Cycle separator (`-` `.` `_` `!` `?` space) |
| `Shift+C` | Toggle capitalization |
| `Shift+N` | Toggle numbers |

### Password mode

| Key | Action |
| --- | --- |
| `↑` / `↓` | Change password length (12-32) |
| `Shift+S` | Toggle symbols |
| `Shift+N` | Toggle numbers |

### PIN mode

| Key | Action |
| --- | --- |
| `↑` / `↓` | Change PIN length (6-10) |

## Development

```bash
npm run dev      # watch mode
npm run build    # build
npx ava          # run the tests
```

## Wordlist

Passphrases use the EFF Large Wordlist, provided by the Electronic Frontier Foundation and licensed under [CC BY 3.0 US](https://creativecommons.org/licenses/by/3.0/us/). It is included for offline use and can be downloaded again with:

```bash
curl https://www.eff.org/files/2016/07/18/eff_large_wordlist.txt -o source/data/wordlist.txt
```

## License

Released under the [MIT License](LICENSE).
