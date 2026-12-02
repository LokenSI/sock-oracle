# 🧦 sock-oracle

> *"Every sock that enters the dryer is a sock that might not return."*
> *(The Oracle)*

A command-line oracle that asks you about your laundry and answers with real mathematics. It works out where your socks went, how many you have lost, and how long your drawer has left.

**Status:** seed. This repository starts as an idea and one passing test. Everything else will be designed, planned and built by AI agents running unattended, one task per fresh session, driven by [Superpowers Orchestrator](https://github.com/LokenSI). The section [How this was built](#how-this-was-built) will show the whole process once it is done.

## The idea

You open the oracle, and it questions you about your drawer.

```text
$ npx sock-oracle
The Sock Oracle stirs. Bring it your laundry, and it will bring you mathematics.
```

Then it prophesies, and every prophecy is a computation you can check by hand:

- **The Dryer's Appetite.** You tell it which unpaired socks you have found, by their numbered places in the drawer. It estimates how many the dryer has eaten, with the German tank estimator (the one the Allies used on serial numbers in the Second World War) and a confidence interval.
- **The Morning Gamble.** You draw socks blind in the dark. It gives the expected number of draws until you hold a matching pair, with the exact hypergeometric distribution and the drawer's own "birthday paradox".
- **The Long Unravelling.** It counts how many washes until the last pair breaks up: a coupon-collector problem, done backwards.
- **The Sock Apocalypse.** A seeded Monte Carlo simulation of the next 1000 laundry days, drawn as a histogram in the terminal.
- **Entropy of the Drawer.** The Shannon entropy of your socks, in bits, and a verdict on how chaotic you are.

Every number comes with its formula, so the oracle can show its working.

The rules for the build: TypeScript on Node 24 with no runtime dependencies, tests with `node --test`, and randomness only from a seeded generator, so a prophecy can be repeated.

## Running it

```sh
npm start     # consult the oracle
npm test      # check its mathematics
```

Requires Node 24 or later. Nothing needs installing.

## How this was built

*Filled in when the run is done.* It will describe:

1. **Brainstorm:** the idea above, turned into a design in an interactive session (`/orchestrator:brainstorm`).
2. **Plan:** the design turned into a task-by-task plan the driver can execute (`/orchestrator:plan`).
3. **Run:** each task executed unattended in a fresh Claude session, with progress, limits and cost tracked (`/orchestrator:run`).
4. **The receipts:** the models used (Claude Sonnet 5.5 and Claude Haiku 5.5), sessions, tokens, cost and time per task, and what went wrong and how it recovered.

## Licence

MIT, see [LICENSE](LICENSE).
