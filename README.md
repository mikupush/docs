# Miku Push! Documentation

This repository contains the English and Spanish documentation for the Miku Push! server and desktop application.

## Installation

```bash
npm install
```

## Local Development

Run one of these commands from the directory containing this README. Docusaurus serves one language at a time during development and reloads most changes automatically.

| Language | Command | Local URL |
| --- | --- | --- |
| English (default) | `npm run start` | [English documentation](http://localhost:3000/) |
| Spanish | `npm run start -- --locale es` | [Spanish documentation](http://localhost:3000/es/) |

To switch languages, stop the server with `Ctrl+C` and run the other command. To use the language selector without restarting, preview the build below.

## Build

```bash
npm run build
```

This command generates both languages in the `build` directory. To preview them together, stop the development server and run `npm run serve`. Open [the local site](http://localhost:3000/) and use the language selector in the navigation bar. Rebuild after editing the documentation to refresh this preview.

## Deployment

Using SSH:

```bash
USE_SSH=true npm run deploy
```

Not using SSH:

```bash
GIT_USER=<Your GitHub username> npm run deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
