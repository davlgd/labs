---
author: davlgd
pubDatetime: 2026-12-29T08:42:00Z
title: "zsh: one line to stop losing your coding agent's searches"
description: "Lost in expansion"
tags:
  - Shell
  - AI
  - macOS
  - Tools
ogImage: /images/2026-12-zsh-no-matches-found.webp
---

What would a shell made for AI agents look like? I've been playing with the idea lately, but I first wanted to know what goes wrong with the ones they use today. So I asked Claude to dig into its own logs and count the failures.

The main culprit is a language problem. Claude writes bash, like most coding agents, but on a Mac its commands run in [zsh](https://www.zsh.org/), [the default shell](https://support.apple.com/en-us/102360) since 2019.

The two look alike, until a pair of quotes is missing. Since April, 1,411 of Claude's searches never started because of that, and they were still reported as successful.

One line of configuration brings them back.

## One command, two shells

Here is a tiny project, with one `TODO` to find:

```bash
$ mkdir -p demo/src && cd demo
$ printf 'fn main() {\n    // TODO: handle errors\n}\n' > src/main.rs

$ bash -c 'grep -rn TODO src --include=*.rs'
src/main.rs:2:    // TODO: handle errors

$ zsh -c 'grep -rn TODO src --include=*.rs'
zsh:1: no matches found: --include=*.rs
```

`-r` searches the whole folder, `-n` prints line numbers and `--include` only keeps the files whose name matches `*.rs`. Without quotes, the shell tries to expand this pattern before `grep` starts. But no file here is called `--include=something.rs`. Bash passes the text as is, and `grep` gets its option. zsh refuses to run the command at all.

This comes from the [`NOMATCH` option](https://zsh.sourceforge.io/Doc/Release/Options.html), on by default. It makes sense for a person, who sees the message and fixes the command. But agents like to keep the output short, with a pipe:

```bash
$ zsh -c 'grep -rn TODO src --include=*.rs | head'; echo $?
zsh:1: no matches found: --include=*.rs
0
```

`$?` holds the last exit code, and 0 means success. For a pipeline, it's the code of the last command. Here `head` had nothing to read, but it ended without an error.

## How often does it happen?

Claude Code keeps its logs locally. On one of my machines, they hold 189,818 shell commands from April to December, including those of its sub-agents. About 180,000 of them were reported as successful. In 5% of those, a script could still recognize an error in the output. The first cause, close to one in three, is the message above.

Codex runs into it too, in 644 of its 73,153 tool results. Its logs rarely keep the exit code, so I don't know how many of these commands were reported as successful.

What happened next? Claude reviewed 60 of its own errors, picked at random, all causes included. About 48 were harmless or fixed right away. For the other 12, the logs show no reaction. I couldn't prove that any of them led to a wrong conclusion. But one error in five going by without a word is still too much.

I'm not the first to count. In October, a Claude Code user [opened an issue](https://github.com/anthropics/claude-code/issues/103027) about 2,570 zsh errors in 61,040 calls, three out of four with an exit code of 0. Others shared their own numbers in the comments... but it still happens.

## One line for all of them

With quotes, `--include='*.rs'` works in both shells. You can ask your agent to write it that way, but don't count on it. On the GitHub issue, a user counted 1,346 transcripts where the model had been told that its shell was zsh. The errors were there anyway.

A setting is more reliable, in your `~/.zshenv`:

```bash
# AI agents write bash: pass unmatched globs through, e.g. grep --include=*.rs
if [[ -n "$AI_AGENT$CLAUDECODE$CODEX_CI" ]]; then setopt NO_NOMATCH; fi
```

zsh reads this file each time it starts, even for a single command. `setopt NO_NOMATCH` turns the option off: a pattern without a match is passed as is, like in bash.

The test before it looks for at least one of these variables, set by the agents themselves:

- `CLAUDECODE` is [documented](https://code.claude.com/docs/en/env-vars) by Claude Code
- `CODEX_CI` comes from [the source code of Codex](https://github.com/openai/codex/blob/main/codex-rs/core/src/unified_exec/process_manager.rs), it may change
- `AI_AGENT` is [a shared convention](https://github.com/vercel/vercel/tree/main/packages/detect-agent) many agents use: Claude Code, OpenCode, Crush...

Your usual terminal doesn't change. The one in your IDE might, as the Claude Code extensions set `CLAUDECODE` there too. To check the setting without an agent:

```bash
$ CODEX_CI=1 zsh -c 'grep -rn TODO src --include=*.rs'
src/main.rs:2:    // TODO: handle errors
```

The same search then worked in real sessions of Claude Code 2.1.358 and Codex CLI 0.180.0.

## What it won't fix

`NO_NOMATCH` only changes what happens when a pattern matches nothing. zsh has other surprises for an agent, sometimes without any message:

```bash
$ bash -c 'image="me/app"; echo "$image:latest"'
me/app:latest

$ zsh -c 'image="me/app"; echo "$image:latest"'
me/appatest
```

zsh reads `:l` as a modifier that converts the value to lowercase, even between quotes. `${image}:latest` works in both shells.

On the same GitHub issue, a user explains how this trap made Claude push an image to a new public repository, under the wrong name. Twice.

And sometimes zsh is not to blame. Add a `build.rs` at the root of the project, as many Rust projects do, and look for the `.rs` files:

```bash
$ touch build.rs

$ bash -c 'find . -name *.rs'
./build.rs

$ bash -c "find . -name '*.rs'"
./build.rs
./src/main.rs
```

Without quotes, the pattern became `build.rs` before `find` could see it. `src/main.rs` is missing, there is no error message, and zsh gives exactly the same answer as bash.

No shell option will help you here. The old advice still holds, for agents and for the rest of us: quote your patterns.

## Or give them bash

Claude Code can also run its commands in bash. macOS still ships version 3.2, too old for some of them, so start with `brew install bash`. Then add this to `~/.claude/settings.json`:

```json
{
  "env": {
    "CLAUDE_CODE_SHELL": "/opt/homebrew/bin/bash"
  }
}
```

This is a more complete fix. The author of the GitHub issue had 949 zsh errors in 19,574 calls before the switch. In the 42,402 calls that followed, there were none.

Check the path first: on an Intel Mac, it's `/usr/local/bin/bash`. If it's wrong, Claude Code goes back to your default shell without a warning, according to a comment on the same issue.

Codex has no such setting on macOS and Linux yet, but [it has been requested](https://github.com/openai/codex/issues/65300). Until then, it uses your login shell. You can change it with `chsh`, but your terminal will follow.
