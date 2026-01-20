# Passphrase Generator

Interactive CLI passphrase generator using the EFF Diceware wordlist.

## Install

```bash
git clone <repo>
cd passgen
npm install
npm run build
npm link
```

## Usage

```
$ passgen
```

### Controls

| Key | Action |
|-----|--------|
| up/down | Change word count (3-9) |
| s | Cycle separator (- . _ ! ? space) |
| C | Toggle capitalization |
| N | Toggle numbers |
| r | Regenerate passphrase |
| c | Copy to clipboard |

## Wordlist

Uses the EFF large wordlist for generating secure, memorable passphrases.

```bash
curl https://www.eff.org/files/2016/07/18/eff_large_wordlist.txt -o source/data/wordlist.txt
```

## Development

```bash
npm run dev      # Watch mode
npm run build    # Build
npm link         # Link globally after build
```
