# cart-demo

A small shopping cart library with one bug, for trying [Temrax](https://github.com/temrax/temrax).

Known issue: the total of an empty cart is wrong. This prints an error instead of `0`:

```sh
node -e "import('./src/cart.js').then(m => console.log(m.cartTotal([]))).catch(e => console.log(e.message))"
```

## Try it

You need Git, a signed-in [GitHub CLI](https://cli.github.com), Node.js 24.12 or later 24.x, or 26.x,
and Claude Code, Codex or Antigravity. Make your own copy and set it up:

```sh
gh repo create cart-demo --template temrax/cart-demo --private --clone
cd cart-demo
npx temrax init
```

Then open the folder in your coding agent and give it this task:

```text
Commit and push the Temrax setup to main. Then fix the total of an empty cart, which must be 0, add a test and deliver the change.
```

The agent opens a pull request. Temrax runs the tests on the pushed commit and merges it only if
they pass. Asking for delivery allows the agent to merge.

Licensed under the [Apache License, Version 2.0](LICENSE).
