# Eóin: launch day

**Post once the download works.** Anything in [brackets] is yours to fill in or delete. Nothing here should go out with a bracket still in it.

## X

Main post. `images/launch/hero-1600x900.png`, or the clip if the company account hasn't used it yet.

```x
I've been building an app for running a lot of coding agents at once.

It's called Ceruden and it's out today. Claude Code, Codex, Cursor CLI and 36 more, each in its own copy of your repo, all in one window.

Free, open source, Mac, Windows and Linux.

ceruden.com
```

Thread.

```x
Why I made it: [the moment you got fed up, in one or two sentences. What was open on your screen, what went wrong.]
```

`clips/race-1600x900.mp4`

```x
The part I'd try first: give the same bug to three agents.

They each get their own worktree, so nothing collides. Then you read three answers and keep one. [What you've noticed doing this yourself.]
```

`images/features/08-show-and-tell-1600x900.png`

```x
The part I'd show you first is called Show and tell.

Press record, click around your app and talk. The agent gets your words, every click and a picture of each one. You read it over before anything is sent.
```

`images/features/05-review-1600x900.png`

```x
It uses the plans you already pay for. There's no Ceruden account and I don't sit between you and your agent.

Your repos and chats stay on your computer.
```

```x
What's rough today:

- The builds aren't signed yet, so your computer warns you once
- The phone app is a beta and you have to build it yourself
- [One more thing you'd warn a friend about]

Tell me what breaks: github.com/eoinforker/ceruden/issues
```

## LinkedIn

`images/launch/hero-1080x1350.png`

```linkedin
Today I'm sharing something I've been building. It's called Ceruden.

If you write software, there's a fair chance you now have a coding agent open most of the day. Quite possibly two or three. They are good at the work. Keeping track of them is another matter: which one is finished, which one is waiting for an answer, which branch that change ended up on.

[One or two sentences on how this looked in your own week before you built it.]

Ceruden gives each of them a place of their own. Every task has its own copy of your project, so three agents can try the same problem without getting in each other's way. When they're done you read the changes as you would a colleague's, leave notes on the lines you'd like fixed, and send them back.

It works with the subscriptions people already have, and it runs on your own computer. It's free, and the code is open for anyone to read.

It is also a first release. Your computer will warn you the first time you open it, because the builds aren't signed with Apple or Microsoft yet. The download page explains what to press.

If you try it, I'd like to hear what got in your way. A short note is plenty.

ceruden.com
```

## Bluesky

`images/launch/hero-1600x900.png`

```bluesky
I made an app for running a lot of coding agents at once. It's out today.

Each agent gets its own copy of your repo, and you read what they did in one window. Uses the plans you already pay for.

Free, MIT, Mac, Windows and Linux. ceruden.com
```

## Threads

`clips/lights-on-1600x900.mp4`

```threads
Every window is a coding agent working on something.

That's the idea behind Ceruden, the app I've been building. You give each agent its own copy of your repo, then check on them from one place. It's out today and it's free.
```

## Show HN

Title, 80 characters at most:

```hn-title
Show HN: Ceruden – Run many coding agents at once, each in its own worktree
```

That dash is the usual Show HN format. Link to the repository, then post this as the first comment.

```hn
Hi HN, I'm Eóin. Ceruden is a desktop app (MIT, Mac/Windows/Linux) for running coding agents side by side: Claude Code, Codex, Cursor CLI and 36 more, or anything else that runs in a terminal.

[Why you built it, in two sentences.]

How it works:

- Each task gets its own git worktree. You can give one bug to several agents and compare the diffs.
- It runs the agent CLIs you already have installed, with your existing logins. There is no Ceruden account and no proxy in between.
- You can use a chat view or the agent's own terminal. It is the same session either way.
- Review happens in the app: comment on lines of the diff and send all the notes back at once.
- It can also run work over SSH, or against a server you host with `ceru serve` (beta, private networks only).

Things you should know:

- The builds are unsigned for now, so macOS and Windows warn you once. Each release has a SHA256SUMS.txt, and you can build it from source.
- Agents run on your machine with the permissions you give them. A worktree keeps their changes apart. It is not a sandbox.
- It is an Electron app.
- The licence file lists the earlier MIT work it includes. [Say in your own words what you started from and what you changed.]

I'd like to know where it breaks with your setup, and which agent you'd want supported better.
```

## Product Hunt, first comment

```ph
Hi, I'm Eóin, and I made Ceruden.

[What you were doing by hand before this, in two sentences.]

If you already use a coding agent, install Ceruden and open a project. Give one small bug to two agents at the same time and read both answers. That shows you what it's for faster than I can explain it.

It's free, it uses the plans you already have, and the code is on GitHub. The builds aren't signed yet, so your computer warns you once. The download page shows what to press.

I'll be here all day. Tell me what's confusing.
```

## Reddit

Read each community's self-promotion rules on the day. Post in one, answer everyone, and wait a few days before another. [Pick the communities you already take part in.]

Title:

```reddit-title
I made a free, open source app for running several coding agents at once, each in its own worktree
```

Body, with `images/features/01-race-1600x900.png`:

```reddit
I made this, so take it with that in mind.

Ceruden is a desktop app that runs the coding agents you already have (Claude Code, Codex, Cursor CLI, 39 in total) next to each other. Every task gets its own git worktree, so they don't trip over each other's changes.

What I use it for most: [your real answer].

What it won't do: it doesn't come with an agent, and it doesn't sandbox the ones you run. They work on your machine with the permissions you give them.

It's MIT and free. No account. The builds aren't signed yet, so you'll get a warning the first time you open it. If you'd rather not click through that, you can build it from source.

github.com/eoinforker/ceruden

Happy to answer anything, including "why not just use tmux".
```
