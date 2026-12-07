# AI for Real Estate Agents — Beginner Manual

A beginner-friendly manual for real-estate agents who want to use free AI tools to write listing descriptions, client follow-up emails, open-house scripts, and market-update posts — without spending money and without compromising client privacy.

## Who this is for

Solo and small-team residential real-estate agents who are not technical, have no marketing budget, and want free AI tools they can run privately on their own laptop or in a free web tier.

Written by Dylan Asdale, a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026). Credit: Asdale Dynamics, LLC.

## What is in this repository

- `docs/` — Five beginner guide documents in Markdown:
  - `docs/listing-descriptions.md` — AI listing descriptions
  - `docs/client-followup.md` — Client follow-up emails
  - `docs/open-house.md` — Open-house scripts
  - `docs/market-update.md` — Market-update posts
  - `docs/privacy.md` — Privacy and safety for real-estate agents
- `site/` — A static HTML version of the same guides, ready to open in any browser or print.
- `site/style.css` — Shared styles for the HTML site.
- `README.md` — This file, with usage instructions.
- `LICENSE` — MIT license (Copyright (c) 2026 Asdale Dynamics, LLC).
- `package.json` — Node.js project with an offline test suite.
- `tests/site.test.js` — Tests that verify local links, word counts, and that source files contain no incomplete markers or filler text.
- `idea.md` — The idea record for this project (VERDICT: BUILD).
- `STATUS.md` — What was built, how to run it, verification results, and known gaps.

## Usage

You can read the guides in Markdown or open the HTML site in a browser.

### Option 1: Read the Markdown guides

Open any guide directly:

```
# Listing descriptions
cat docs/listing-descriptions.md

# Client follow-up emails
cat docs/client-followup.md

# Open-house scripts
cat docs/open-house.md

# Market-update posts
cat docs/market-update.md

# Privacy and safety
cat docs/privacy.md
```

Or view them in your text editor of choice.

### Option 2: Open the static HTML site

Open the landing page in your default browser:

```
# macOS
open site/index.html

# Linux
xdg-open site/index.html

# Windows
start site/index.html
```

Then navigate between guides using the menu at the top of each page. Every page links to the others with working local links.

### Option 3: Print a guide for your desk

Open any HTML page in your browser and press `Ctrl+P` (or `Cmd+P` on Mac) to print. Each guide includes a printable script sheet at the end.

## How to use the guides

1. Start with `docs/privacy.md` (or `site/privacy.html`) to learn the privacy rule.
2. Pick the guide that matches the task you need this week.
3. Copy the prompt from the guide and paste it into a free AI tool:
   - Google Gemini (gemini.google.com)
   - Claude by Anthropic (claude.ai)
   - Microsoft Copilot (copilot.microsoft.com)
   - Meta AI (meta.ai)
   - Or run locally with Ollama (ollama.com) or LM Studio (lmstudio.ai)
4. Fill in the brackets from your own notes. Never paste client names, addresses, phone numbers, or financial details into a public AI chat.
5. Edit the output, add real private data yourself, and publish.

## Privacy rule

**Never paste a client's name, phone number, email address, street address, or financial details into a public AI chat.** Use placeholders like [NAME] and [ADDRESS] instead, and fill in the real data yourself after copying out of the AI tool.

## Run the tests

This project includes an offline Node.js test suite. Install dependencies and run it:

```
npm install
npm test
```

The tests verify that:
- every Markdown guide has 3000+ words,
- at least 3 guides exist,
- all local links in the HTML site point to existing files,
- the README has a Usage section with copy-paste commands,
- the LICENSE contains the exact copyright line,
- the source files contain no incomplete markers or filler text.

## Credit

Credit: Asdale Dynamics, LLC (Indiana, formed October 2026). This manual is educational and is not legal, financial, or real-estate advice.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE` for details.
