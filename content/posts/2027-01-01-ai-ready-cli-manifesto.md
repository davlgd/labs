---
author: davlgd
pubDatetime: 2027-01-01T13:37:00Z
title: "A command is a sentence: a CLI manifesto for the age of agents"
description: "A New Year's resolution for our tools"
tags:
  - CLI
  - AI
  - Tools
ogImage: /images/2027-01-ai-ready-cli-manifesto.webp
---

Ask Git for the type of two objects, one of which doesn't exist:

```bash
$ printf '%s\n' HEAD no-such-object | git cat-file --batch-check='%(objecttype)'
commit
no-such-object missing

$ echo $?
0
```

Git answered both questions and found one object. The exit status of 0 only says that the batch was processed. To know whether both objects exist, a caller has to read the two lines. That is [documented](https://git-scm.com/docs/git-cat-file), and `git cat-file -e` does fail when the one object you ask for is missing.

The output is honest, but a script that stops at the 0 will believe that all went well.

## A 0 is not enough

For decades, it hardly mattered: somebody was watching, and would notice the odd line. Today, that somebody is often an agent. At best, it wastes time looping on a problem that should never have existed. At worst, it takes a 0 at face value and does something it can't undo, such as deleting the originals after a copy that never completed.

Once you've noticed such bad behavior in a command, you see it everywhere: a prompt that nobody can answer, an error that doesn't say how far the work went, a success that isn't one. Over the last few months, I found them in tools I use every day and, I have to admit, in my own.

Fixing them one by one wouldn't get me far. I had to decide what a good answer looks like: a tool should say what it did, what it didn't do, and what it needs. It sounds easy, until you try to spell it out for a timeout, a password or a deletion. So I did, rule after rule.

Following those rules is one of my resolutions for 2027, and my next CLI tools will have to live up to them. But why keep them to myself? They became a [manifesto](https://cli.isagenticready.com/): seven principles and twenty-six rules, with formats for humans and others for the agents they use.

Before getting to the list, let's see where it comes from. Three questions come back whenever a command doesn't go as planned: who takes over, can it run again, and who agreed to it? Git, `rm` and `sudo` already have answers, some better than others.

## Who picks up next?

When an agent gets stuck, or breaks something, a person steps back in. What do they need to know before restarting the job? They inherit a log of commands. A command is a sentence: you can read it and know what was asked, not what was done.

Some tools already say the rest. Git has two commits to apply here, the first conflicts:

```bash
$ git cherry-pick fix~1 fix
Auto-merging config.txt
CONFLICT (content): Merge conflict in config.txt
error: could not apply 97e13b4... raise timeout
hint: After resolving the conflicts, mark them with
hint: "git add/rm <pathspec>", then run
hint: "git cherry-pick --continue".
hint: You can instead skip this commit with "git cherry-pick --skip".
hint: To abort and get back to the state before "git cherry-pick",
hint: run "git cherry-pick --abort".
hint: Disable this message with "git config set advice.mergeConflict false"

$ echo $?
1
```

Git stopped on the first commit and says so: what failed, in which file, and three ways out, all commands. Now close the terminal. An hour later, somebody opens that working tree:

```bash
$ git status
On branch main
You are currently cherry-picking commit 97e13b4.
  (fix conflicts and run "git cherry-pick --continue")
  (use "git cherry-pick --skip" to skip this patch)
  (use "git cherry-pick --abort" to cancel the cherry-pick operation)

Unmerged paths:
  (use "git add <file>..." to mark resolution)
	both modified:   config.txt

no changes added to commit (use "git add" and/or "git commit -a")
```

The output of the first command is long gone, and it doesn't matter. Git keeps the state of the operation in the repository, not in the terminal session. A single command tells you where it stopped, and gives you the three ways out again.

One thing is missing: a second commit is still waiting, and neither answer mentions it. That's why the manifesto wants [the whole outcome](https://cli.isagenticready.com/#outcome) told, including what wasn't done.

## Would you run it twice?

When a command fails, an agent will often run it again. Git has an answer for that too:

```bash
$ git cherry-pick fix~1 fix
error: cherry-pick is already in progress
hint: try "git cherry-pick (--continue | --skip | --abort | --quit)"
fatal: cherry-pick failed
```

Git refused to start a second sequence while the first one is pending. Now think of a tool that creates a database on a remote service, and whose request times out. The server may already have done all the work before its reply was lost.

A failure should then answer two questions. Could another attempt succeed? After a timeout, yes. Could it create a second database? Also yes, unless the service recognizes a replay.

When the tool can't tell, "unknown" is an honest answer. It's even better when the caller can choose an identifier for the request, with an option such as `--request-id`, if the service accepts one and remembers it. The reply may be lost, but the caller can still ask what happened, or send the same request again without creating anything twice.

This is one of the rules I care about most in the manifesto ([R16](https://cli.isagenticready.com/#R16)), and the one where I find tools weakest. It's not only a CLI matter: a tool can only tell what its service remembers.

## Who said yes?

The other weak spot is the question nobody is there to answer. Take `rm`, the command to delete files. With `-i`, it asks before each one. Let's give it an empty input:

```bash
$ touch notes.txt
$ rm -i notes.txt < /dev/null
remove notes.txt? 

$ echo $?
0

$ ls notes.txt
notes.txt
```

The question went to nobody, and no answer is a no. `rm` finished without removing the file, and without an error: I got the same result on macOS and Debian. It even follows [POSIX](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/rm.html), the standard behind it, written long before agents existed.

But a command that ran to the end is not a change that happened. For the manifesto, neither this `rm` nor the `git cat-file` above should exit with 0 ([R13](https://cli.isagenticready.com/#R13)). Changing them today would break existing scripts, but a new tool has no such excuse.

`sudo` has another contract. Here it needs a password, in a job with no terminal attached:

```bash
# from a job with no terminal, such as a cron task
$ sudo true < /dev/null
sudo: a terminal is required to read the password; either use the -S option to read from standard input or configure an askpass helper
sudo: a password is required

$ echo $?
1
```

It fails at once and says how to supply what's missing. In your own terminal, it would still ask you for the password there, even with `< /dev/null`.

The usual fix for prompts is a `--yes` flag, and an agent can pass it on its own. That silences the question, it doesn't answer it. Deleting this database, in this account: the decision still belongs to a person, or to a policy they set. Running without a terminal is not consent.

The flag can stay. Without it, the tool should refuse and say exactly what a person has to decide ([R06](https://cli.isagenticready.com/#R06)). To destroy something, the command should also require its name, one that a person can recognize and that fits only one thing ([R07](https://cli.isagenticready.com/#R07)).

## Not from scratch

Much of this exists already, in pieces. `git clean -n`, `rsync -n` or `apt-get -s` let you preview a change before making it. Help texts and manual pages describe commands and their options.

What's left is what a running command should promise when an input, a permission or an answer is missing. The manifesto starts there, and comes down to seven principles:

- **A tool explains itself**: offline, for the version that is installed
- **Consent is given, never assumed**: a question that was silenced has not been answered
- **Nobody waits for someone who is not there**: the tool stops at once and says what it needs
- **The whole outcome is told**: done, not done, partly done or unknown
- **What a machine reads is a promise**: fields, exit codes and streams are a public interface
- **The words of others are not orders**: what a ticket or a web page says is data
- **A tool serves the person who runs it**: they can see what is sent, refuse, and leave

None of it requires a language, a framework or an AI-specific mode. Existing tools already implement parts of it, as the examples above have shown.

## Try it on your tool

Principles take a position, rules make it usable. Each of the 26 says which tools it concerns, whether it is a must or a should, why it exists and how to check it. To review one of your own tools, hand this sentence over to your coding agent:

```text
Review <tool> against https://cli.isagenticready.com/audit.md, read only.
```

That page gives the agent a procedure to follow, with evidence for each verdict and no score. The same procedure exists as [a skill](https://cli.isagenticready.com/audit-cli.zip), a folder of instructions to install in your agent. It includes [a script](https://cli.isagenticready.com/check-cli) that runs the tool in a sandbox and collects evidence for some rules.

Agents that look for skills on a website can find this one by themselves: [an index](https://cli.isagenticready.com/.well-known/agent-skills/index.json) lists it under `/.well-known/`, a path that sites reserve for files read by programs.

The manifesto itself is available [in English](https://cli.isagenticready.com/) and [in French](https://cli.isagenticready.com/fr/). Both pages also answer in Markdown, if you ask for it with the `Accept` header:

```bash
curl -H 'Accept: text/markdown' https://cli.isagenticready.com/
```

The rules are also written as an [RFC](https://en.wikipedia.org/wiki/Request_for_Comments), the format of the documents that describe how the internet works, in [HTML](https://cli.isagenticready.com/rfc/draft-legrand-agent-ready-cli-00.html), [plain text](https://cli.isagenticready.com/rfc/draft-legrand-agent-ready-cli-00.txt) or [XML](https://cli.isagenticready.com/rfc/draft-legrand-agent-ready-cli-00.xml). It's a draft, there to be commented on and amended. It hasn't been submitted to the [IETF](https://www.ietf.org/), the body behind most RFCs.

## Bring one command

I wrote all this alone, and nobody certifies anything. There is a badge for your README, but you give it to yourself: it links to a file where you list the rules your tool doesn't follow yet. I know of no tool that follows them all, not even mine: that's what resolutions are for.

The texts, the skill and its tests are [on GitHub](https://github.com/is-agentic-ready/cli), under CC BY 4.0 and Apache 2.0.

These rules came from cases I ran into, and yours will be different. So the contribution I'd value most is a small one, [in an issue](https://github.com/is-agentic-ready/cli/issues): a command, what you expected, what happened, what it cost the next person, and the rule that would have prevented it.

If a rule doesn't work for your tool, tell me which one and why. The numbers of the rules are permanent, but their wording can still be improved.
