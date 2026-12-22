---
author: davlgd
pubDatetime: 2026-12-22T15:42:00Z
title: "From Freehand to Claude Opus 5.6: let your model decide"
description: "Tell it why, not how"
tags:
  - AI
  - CLI
  - Tools
ogImage: /images/2026-12-let-your-model-decide.webp
---

Two weeks ago, I [deployed an application with Freehand](/posts/2026-12-06-freehand-agent-harness/): one `bash` tool, 200 words of prompt, no instruction file. I asked Claude Opus 5.5 for a Bun application. It found out how to deploy it, chose the plans and tried each service before using it.

Yesterday, Anthropic released [Claude Opus 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), and the advice published with it goes the same way: give the goal, leave the steps open. It seems it's time to review our habits, and the `AGENTS.md` or `CLAUDE.md` files we have been filling for months.

The most capable models need fewer instructions, but real safeguards.

## Prompts are shrinking

In July, Anthropic [removed over 80%](https://claude.dev/blog/the-new-rules-of-context-engineering-for-claude-5-generation-models/) of Claude Code's system prompt for its most capable models, "_with no measurable loss_" on its coding evaluations. One example: a rule told Claude to avoid comments by default. The new prompt asks it to match the code around it.

In December, [another post](https://claude.dev/blog/unhobbling-agent-harnesses/) put a price on such rules, on a toy customer support benchmark. Here is how much each one added to the cost of handling a customer request:

- "be extra careful on every ticket": +11%
- look the order up again after a refund or an escalation: +23%
- a second model reviewing every tool call: +89%

For the last two, Anthropic saw no gain in the results.

OpenAI is on the same path. Its [GPT-5.6 guide](https://developers.openai.com/api/docs/guides/latest-model/gpt-5.6) reports scores about 10 to 15% higher with leaner system prompts, for 41 to 66% fewer tokens. That comes from a sample of internal runs. In September, its [post about GPT-6 Astra](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra) said of skills written as recipes that "_overly specific guidance can now hinder results where it previously helped_".

## Say how you will judge it

What replaces the steps? Anthropic's [guide to Opus 5.6](https://claude.dev/blog/getting-the-most-out-of-opus-5-6/) has a good example, tried on Python-Markdown, an open source library:

> Converting long documents with this library is slow. Find out why. Measure it first, then fix the biggest cause. Keep a change only if it's clearly faster and every test still passes, and show me the times before and after.

It names no file and no suspect. It sets a goal, a way to measure it, and what must not break. Each model tried this prompt five times. Opus 5.6 found the main cause every time, Opus 5.5 only twice. An open question pays off when the model is able to answer it.

The rules you keep need a reason. "Always use the auth helper" ends up applied everywhere. "Use the auth helper in API routes, because it refreshes expired tokens" also says where it is not needed. This one comes from [Claude Code's new best practices](https://claude.dev/blog/rethinking-claude-code-best-practices/), published last week.

## Not so fast

**The harness and the model both matter.** In October, [a study of 66 configurations](https://arxiv.org/abs/2610.00917) found that rankings flipped between harnesses. On Terminal-Bench 4, with both models at high reasoning effort, Claude Opus 5 led GPT-6 Astra by 8 points in OpenHands, but trailed by 30 points in PI. The lean harness suited Astra, not Opus 5: test your own pair.

**Less capable models still need help.** In the Freehand paper, they did better with their vendor's harness. OpenAI also warns that guidance written for Sol or Luna may hold back Astra.

**Google asks for more detail.** Its [prompting guide](https://ai.google.dev/gemini-api/docs/prompting-strategies) wants concise goals, but says that for agents "_specific instructions are often required_", and gives a long template to adapt.

**Anthropic doesn't say to delete everything.** Its [prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6) for Opus 5.6 advises keeping the prompts you run on Opus 5.5, and changing them only where a problem shows up.

## Some rules need a lock

Not every line of a `CLAUDE.md` can go. Most explain how to work, and the model often knows. A few say what must never happen: "never push to main", "never touch production".

They matter more when the model decides alone, because you still answer for the result. David Bryant Copeland [wrote about it](https://naildrivin5.com/blog/2026/11/11/how-can-you-be-responsible-for-code-you-don-t-understand.html): when AI writes all the code, developers become responsible for outcomes, not code. A deleted database is one of them, whoever typed the command.

In April, a Cursor agent running Claude Opus 4.6 [deleted the production database](https://www.theregister.com/software/2026/04/27/cursor-opus-agent-snuffs-out-startups-production-database/5224442) of a startup, PocketOS, in nine seconds. It had found an API token in an unrelated file, and that token could do anything. The host restored the data two days later.

Would more rules have helped? One already banned destructive git commands unless requested, with "NEVER" in capitals. Another said never to guess. The model quoted both afterwards.

The real protection comes from elsewhere: branch rules on the platform, limited permissions, a production environment kept apart from the others. But a few common rules, read by every agent, are still welcome. They make it less likely that such an action is even attempted.

I had a mild version of that incident with Freehand. I had asked it to do nothing for now, then wrote "Drop is a good idea". It read a go-ahead, and created an application and three add-ons. It was on a test account, and that account protected me better than my wording.

The Freehand paper draws the line in its last pages: how to solve a task is best left to the model, while permissions and sandboxing are best enforced by the environment.

Anthropic turns it into a question: if Claude gets this wrong once, can you take it back? A bad commit can be reverted. A leaked key can't, and that calls for a deny rule or a sandbox.

## The new models may ask too much

Anthropic says Opus 5.6 can be "_more cautious than you need_". It may pause over a minor side effect, or take another agent's warning for a rule. The guide has a paragraph to paste against that, at a cost: the model followed some instructions less closely, and was slightly more likely to disrupt another agent's work.

OpenAI describes something close with Astra. If you wrote strong boundaries to hold back an older model, it could take them "_too seriously_", and stop too early.

So a new model is a good time to read your instructions again. Claude Code can help:

```text
/doctor prompt-audit
```

It checks your `CLAUDE.md` and your skills against the model you are using. I tried it on a small test project, with Opus 5.6. It proposed removing "Think hard before every change and double-check your work", and narrowing "ALWAYS read every file in src/ before editing".

It kept "NEVER push to main", and advised enforcing it with branch protection or a permission rule. It changes nothing until you tell it to: that decision is still yours.
