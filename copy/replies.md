# Replies

## How to answer

1. Answer first. "Yes", "No" or "Not yet" is a good first word.
2. Say where to click. Add the `-where` picture if there is one.
3. If it's a bug, say thanks, ask for the version and the computer, and link the issue you opened.
4. If you don't know, say so and come back when you do.
5. If someone prefers another tool, wish them well. Never compare by name.
6. If someone is rude, answer the question inside it once. Then leave it.

Never promise a date. Never share a message someone sent in private.

## Is it really free?

```x
Yes. The app is free and the code is MIT. No account and no limit on agents.

You pay for the agents themselves as you do now, on your own plans.
```

If they ask how you'll make money:

```x
[Eóin's answer.] The desktop app is MIT, and that version is yours to keep.
```

## How is it different from running agents in the cloud?

```x
Your agents run on your own computer, with the tools, files and logins already on it. Nothing to upload.

If you want a job to carry on with the laptop closed, you can use a server over SSH or a cloud computer on your own Boat account.
```

## Why does my computer warn me when I open it?

```x
These first builds aren't signed with Apple or Microsoft yet, so your computer can't tell who made them. It warns you once per download.

ceruden.com/download shows what to press. Each release also has a SHA256SUMS.txt so you can check the file.
```

If they aren't comfortable with that:

```x
Fair enough. You can build it from source, or wait for a signed version. I'd sooner you waited than clicked through something you're unsure of.
```

## What happens to my code?

```x
It stays on your computer. There's no Ceruden account and we don't get a copy.

Your agents send what they need to the company that makes them, the same as when you run them in a terminal.
```

## Does it work on Windows?

```x
Yes, on 64-bit Intel and AMD PCs. Also Mac (13.4 or later, Apple silicon and Intel) and Linux.

No ARM build for Windows or Linux yet.
```

## Does it come with an agent?

```x
No. Install and sign in to at least one first, like Claude Code or Codex. Ceruden finds it and runs it.
```

## Which agents work?

```x
39 are set up and ready to pick, including Claude Code, Codex, Cursor CLI, Gemini CLI, Copilot and OpenCode. Anything else that runs in a terminal works in a terminal tab.
```

## Is it a sandbox?

```x
No. Each task has its own copy of the repo, which keeps changes apart. The agent still runs on your computer.

You choose what it can do alone and what it has to ask about. Full access is off until you turn it on.
```

## Is there a phone app?

```x
There's a beta. It isn't in the app stores, so you build it yourself, and your phone needs the same Wi-Fi as your computer or Tailscale.

ceruden.com/docs/phone
```

## Can I message a bot from Slack or Discord?

```x
Not yet. Telegram works today, and you can always message a bot in the app.
```

## Is it a fork? Did you write all of it?

This will come up on Hacker News, because the licence file has two copyright lines. Answer it plainly and early.

```x
Ceruden includes earlier MIT-licensed work, and the licence file credits it. [What you started from, and what you changed or added, in Eóin's words.]
```

## Why Electron?

```x
[Eóin's answer.]
```

## I use another tool for this. Why switch?

```x
If it works for you, keep it. If you want to compare, give the same bug to two agents in Ceruden and see whether reading both helps. It's free and there's no account, so it costs you ten minutes.
```
