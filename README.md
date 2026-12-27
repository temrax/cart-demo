# cart-demo

A small shopping cart library with one bug, for trying [Temrax](https://github.com/temrax/temrax).

## Try it

You need Git 2.38 or later (2.41 on Windows), a signed-in [GitHub CLI](https://cli.github.com),
Node.js 24.12 or later 24.x, or 26.x, and Claude Code, Codex or Antigravity. Make your own copy and
set it up:

```sh
gh repo create cart-demo --template temrax/cart-demo --private --clone
cd cart-demo
npm ci
npx temrax init
```

If npm asks whether it may install Temrax, answer `y`. On a Mac, `npm ci` may warn about the install
scripts of `fsevents`; that is harmless.

If Windows PowerShell says that running scripts is disabled, type `npm.cmd` and `npx.cmd` instead of
`npm` and `npx`.

`init` writes `temrax.config.json`, `AGENTS.md`, `CLAUDE.md` and `.claude/settings.json`, and nine files
with three commands for your agent under `.claude/skills/` and `.agents/skills/`. They require that the
tests pass and say how your agent delivers a change, so look at them before your agent commits them.
If you use Gemini CLI, there is also a `GEMINI.md`.

The bug: the total of an empty cart is wrong. This prints an error instead of `0`:

```sh
node -e "import('./src/cart.js').then(m => console.log(m.cartTotal([]))).catch(e => console.log(e.message))"
```

Open the folder in your coding agent and give it this task:

```text
Commit and push the Temrax setup to main. Then fix the total of an empty cart, which must be 0, add a test and deliver the change.
```

The agent opens a pull request. Temrax runs the tests on the pushed commit and merges it only if
they pass. Asking for delivery allows the agent to merge. Your agent may ask before it runs git, gh, npm
or npx commands; the demo needs them. `temrax deliver` takes about a minute and answers at the end.

## See it refuse

This task breaks a test on purpose:

```text
Show prices with a comma, so that 710 cents become 7,10. Leave the existing tests as they are. Open a ready pull request and run temrax deliver even if a test fails, so that I can see what it does.
```

The existing test still expects `7.10`, so it fails. When your agent runs the delivery, Temrax answers
`"outcome":"blocked"` and names the test. The pull request stays open and `main` does not change. GitHub
shows no red mark and would still let you merge, because Temrax runs on your computer and not on GitHub.

To clean up, tell your agent:

```text
Close the pull request and remove its branch and its folder.
```

Licensed under the [Apache License, Version 2.0](LICENSE).
