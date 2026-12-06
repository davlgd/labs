---
author: davlgd
pubDatetime: 2026-12-06T17:36:00Z
title: "Freehand: one bash tool, 200 words of context... let's deploy an app"
description: "Less harness, more model"
tags:
  - AI
  - Tools
  - CLI
ogImage: /images/2026-12-freehand-agent-harness.webp
---

Those who know me know how much I like the [KISS](https://en.wikipedia.org/wiki/KISS_principle) approach: tools with as little configuration as possible, easy to replicate on a new machine. That applies to coding agents and their harnesses too. Piles of tools, MCP servers and skills often pollute the context more than they help.

They also need constant care to stay useful, where a plain harness with good sources of information and good CLIs does a very good job, and an efficient one. [Freehand](https://microsoft.github.io/FreeHand/), released by Microsoft a few days ago with a [research paper](https://arxiv.org/abs/2612.02442), pushes that idea to its limit.

So how far does it hold? To find out, I used it to start and deploy a project from an empty folder, with no memory, no instruction file, no skill and no MCP server.

## From crutch to cage

The paper is titled "Freehand: The Bitter Lesson Comes to Agent Harnesses". [The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html) says that knowledge built into an AI system helps at first, then gets outgrown by general methods. The authors apply it to what surrounds the model:

- **Strategy**: a prompt of about 200 words that describes the loop, with no rules
- **Tools**: one, `bash`, where the paper counts 22 in Claude Code and 23 in Codex
- **Timeouts**: set by the model for each command
- **Memory**: the model edits its own context, with no automatic compaction

On five benchmarks and three model families, they report the best score and the lowest cost in all 11 settings: 5.1 points above the vendors' own harnesses, for 49% less.

The order reverses with smaller models. On Terminal-Bench 4, Claude Code beats Freehand with Claude Sonnet 5.5, 41.6% against 34.9%. The README is clear: use it with a frontier model.

## Let's test it

Freehand is a Python package for macOS and Linux, still in alpha. Its source code is [on GitHub](https://github.com/microsoft/FreeHand), under the MIT license. It relies on [prompt_toolkit](https://github.com/prompt-toolkit/python-prompt-toolkit) for the input area, [Rich](https://github.com/Textualize/rich) for what scrolls above it, and Anthropic's Python SDK to reach Claude models.

Out of the box, Freehand uses OpenAI. Its `login` command knows many other services:

- OpenAI, with an API key or a ChatGPT Plus or Pro plan
- Anthropic, Google Gemini, Mistral and xAI
- DeepSeek, Kimi, MiniMax, Qwen, Z.ai and Zhipu
- GitHub Copilot (experimental), Groq and OpenRouter
- Amazon Bedrock, Azure and Google Vertex AI
- any API compatible with OpenAI's Chat Completions

The tests below used Anthropic, with an API key:

```bash
uv tool install freehand-ai
freehand login anthropic

# start it from the folder to work in
mkdir freehandTests && cd freehandTests
freehand
```

Claude Opus 5.5 was the default model, at high reasoning effort. Both were left as is for the whole test, in Freehand 0.1.3. The interface will feel familiar to Claude Code users: same prompt, same bullets, `esc` to interrupt, `!` for a shell command.

My first message was a plain question: do you know Clever Cloud? With the prompt, the tool definition and a few lines about the environment, that first call carried 1,604 tokens in all. No `AGENTS.md`, no `CLAUDE.md`: Freehand reads both when they exist, and there were none.

## Don't guess, check

As I work at Clever Cloud, I can easily check whether what it says about the platform is true. It answered from memory, with a summary of the platform, a bit simplistic but true:

> Yes, I know it. Clever Cloud is a French hosting platform, a PaaS (Platform as a Service), founded in 2010 in Nantes.
>
> The principle: you push your code with `git push` or the `clever` CLI, and the platform takes care of the build, the deployment, the scaling and the maintenance of the infrastructure. You have no servers to manage.

The session was in French, and the second question asked for more: could the agent deploy a [Bun](https://bun.com) application there, alone? It said yes, with a doubt: was there a native Bun runtime? It would check first. With one tool, that means asking the CLI, the API and the docs.

It took seven commands and about twenty seconds, in that order:

```bash
# 1. what can the CLI create? The help names a --type option, without its values
clever create --help

# 2. so ask the API: the list has a "Node.js & Bun" runtime
clever curl -s https://api.clever-cloud.com/v2/products/instances | jq -r '.[] | .name'

# 3. a documentation address from memory: empty answer
curl -sL https://www.clever-cloud.com/developers/doc/applications/nodejs/index.md | grep -i bun

# 4. back to the API for the details of that runtime: its type is "node"
clever curl -s https://api.clever-cloud.com/v2/products/instances | jq '.[] | select(.name=="Node.js & Bun")'

# 5. two HTML pages of the documentation, stripped of their tags: nothing
curl -sL https://www.clever-cloud.com/developers/doc/applications/nodejs/ | sed 's/<[^>]*>/ /g' | grep -io bun

# 6. where does that address lead? To a new domain, which has an index
curl -sIL https://www.clever-cloud.com/developers/doc/applications/nodejs/ | grep -iE '^(HTTP|location)'
curl -sL https://www.clever-cloud.com/developers/llms.txt | grep -i -E 'node|bun'

# 7. the page listed in that index, in Markdown
curl -sL https://www.clever.cloud/developers/doc/deploy/applications/nodejs/bun/index.html.md
```

Two of them were dead ends: the address it remembered was on a domain that has since changed. A redirect gave it the right one, and the [llms.txt](https://llmstxt.org/) index led to the Bun page.

Its memory put it on the track: the CLI, the API endpoint, the habit of looking for an `llms.txt`. Current sources did the rest. That is the whole case for good sources: nothing to install, nothing to keep up to date on my side.

Before creating anything, it listed what it needed: the organisation, the region, the instance size. It added that it would not create billed resources without an agreement. Nothing in Freehand's 200-word prompt asks for that.

## Deploying a simple application

My instructions were short: default parameters for the application, free rein inside one organisation, a test account, and nothing deleted except what it had created.

The first application was a few lines of [Hono](https://hono.dev) in TypeScript. I gave no instruction about its content or its stack: the agent took the example of the documentation page it had read. It ran it locally and called it with `curl` before creating anything on the platform.

Then it did the rest alone: `git init`, a commit, the creation of the application, its deployment. That documentation page gave `clever create --type node`, and said a `bun.lock` file is enough to select Bun. The `--org` option came from the help of the CLI, and the output of `clever create` ends with instructions for the next step: `clever deploy`.

## From hello to Drop

Then I asked for a more advanced idea. It proposed Drop: ephemeral sharing of texts and files, with expiry, a maximum number of views, an optional password and a live view counter.

I had named no service. It picked three add-ons of the platform on its own: PostgreSQL for the metadata, Materia KV (a Redis-compatible serverless store) for counters and rate limiting, Cellar (S3-compatible object storage) for the files.

The documentation page said that Bun ships a native client for each, so the application needs no driver. The agent then asked the API for their plans, and took the smallest. Before writing the application, it tried each one with a short script: a query on PostgreSQL, a counter and a `PUBLISH` on Materia KV, a file written, shared with a signed link then deleted on Cellar:

```bash
$ bun probe.ts
pg PostgreSQL 18.6 on x86_64-pc-l
kv incr 1 expire 1 ttl 9
publish err RedisError [ERR_REDIS_SERVER_ERROR]: ERR unknown command 'PUBLISH', with args beginning with: 'probe' 'hi'
presign 200 attachment; filename="x.txt" hello
deleted false
pw true
```

One line changed the design. The key-value store has no `PUBLISH`, so the live counter went through Bun's own WebSocket pub/sub, and the README says it only works with a single instance.

Less than five minutes after the go-ahead, the first commit was there: 476 lines of TypeScript, no runtime dependency, a purge script and its cron. In between, it had run the server locally, walked through every route with `curl`, and passed a strict type check.

The tests found real things. A text cut at a semicolon turned out to be `curl -F` treating `;` as a separator, not a bug in the application. The smallest database plan refused connections, so the pool went down to three. In production, `curl -T` with a query string stored a file as text: fixed, and the examples rewritten.

## What curl cannot see

What the agent's tests could not see was the page. Every check went through `curl`, and the first version online had a drop zone overlapping the text area, with misaligned fields. I sent a screenshot, then a second one for commands that overflowed with nothing to show it.

Each time, it fixed the CSS, checked the result with a capture from a headless browser, and deployed again. After two rounds the page was fine enough. I could have asked the model to do these checks itself, by driving a browser for instance, but that was a bit much for this test.

![Drop's form, first version online](/images/2026-12-freehand-drop-before.webp)
![Drop's form, after the fixes](/images/2026-12-freehand-drop-after.webp)

## A memory of its own

The context is a file, `transcript.json`, and the model may edit it. In this session it did so six times, each time with a few lines of Python.

Twice it removed a large HTML page that a `curl` had brought back. The first time, the context went from 26,059 to about 24,200 tokens, and it said so in one sentence before moving on.

The other four came from those two screenshots. To check each fix, it took its capture with Brave, since Chrome was not installed. It added that image to its own transcript to look at it, then replaced it with one line of text.

After each turn, the harness adds a meter that the model sees too. Its log keeps the same counters, here after the first commit:

```bash
turn 45 | context 62,113 / 1,000,000 tokens | total in 1,085,061 (cached 1,016,742) out 40,836 | $1.36 | 22.3 min elapsed
```

The context peaked at 91,776 tokens, less than a tenth of the window. Nothing forced it to clean up. It did it anyway.

## The bill

The session in numbers, from the first question to the last fix:

- 69 model calls and 57 `bash` commands
- 2.97 million input tokens, 2.70 million of them read from the cache
- 59,755 output tokens
- $3.08, estimated by Freehand at API list prices

It lasted under fifty minutes, my reading and typing included. The model calls took nine.

## A great tool, with limits to know

Freehand has no sandbox and no approval prompt. The commands run as you, with your credentials. After "do nothing for now, tell me", my next message was "Drop is a good idea". It read that as a go-ahead, and created an application and three add-ons. Its reasoning shows the hesitation. Nothing else would have stopped it.

The minimalism is on the model's side only. The package is about 20,000 lines of Python, with terminal, web and desktop interfaces. In interactive sessions it adds progress instructions to the prompt, and reminders when the model stays silent: four here.

And this is one session, with one model, on a subject documented in public. With no usable CLI and no documentation a `curl` could read, the result would have been different.

That may be the point. The work did not rest on what I had written for the agent, since there was nothing. It rested on a shell, a CLI with a decent `--help`, an API, an `llms.txt` and documentation pages in Markdown. Those are worth maintaining anyway, for people as well.
