---
author: davlgd
pubDatetime: 2026-12-30T21:42:00Z
title: "From IDE to compiler: AI is shaking up developer tools"
description: "Now the agent is waiting"
tags:
  - AI
  - Compiler
  - Tools
ogImage: /images/2026-12-ai-developer-tools.webp
---

For decades, our tools had one thing to wait for: us. An editor, a version control system or a compiler only had to keep up with someone who reads, thinks and types. Then came coding agents. They change ten files before you've read the first one, then wait for the build.

That's why every layer of the toolbox is now being questioned. It started with the window we work in, moved down to Git, then to programming languages. This month it reached the compiler, the layer most of us never touch, and nobody knows where it will stop.

At each step, someone claims to have found what comes next. Many will be forgotten by next Christmas. But their best ideas may well stay, in the very tools they wanted to replace.

## The editor leaves the centre

The first layer to move was the most visible one. AI entered our editors as a smarter autocomplete, then left them for the terminal. [Claude Code](https://www.anthropic.com/news/claude-3-7-sonnet) made this popular from February 2025. OpenAI and Google followed within months, then many others, often open source, like [OpenCode](https://opencode.ai/). No tabs, no file tree: you say what you want, and you read what comes back.

It worked so well that one terminal was no longer enough. This year, the window came back, but not the same one. [Codex](https://openai.com/index/introducing-the-codex-app/), [Cursor](https://cursor.com/changelog/3-0) (now Grok Build), [Claude](https://claude.com/blog/claude-code-desktop-redesign) and [GitHub Copilot](https://github.blog/changelog/2026-06-17-github-copilot-app-generally-available) all have a desktop app where several agents work side by side, with a view to review their changes.

Put them next to each other, and you'd struggle to say which is which. You first see a list of tasks. The code is one click away, next to a terminal, a file explorer or a browser.

And these aren't only for you. Agents could already do a lot with APIs, command-line tools and MCP servers. With a browser right next to the code, they can also open the page they've just changed, click around like you would, see what's broken (and [so much more](https://x.com/davlgd/status/2138327947043848598)).

For those who make a living from editors, it's a shock. On December 1st, JetBrains [opened a voluntary departure programme](https://blog.jetbrains.com/blog/2026/12/01/jetbrains-at-26-our-priorities/) and announced a smaller team, as AI changes its customers' needs. Two weeks later, it [went further](https://blog.jetbrains.com/blog/2026/12/15/redefining-the-ide-intelligence-delivered-everywhere/): "_The IDE, as most people think of it, is going away._"

Two parts of its plan stand out. Focus, a new environment built around agents, will gradually get most of the development effort from 2027. And the engine that understands your code will be available without any window, as a command-line tool that agents can call.

I find the second one the most telling: the engine could outlive the window around it.

But nobody has to switch tomorrow: existing IDEs are still developed. And in [Stack Overflow's 2026 survey](https://survey.stackoverflow.co/2026/technology/data/dev-ide), about 71% of developers used VS Code in the past year, 24% IntelliJ IDEA. Agents took the front seat, and the editor is still in the car.

## Everyone has a plan for Git

Once several agents work at the same time, the next layer starts to creak. Git's branches cost almost nothing, but the servers and the reviews behind them weren't planned for such a pace. On GitHub, agents started [more than 40% of pull requests](https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/) in September, against 17% in March.

So everyone has a plan. [GitButler](https://blog.gitbutler.com/series-a) raised 17 million dollars to build what comes after Git. [Entire](https://entire.io/blog/the-git-forge-for-agent-human-collaboration), led by a former GitHub CEO, stores the conversation next to the code. Zed's [DeltaDB](https://zed.dev/blog/introducing-deltadb) records each operation between two commits. And there are many others.

Look under the hood, though, and you'll find Git nearly everywhere: as a format, as a protocol, or as the place where the work ends up. Cloudflare gives [a good reason](https://blog.cloudflare.com/artifacts-git-for-agents-beta/) for that: models learned Git during their training. Any new protocol would have to be explained to them first.

One company did leave. Anthropic [moved its main repository](https://www.anthropic.com/engineering/redesigning-source-control) to Scion, its own system, as it went from 2,500 merged changes a day to more than 30,000. It explains that this only makes sense for enormous repositories, and that Git's design is right for most others. But it expects more and more teams to hit the same limits within a year.

In the process, Anthropic gave up what made Git different. With Git, every clone is a complete repository: you can read its history and commit from a train, with no network. With Scion, each commit is created on the server. What was distributed by design is centralised again.

The trend isn't new. Big Tech gathered on its platforms what the Internet had spread out, and GitHub did the same with our repositories. Now it's reaching the tools themselves. If we want to stay free to work where and how we like, we should take care of those that need nobody's server. But that's another story, for another post.

None of these projects has convinced me that I could do without Git tomorrow. The one that found its place asked for much less. [Jujutsu](https://github.com/jj-vcs/jj), or `jj`, changes how you work: no staging area, an undo for almost everything, conflicts you can solve later. But it stores its commits in a Git repository, so you can use it without your colleagues noticing.

It was born in 2019, well before agents. And Git itself [keeps moving](/posts/2026-11-11-git-3-breaking-changes/), at its own pace.

## Rewrite it in Rust, then wait

It was only a matter of time before this reached languages. In 2026, many chose Rust.

In May, [Bun](https://bun.com/blog/bun-in-rust), which belongs to Anthropic, went from Zig to Rust in 11 days, with Claude doing most of the work: more than 535,000 lines to port. Over the summer, GitHub moved [the engine behind Copilot](https://github.blog/ai-and-ml/migrating-the-github-copilot-runtime-to-rust-using-copilot/) from TypeScript to Rust, with its own agents.

The argument is a good one. An agent makes mistakes, a strict compiler catches many of them, and its error messages say what to fix. The result is fast, and comes as a single binary.

Is it unique to Rust? For Bun, partly: many of its bugs came from memory management, and Rust refuses most of these. GitHub came from TypeScript, and saw something else.

Only 1.7% of the compiler errors its agents ran into were about ownership or lifetimes, the things that make Rust special. For most of the others, it says, Go, Java or C# would do.

And with so many people coming to Rust, its old problems become everyone's problems. In [a 2025 survey](https://blog.rust-lang.org/2025/09/10/rust-compiler-performance-survey-2025-results) about the project that gives them the most trouble, 55% of respondents waited more than ten seconds for a rebuild. In [another one](https://blog.rust-lang.org/inside-rust/2026/08/18/reducing-target-dir-size-on-nightly/), the space taken by build files came second among reported problems, right after compilation speed.

I wanted to see what it means for a small project, so I took [Forge](/posts/2026-09-09-forge-github-dashboard/), my GitHub dashboard. It has fewer than 2,700 lines of Rust, and 216 packages in its lock file. I made five copies of it with `git worktree`, as if five agents worked on it, then [built the tests](https://gist.github.com/davlgd/47e64859f84dd17de5939b11aa7bf46c) in each one:

```bash
for i in 1 2 3 4 5; do
  git worktree add -q ../forge-$i -b agent-$i
  (cd ../forge-$i && cargo test --workspace --no-run -q && du -sm target)
done
```

On a Mac with an M4 Pro and Rust 1.101.0, each build took about 13 seconds, one at a time. After that, a one-line change took 0.6 second. Speed isn't the problem here.

But each copy takes 715 MiB, so 3.5 GiB in total, and most of it is the same thing compiled five times. Cargo can share one build folder, but then parallel builds have to queue.

Rust could change, but it's careful, so it takes time. The [never type](https://blog.rust-lang.org/2026/11/12/Rust-1.100.0/), that looks like a small addition to the language, became stable in November after ten years and five failed attempts. That's reassuring for a language used everywhere, and frustrating when agents wait.

## Impatient people around Rust

Those who can't wait work around the compiler. [mold](https://github.com/rui314/mold) and [Wild](https://github.com/wild-linker/wild) speed up linking, the last step of a build. [kache](https://ninja.kunobi.com/blog/open-sourcing-kache) avoids storing the same files in each worktree. One developer [forked Cargo](https://huacnlee.github.io/cargo/) for that, because a 2 TB drive was no longer enough.

Others go straight to the heart. [Ohm](https://github.com/astral-experiments/ohm) is an experimental version of the Rust toolchain by Astral, the company behind `uv`, that [announced in March](https://astral.sh/blog/openai) it would join OpenAI. It claims development sessions 2.3 times faster, with about 55% less disk space.

All its code changes were written by an AI model, and it warns that some optimisations may be unsound. At worst, you get an incorrect program with no error. It's [not for production](https://github.com/astral-experiments/ohm/blob/main/SECURITY.md).

The Rust project works on the same problems, at another pace. Its compiler can now analyse a program on several cores. That was meant to be ready in 2024, and it has been on by default since November, [only in nightly builds](https://blog.rust-lang.org/2026/11/16/enabling-parallel-frontend-on-nightly/), the test versions of Rust.

Why so long? A linker or a cache can be replaced without asking anyone. The compiler has to remain right for everybody. Money is missing too: [several of these projects](https://goals.rust-lang.org/2026/roadmap-fast-builds.html) still lack funding. [One of them](https://github.com/rust-lang/goals/issues/843) would avoid recompiling everything that depends on the library you edited.

Still, it moves. Part of Ohm's speed comes from features that already exist in Rust, but are off by default. And build folders are shrinking: Rust 1.100 made them [27 to 31% smaller](https://github.com/rust-lang/rust/pull/162240) on two Astral projects, by fixing an issue from 1.92. [Another one](https://github.com/rust-lang/cargo/pull/17533), planned for March, saves 5 to 35%.

## Three ways to stop waiting

In the last days of December, three answers to the same question came out almost at once. What if we changed the compiler, the way we use it, or the language?

The first one is [FTLC](https://github.com/rysana-os/ftlc), a C and C++ compiler published on Christmas Day by Rysana. Its team [says](https://news.ycombinator.com/item?id=51056627) that it exists because their agents had become too fast for the existing compilers. It [announces](https://rysana.com/ftlc) builds 405 times faster than GCC, that only had one core. FTLC had them all.

[Daniel Lemire](https://lemire.me/blog/2026/12/26/a-c-compiler-that-is-40-times-faster-than-gcc/) made a fairer test, with one core each: 4.1 seconds against 169 for 13 libraries. That's still 41 times faster, with programs 8% slower on average. The price is elsewhere: no shared libraries, no prebuilt ones either, and one case 20 times slower because of a bug.

Lemire was impressed, but wouldn't ship software compiled with it today. I [tried it too](/posts/2026-12-29-linux-kernel-gpu-compiler/): on one core, SQLite took 0.93 second to build, against 12.8 with GCC. With all the cores, FTLC needed 0.18 second. But it can't build the Linux kernel.

And the rest? Hudson Griffith [took 121 open source projects](https://x.com/hudson_gri/status/2137240171448017366) that build with Clang, and gave them to FTLC 0.4.28. 51 compile and pass the same tests, 6 compile but fail a test or weren't tested, 64 don't compile. When it works, it's about 4 times faster than Clang.

Git, nginx, curl and CPython were among the failures. Rysana [answered](https://x.com/jrysana/status/2137256638499459577) that almost all of them build with the right command, so I [tried these four](https://gist.github.com/davlgd/79ae26606e4bd11969742582c9684d2e) with version 0.5.6, released this morning. They all compile and pass a quick check, without optional parts such as HTTPS.

But the right command isn't always easy to find. For CPython, I had to turn off a few functions one by one, and some of its modules written in C, such as `math`, are missing.

The second answer keeps the compiler, and stops it from doing the same work twice. Three days after FTLC came [Clangwerk](https://github.com/bonninr/clangwerk): about 260 lines of changes to Clang, a small server that remembers what it has already read, and faster components for the last steps.

Its author [announces](https://x.com/deoomnisgloria/status/2137425009182146678) rebuilds up to 17 times faster than Clang, and has started to do [the same for GCC](https://github.com/bonninr/gccwerk). To compare, I [built Jolt Physics](https://gist.github.com/davlgd/847a49afdff33ec91c02a70d8870b3e4), an [engine](https://github.com/jrouwe/JoltPhysics) of about 150 C++ files, with `-O3`. Clang gets a precompiled header, as in Jolt's own build:

| With 24 cores | Full build | After a one-line change |
|---|---|---|
| Clang 23.1.8 | 2.3 s | 0.60 s |
| FTLC 0.5.6 | 0.66 s | 0.65 s |
| Clangwerk 0.1.0 | 1.4 s | 0.14 s |

FTLC wins the first build, and Clangwerk usually wins the next ones. After a change in a header used everywhere, it answers in 0.44 second, then compiles the other files in the background. If you wait for all of them, count 1.4 seconds, twice as long as FTLC.

Speed has a price. In a scene of Jolt's own benchmark, the program built by FTLC is 15% slower than the one from Clang. With Clangwerk, the difference is only 2%.

For FTLC, a small change costs as much as a full build. On a big project, it hurts. With Bitcoin Core, [Valery Polyachenko](https://x.com/V_Polyachenko/status/2137577453300162640) went from almost 19 minutes with Clang to a bit more than 5. But after changing one line, FTLC took 4 minutes and 9 seconds, against 34 seconds.

Corentin Kérisit works one level below, on LLVM, the engine behind Clang and Rust. The idea is to [cut the program into stable pieces](https://x.com/corentinanjuna/status/2136598501865775428) and only compile those that changed. The announcement: builds [up to 72 times faster](https://x.com/corentinanjuna/status/2135855926619816388), on a mix of Rust, Zig and C++. This part isn't published yet.

## Blood, or changing the language

The third answer is the boldest. [Blood](https://github.com/anomalyco/blood) comes from Anomaly, the company behind OpenCode. It was famous for six weeks before anyone could read its source code, published on December 22nd. It plays in the same field as Rust: native code, memory safety with no garbage collector.

The first version of its compiler was written in Rust, by AI agents. After a couple of weeks, it [had become too slow to work on](https://x.com/kitlangton/status/2135472602982600947). It is now written in Blood.

I installed it and [tested it](https://gist.github.com/davlgd/148ef025ec832e3c721f95076d8cb389). What struck me first is what a function has to declare:

```rust
pub fn log_line(path: str, line: str) needs { std.sys.Fs, std.sys.Clock } fails { std.sys.IoError, std.Malformed } {
    let old = if std.sys.Fs.exists(path)? { std.sys.Fs.read_text(path)? } else { "" }
    std.sys.write_text(path, "${old}${std.sys.Clock.now()} ${line}\n")?
}
```

`needs` lists what it uses from the outside world, `fails` how it can go wrong. Remove `std.sys.Clock`, and Blood refuses the program. With a few exceptions, you know what a function touches without reading it, and that's precious when you didn't write it.

A test can then replace the disk or the clock, with no extra library. And when nothing a test depends on has changed, Blood can often skip it. The goal is to answer quickly after an edit.

To check that, I [generated 10,000 small functions](https://gist.github.com/davlgd/01854896956772db8e4bd1fd61e24854), then changed one line before each run. On the same Mac, with Blood 0.0.28 and Rust 1.101.0, checking the code took 33 ms, against 218 ms for Rust. For a debug build, it was 316 ms against 392 ms.

But if you check, then build, as agents often do, the gap almost disappears: 583 ms against 611 ms. It's still progress: a week ago, with version 0.0.21, the build alone took half a second. And the team is [working on a replacement for LLVM](https://x.com/kitlangton/status/2137975861542625431), that should make builds and programs faster.

There's a catch: Blood's check [still accepts some code](https://github.com/anomalyco/blood/issues/2614) that won't build, and that may explain part of its speed. The project calls itself early pre-alpha, and its safety checks [let some mistakes through](https://github.com/anomalyco/blood/issues/917). It's not ready for production.

Others make different bets. [Goose](https://github.com/aardappel/goose) removes the heap to stay safe without a garbage collector. [Bend 2](https://github.com/bendlang/bend) and Anthropic's [Rattle](https://github.com/anthropics/rattle) want mathematical proofs that the code is right. And [V](https://vlang.io/), that I'm particularly fond of and contribute to, cared about quick builds long before agents.

## What if the best part went elsewhere?

Blood was announced as faster than Rust. So people ported their programs to it, and many of them were indeed faster. Then some took the new design back to Rust, with most of the gain.

Charlie Marsh, from Astral, [did it with a Python parser](https://x.com/charliermarsh/status/2135731709739978932): about 1.5 times faster in Blood, then 2 times faster once that version was rewritten in Rust.

I tried it with [a word counter](https://gist.github.com/davlgd/a411dc05587026d1e967b515363d1ae7). On short words, my first version in Rust took 157 ms, the one in Blood 97 ms. Simpler code brought Rust down to 105 ms, then a trick found in Blood's standard library to 85 ms. On long words, Rust went from 79 to 44 ms, against 53 ms for Blood.

[Rohan Sharma](https://x.com/rs545837/status/2135627023217463596) went through the same thing on a larger scale, with 67,000 lines. The port to Blood revealed a setting missing on the Rust side. One line of configuration later, release rebuilds of the original Rust code went from 28 seconds to less than 5.

The tools follow the same path. Stefan Penner wanted Blood's quick answers without leaving Rust. The result is [Carnage](https://github.com/stefanpenner/carnage), an experimental tool that checks and tests only what a simple change affects. It leaves the harder cases to Cargo, and says that Blood wins on those.

Even dax, from Anomaly, [admits it](https://x.com/thdxr/status/2137579206129119463): most of Blood's performance is possible in other languages. What changed is that people now feel like trying.

For me, that's the most interesting story of this year. Some newcomers did take the place they aimed for: agents are now in front of the editor. But the closer you get to the compiler, the more their ideas travel on their own, without them.

Clangwerk borrows some from FTLC and gives them to Clang. Anthropic hopes that Git servers will learn from Scion. Rust programs get faster because someone rewrote them in Blood. It's early, and some of this is only a few days old, but I'd bet on it.

## Keep the door open

There's a condition, though: these tools have to last long enough to matter. In [A Language For Nobody](https://lucumr.pocoo.org/2026/12/13/a-language-for-nobody/), Armin Ronacher wonders who will care for languages built by agents, for agents. Producing a compiler has become quick. Finding people to maintain it for years has not.

Blood has the attention, but it doesn't take outside pull requests. Its company [wants to offer its own option for everything](https://x.com/thdxr/status/2136891712886972585), closely tied to its hosting. Trust in Rust and Git took years.

Some say it no longer matters: if an agent can port your code in a weekend, [no language can hold you back](https://x.com/jdegoes/status/2136958647251149292). I only half believe it. The code will follow, but not what a team has learned, nor the libraries it relies on. A port also needs good tests, and somebody to read the result.

So try these new tools, they're full of ideas. But before you rely on one, look at how you'd leave. With `jj`, your Git repository is still there. With others, it's less clear.
