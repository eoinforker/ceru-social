# Everyday posts

One small thing per post. The first line says what it does. Then two sentences on how, and one picture.

Most have two pictures: the post itself (`-1600x900`, `-1080x1350`) and `-where-1600x900`, which shows where to click. Use the second as a reply, or when someone asks.

Every picture here is a clean redraw of that part of the app with made-up content. The mark says what has been checked so far. Try each one in the version people can download before you post it.

## Undo a turn

*Seen running. No picture yet, take one in the released app.*

```x
Agent took a wrong turn? Undo it.

Every turn that changed files has an Undo button. It puts the chat and the files back to where they were, and your message goes back in the box to reword.
```

## Flip through versions

*Seen running. No picture yet, take one in the released app.*

```x
Can't decide how a part of your page should look? Ask for three.

Your agent writes them as real code. Flip through them on the page, press Use this, and it cleans up the rest.
```

## See every frame

*Seen running. No picture yet, take one in the released app.*

```x
Agents check a page with a screenshot, so they never see it move.

ceru frames stops an animation at each step and puts the moments in one picture. Now your agent can check the motion too.
```

## Switch agents in the middle of a chat

*Checked in code, not yet seen running.* `images/posts/switch`

```x
You can change agents halfway through a chat.

Click the model under the message box and pick another agent. It takes over with your next message, and the conversation carries on where it was.
```

## Hand off to another agent

*Checked in code, not yet seen running.* `images/posts/hand-off`

```x
Agent going in circles? Hand the work to another one.

Right-click its terminal and choose Hand off to agent. The new one starts from the latest status, or the full transcript if you want. The original stays as it was.
```

## Folders for bots

*Checked in code, not yet seen running.* `images/posts/bot-folders`

```x
You can put your bots in folders.

Close a folder and it still shows how many of them need you. So the list stays short and nothing gets missed.
```

## Draw a picture for a bot

*Checked in code, not yet seen running.* `images/posts/bot-picture`

```x
Your bot can look like whatever you describe.

Open its picture, press Generate and type what you want. You need Codex or Grok signed in, because one of them does the drawing.
```

## Update every agent at once

*Checked in code, not yet seen running.* `images/posts/cli-updates`

```x
Your agents get new versions all the time. Ceruden tells you in the bottom bar.

Click it, press Update all, and carry on.
```

## Choose what the sidebar shows

*Seen running.* `images/posts/sidebar`

```x
Don't use bots? Hide the list.

Open Workspace options, then Choose sidebar lists. Turn off what you don't need. It only hides the list, so nothing stops running.
```

## Add to chat

*Seen running.* `images/posts/add-to-chat`

```x
Highlight text on any page in the built-in browser and send it to an agent.

Right-click, Add to chat, pick the agent. It arrives in the message box with the page's link, and waits for you to press send.
```

## Usage, bottom left

*Seen running.* `images/posts/usage`

```x
How much of your plan have you used? Look at the bottom left of the window.

Click it to see each plan, when it resets and your history.
```

# Templates

The pages are in `src/pages/templates`. Copy one, fill the brackets, add a line to `src/pictures.json` and run `node render.mjs`. The README has the steps.

## Feature reveal: `templates/feature-reveal`

```x
[What you can do now, as you'd tell a friend.]

[Where it is and what to press.] [What happens next, or what it saves you.]
```

## "Yes, you can": `templates/yes-you-can`

Quote the person's post. Use their words, and ask first if it was a private message. Then reply to yourself with the `-where` picture.

```x
Yes, you can.

[Where to click, in one sentence.] [One limit they should know, if there is one.]
```

## New model day: `templates/new-model`

Try it in Ceruden before you post. Change the logo to the right agent.

```x
[Model] works in Ceruden.

Update [agent] from the bottom bar, then pick [model] under the message box. It uses the [agent] plan you already have.
```

If it isn't ready yet, say so:

```x
[Model] is out today. We're trying it in Ceruden now and will post here when it works.
```

## Thank a contributor: `templates/thank-you`

Ask before you name someone, and use the name they want.

```x
[Name] fixed [the thing, in plain words].

[What's better for everyone now.] It's in [version]. Thank you.

[link to the pull request]
```

## Tip of the day: `templates/tip`

```x
Tip: [do this].

[Why it helps, in one sentence.]
```
