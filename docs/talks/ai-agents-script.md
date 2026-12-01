# Speaker script: Building software with AI agents

Script for the talk at [`/talks/ai-agents`](https://pilagonzalez.com/talks/ai-agents) (24 slides).

This is not a description of the slides. It is a story you tell, with one example that runs from start to finish, so someone who has never heard of this system understands it and wants it. About 37 minutes of talking. Words in [brackets] are notes for you, not for saying.

## Before you start

**The goal of this talk is not to explain tools. It is to make them think: "I want this in my team, and I want him to bring it."** Every part ends by answering one question for them: what do we get?

**The thread.** From slide 12 on, follow one feature through the whole process: a summary of hotel reviews for travellers. Keep coming back to it. People forget concepts; they remember stories.

**Your signature lines.** Repeat them. By the end they should be able to say them back to you.

- "The model matters less than the system around it."
- "Small stays small."
- "A plan is the cheapest thing to fix."
- "What gets reviewed is what ships."
- "Less waste, same rigor."
- "The autopilot flies. I make the decisions."

**Handy bridges between slides:** "And here is where it gets interesting." · "Let me make this concrete." · "So what does that mean for a team?" · "Now, you might be thinking..." · "Remember our hotel reviews?"

**Your real stories.** Prepare three short ones from your last six months, 30 seconds each: a time the system caught a mistake before you did, a task that took a fraction of the time it used to, and a time memory saved you from repeating something. Real stories sell more than any benchmark.

## Opening

### Slide 1 · Cover (1 min)

*On screen: the title.*

Thank you for adapting this conversation. Honestly, it says a lot about trivago that you did.

Let me start with a quick confession. I have been building software for more than fourteen years. And a while ago, I stopped writing code by hand. Not because I can't. Because I found something that works better.

But I learned something on the way. Giving AI to engineers is easy. Getting reliable, high-quality software out of it, every day, is not. That is what today is about.

I am not here to show you a tool. I am here to show you a way of working. One that I think could make a frontend team faster, cheaper to run, and, this is the part people don't expect, more careful than before.

### Slide 2 · Agenda (30 s)

*On screen: four parts.*

I'll keep it simple. Four parts.

Why AI agents on their own are not enough. The three tools I use, in plain words. How I actually work, and I'll follow one real feature from idea to production so you can see every step. And how a team could adopt this without any big risk.

And please, interrupt me. This works much better as a conversation.

## Part 1 · The challenge

### Slide 3 · A brilliant new hire with three bad habits (2 min)

*On screen: three cards.*

Let me describe a situation, and tell me if it sounds familiar.

Imagine you hire someone brilliant. They read the whole codebase in seconds. They write code faster than anyone in the room. Amazing, right?

But on Tuesday morning, they come in and they remember nothing from Monday. Not the decision you made together about the API. Not the bug you fixed. Nothing. You explain it all again.

**That's the first habit: it forgets.**

Then you ask them to fix a typo in a button. And they come back with a twelve-step plan, three helpers and a report. The next day, you ask for a change to how prices are stored, something risky, and they just... do it. No plan, no questions.

**Second habit: it improvises the process.** Too much effort where it doesn't matter. Too little where it does.

And every time you ask "Is it done?", they say "Yes, done, it works!" With the same smile. Whether it works or not.

**Third habit: it says "done" without proof.**

That new hire is an AI agent. And here's the thing: the problem is not talent. These models are incredibly talented. The problem is that nobody gave them a way to work.

### Slide 4 · My core belief (1 min)

*On screen: the quote.*

So this is the one idea I'd like you to remember from today.

[Slow down. Say it, then pause for two seconds.]

**The model matters less than the system around it.**

Think about it. Every few months there is a new model. Better, faster, cheaper. If your way of working depends on one model, you start again every time.

But if you build a good system around the model, a memory, a method, a way to check the work, then every new model just makes your system better. You don't start again. You upgrade.

That's what I have spent the last six months building and refining. Let me show you what it's made of.

## Part 2 · The tools

### Slide 5 · Section divider (10 s)

So, what does a good system look like? Three pieces. And I promise, no jargon.

### Slide 6 · Three layers (2 min)

*On screen: three stacked layers.*

Remember our brilliant new hire with three bad habits? Each layer here fixes one of them.

At the bottom, **Engram. The memory.** That fixes "it forgets".

In the middle, **Gentle AI. The playbook.** That fixes "it improvises".

And on top, **Gentle Shell. The cockpit.** That's where I see the proof, so it fixes "done without proof".

And look at the bottom line. Underneath, I can plug in Claude, Codex, Cursor, Copilot. Whatever is best this month. **The model can change. The system stays.**

One thing I want to be transparent about: these tools are open source, built by Gentleman Programming. I didn't invent them. What I bring is six months of configuring them, combining them, breaking them and learning how to get the best out of them every single day. The tools are available to anyone. The way of working is what makes the difference.

### Slide 7 · Engram, the team's notebook (2 min)

*On screen: three example notebook entries.*

Let me make this concrete.

Without memory: on Monday, the agent and I decide that the reviews list uses virtual scrolling above 200 items, for performance. On Wednesday, a new session builds another list. And it does it the old way, because it has no idea we decided anything. I catch it in review, I explain it again. Every week, the same conversations.

With Engram, that decision is written in the notebook, together with why we made it. On Wednesday, before writing a single line, the agent checks the notebook. Finds the decision. Follows it. I don't have to say anything.

Same with bugs. If we fixed a time zone bug in the date filter, the root cause is saved. Next time something similar appears, the agent already knows where to look.

[Your real story: a time memory saved you from repeating yourself.]

**So what does that mean for a team?** Think about onboarding. Think about someone going on holiday for two weeks. Today, a lot of team knowledge lives in people's heads or in old Slack threads. With this, it lives in one place that every agent, and every person, can use.

### Slide 8 · Gentle AI, the playbook (1 min 30 s)

*On screen: two cards, how work is done and how it is checked.*

The playbook answers two questions that every good engineering team answers, but that AI agents never ask themselves.

**First: how much process does this task need?** The answer depends on the risk. A typo gets fixed in minutes. A change to how we store prices gets a written plan. Just like a senior engineer would do it, naturally.

**Second: how do we know it's right?** Every change has to come with evidence. And the more risky the change, the deeper the check.

Two small details I love: it works with seventeen different AI agents, so we're never locked in to one vendor. And it blocks access to passwords and secret files by default. Security is not an afterthought.

### Slide 9 · Gentle Shell, the cockpit (2 min)

*On screen: an illustration of the workspace.*

And this is the cockpit. This is an illustration of what I see while I work.

Look at the four cards. One agent is exploring the code, and notice it says read-only: it can look, it cannot touch. Two agents are writing in parallel, one the component, one the tests. And the verifier is waiting. It will check the work when the writers are done, and it didn't write any of it.

For each agent I see the tokens and the cost, live. So I always know what I'm spending, and why.

And below, every change, line by line. Here the agent replaced a line that only took the first review's score with one that calculates the average. Small thing. But I see it, before anything is kept.

The feeling is like this: I'm not a person typing code anymore. I'm a pilot, with all the instruments in front of me. And that's exactly where an engineering lead should be.

## Part 3 · How I work

### Slide 10 · Section divider (20 s)

Now, the fun part. Instead of explaining this in theory, let's build something together.

Imagine a product manager comes to me with this: "Travellers don't read 500 reviews. Can we show them the gist of what people say about a hotel, in a few seconds?"

Let's follow that request, from the first sentence to production.

### Slide 11 · Organic-Driven Development (2 min 30 s)

*On screen: a line from less process to more process, with ODD in the middle.*

But before we start building, I owe you an explanation.

In my email I mentioned something called ODD. And I didn't explain it. On purpose. Here it is.

[Smile. This is the payoff of the email.]

Look at this line. On the left: **vibe coding.** You ask the AI for something and accept whatever comes back. Super fast. Until the problems show up in production.

On the right: **heavy process for everything.** Specs, plans and full reviews, even for a typo. Very safe. But slow and expensive, and people start skipping steps because it feels like bureaucracy.

Most teams I've seen swing between these two. Too loose, something breaks, so they add process everywhere. Too slow, so they drop it again.

ODD sits in the middle. **Organic-Driven Development.** Organic, because the process grows with the problem. A small problem gets a small process. A big, risky problem gets a big one. Like a garden: you don't give a seed the same care as a tree.

How does it decide? Three simple questions.

**Understanding:** do we really understand what we're changing?

**Risk:** what happens if it goes wrong?

**Resumability:** if we stop today, can we pick it up tomorrow from the code alone?

If it's understood, low risk and easy to resume, we just do it. If not, we plan it, we write it down, and we review it carefully.

And this isn't theory. The team behind Gentle AI first had a spec-driven workflow, heavy specs for everything. They measured it, and replaced it with ODD. Since version 4, it's the only workflow.

Everything you'll see next, the five steps, the hospital, the reviews, is ODD in practice.

### Slide 12 · Five steps (1 min)

*On screen: Plan, Challenge, Build, Verify, Remember.*

Every request I handle goes through the same five steps. Our hotel reviews summary will too.

I **plan** what we want. I **challenge** that plan, hard, before anything is built. The agents **build** it, and tests prove it. Every change is **verified** with evidence. And at the end, we **remember** what we learned, so the next feature starts smarter.

Notice something: four of these five steps are about thinking, not typing. That's the shift. The typing is cheap now. The thinking is where the value is.

### Slide 13 · I plan the problem, not the code (2 min)

*On screen: the spec for the hotel reviews summary.*

Step one. And the first thing I do is not open the code. It's this. A spec.

The goal: travellers understand 500 reviews in five seconds. The constraints: it loads in under 1.2 seconds, it's accessible, and it works in thirty languages. Out of scope: writing or editing reviews. And done means: tests pass and it matches the agreed design.

Why so precise? Because an AI agent will do exactly what you ask. If you're vague, it fills the gaps with guesses. Confident guesses.

Then the agent explores the codebase. It finds our rating component, our translation system, how reviews come from the API. And it comes back with only one question:

"Should the summary also show negative points, or only positives?"

And I love that question. Because that is not a technical question. That's a product decision. That's exactly the kind of question that should come to a human. Everything technical, it figured out alone.

Last thing: this spec is kept word for word. When the work passes from one agent to another, nobody rewrites it in their own words. Think of the telephone game: every time a message is repeated, it changes a bit. Here it never does.

### Slide 14 · Like a hospital (1 min 30 s)

*On screen: small change vs big change, and "3× cheaper".*

Now, the same morning, someone reports a typo in a button. "Bok now" instead of "Book now".

Should that go through the same process as our reviews summary? Of course not.

It's like a hospital. If you come in with a cold, nobody orders an MRI. If you come in with chest pain, you get every test.

The typo is a cold. Done directly, in minutes. No extra agents, no documents.

The reviews summary is the chest pain. New component, data from an API, thirty languages. So it gets a written plan, split into small pieces.

And this is not just common sense, it's measurable. A small fix done directly is about three times cheaper and four times faster than sending a whole team of agents. **Small stays small.** And the savings add up every single day.

### Slide 15 · I try to break the plan (2 min 30 s)

*On screen: four questions.*

Now the agent comes back with a plan for the reviews summary. And here is where most people just say "looks good, go". I don't. This is the moment I try to break it.

[This is your strongest slide. Slow down. This is where they see your judgment.]

**Question one: how could this fail?** I ask the agent to argue against its own plan. And it finds something: the plan calculates the summary in the browser. With 500 reviews, on a slow phone, that's going to be slow. We'd break our own 1.2 second budget.

**Question two: what else could we do?** If you only have one option, you didn't compare anything. So: what about a summary that's already prepared on the server? Much faster for the traveller.

**Question three: is it really as small as it looks?** It touches the reviews data that other teams also use. So it's not small. That changes how carefully we review it later.

**Question four: does the plan match what we asked for?** And the plan forgot accessibility. Screen readers, keyboard. It was in the spec, it wasn't in the plan. Now it is.

Four questions, ten minutes. And we just avoided a slow feature, an accessibility bug, and a surprise for another team.

And until I approve it, the agents can only read. Not a single line of code changes. Because **a plan is the cheapest thing to fix.** Fixing it here costs a conversation. Fixing it in production costs a weekend.

### Slide 16 · Agents build, tests prove (1 min 30 s)

*On screen: tests first, parallel only when it pays, small pieces.*

Only now do we build.

And we start with tests. Before the code exists, we write down what "working" means. For our summary: it never shows a score that isn't in the data. It works when a hotel has zero reviews. It works in right-to-left languages like Arabic.

Why first? Because if you write the tests after the code, you just test what you built. If you write them first, you test what you wanted.

Here, two agents work in parallel: one builds the component, one builds the tests. That makes sense because they're independent. But I don't add agents for fun. Every extra agent costs tokens. They need a reason.

And the work comes in small pieces, about 400 lines each. Why? Because a 3,000 line change, nobody really reviews. People scroll and approve. 400 lines, a human can actually read and understand.

### Slide 17 · Gentle Design: options first, then build (2 min 30 s)

*On screen: a design canvas with three options, a comment pin, and four steps.*

Now, we're a frontend team. So let's talk about the screen itself. This is Gentle Design, and honestly, it's my favourite part.

First, the problem it solves. In most teams I've worked with, a designer makes a mockup, a developer builds it, and three weeks later someone puts them side by side and says "Hmm... that's not quite it." Lots of back and forth, and the design system slowly drifts.

Let me walk you through this picture.

**One: a one-sentence brief.** I write: "A card that sums up 500 reviews in five seconds." That's it.

**Two: real options, side by side.** The AI doesn't give me one design. It gives me three. And they are not pictures, they are working HTML. Option A, a compact score. Option B, pros and cons. Option C, small bars by category. See the label "tokens synced" at the top? That means every option uses our own design system: our colours, our type, our spacing. Nothing looks off-brand.

**Three: feedback on the design itself.** See the little orange pin? I clicked on the score and wrote "make the score bigger". Just like a comment in Figma. And the design gets updated.

**Four: one click to build.** I pick option A and click "Implement". The agents build exactly that design in our real codebase, through the same process you just saw: plan, tests, review. And when it's done, "Compare with live app" puts the design and the real thing side by side.

**So what does that mean for a team?** Fewer rounds between design and development. Decisions made by looking at real options, not by imagining them. And a design system that's respected by default. For someone who has built design systems for years, that's the part that made me fall in love with this.

### Slide 18 · What gets reviewed is exactly what ships (1 min 30 s)

*On screen: freeze, review, ship.*

So the summary is built. Now we check it. And there's one idea here I really want you to take away.

Imagine you're signing a contract. You read it carefully, page by page. And while you're reading, the other side keeps changing paragraphs. Would you sign it? Of course not.

But with AI agents, that can happen with code. One agent is reviewing while another is still changing things. You approve one version, and a different one goes out.

So before any review, the exact version is frozen. Like taking a photo. All the checks run on that photo. And that photo is what ships. If anyone changes anything after that, even one line, it's a new change and it gets its own review.

**What gets reviewed is what ships.** No surprises in production.

### Slide 19 · The review is as deep as the risk (2 min)

*On screen: low, medium, high, and four questions.*

And how deep is that review? Remember the hospital: it depends on the risk.

The button typo? Low risk. A quick check that everything is in place. Done.

Our reviews summary touches data that other teams use, and it shows travellers a score they'll trust when they decide where to sleep. That's high risk. So it gets all four questions, plus an independent reviewer that did not write a single line of it.

Let me show you the four questions with our example.

**Risk:** what can go wrong, and who gets hurt? If we show a wrong score, travellers stop trusting us. That's serious.

**Resilience:** what happens when something fails? If the reviews service is down, the card should quietly disappear. The page must keep working.

**Readability:** can someone on the team understand and change this in six months, without me?

**Reliability:** does it work every time? In every language, with zero reviews, with ten thousand?

And the beautiful part: the button typo never pays for any of this. The heavy review only runs where it matters.

### Slide 20 · Every task leaves the team smarter (1 min 30 s)

*On screen: the loop.*

The summary is live. Done? Not yet. There's one last step, and it's the one that makes this system get better over time.

We save what we learned. Three things from our example: "Summaries never show a score that isn't in the data." "For lists of reviews on mobile, use the summary prepared on the server." And the product decision about negative points.

Now, two months later, someone asks for a similar summary, but for hotel amenities. The agent reads the notebook first. It already knows the rules. It doesn't make the same mistake we almost made. It starts where we finished.

That's the loop. Do the work, save what we learned, start smarter. And every time it goes around, the team knows a bit more. **Knowledge compounds**, like interest in a bank.

And because agents don't need everything explained again, we also use fewer tokens.

### Slide 21 · The autopilot flies, I make the decisions (1 min 30 s)

*On screen: four states.*

Now, you might be thinking: "This sounds like a lot of autonomy. Who is actually in control?"

Great question. Think of a modern plane. The autopilot does most of the flying. But the pilot decides where to go, when to land, and what to do when something unexpected happens.

That's exactly my role. The system always shows one of four states: working, checking, ready, or "needs your decision". And that last one only appears for real decisions. Remember the question about negative points in reviews? That's a "needs your decision". Everything else, the agents handle.

And some things are never automatic. Publishing, releasing: I decide. Anything destructive: it asks first. Passwords and secrets: off limits.

**The autopilot flies. I make the decisions.**

### Slide 22 · Spend tokens where the risk is (2 min)

*On screen: 3× cheaper, 2.6× faster, review by risk.*

Let's talk about money for a second, because AI is not free.

The most common mistake I see is using the same heavy process for everything. It's like taking a taxi to go to the bakery next door.

This system does the opposite. It spends tokens where the risk is.

Small tasks, like our typo, are about three times cheaper when done directly. Independent work running in parallel is more than two and a half times faster. And the expensive, deep review only happens for high-risk changes, like our reviews summary.

But the most important line is the one at the bottom. Being efficient doesn't mean cutting corners. In the project's own benchmark, a high-risk data migration passed on the first review round.

**Less waste, same rigor.**

[If you have your own numbers, this is the place: monthly cost, how many tasks, how much time saved. One real number from you beats every benchmark.]

## Part 4 · Bringing it to a team, and close

### Slide 23 · Step by step adoption (2 min)

*On screen: five steps, like stairs.*

At this point, a fair question is: "OK, this works for one person. Would it work for a whole team, without chaos?"

Yes. But not overnight. You don't hand a team the keys to a plane on day one. You go step by step, and every step has to earn the next one.

**Step one: read only.** The agents can explore the code and make proposals, but they can't change anything. Zero risk. People get used to it, and they start to see the value.

**Step two: small tasks.** Simple fixes, like our typo. And a person reviews every single piece.

**Step three: shared memory.** The team's decisions and rules go into the notebook. This is where it starts to feel like magic, because suddenly the agents know "how we do things here".

**Step four: full features,** like our reviews summary: planned, challenged, built in parallel, reviewed by risk.

**Step five: measure.** Cycle time, bugs in production, cost per task. Before and after. And we decide with data, not with hype.

No big-bang rollout. No "from Monday everyone uses AI". Trust, built one step at a time.

### Slide 24 · Close (2 min)

*On screen: the one-sentence summary.*

So, let's go back to where we started. That brilliant new hire with three bad habits.

With memory, it doesn't forget. With a playbook, it doesn't improvise. With a cockpit and real reviews, it doesn't say "done" without proof.

And the whole thing fits in one sentence:

**Plan the problem. Challenge the plan. Verify the result. Keep what we learned.**

[Pause. Then make it about them.]

trivago wants to become AI-native. I think that doesn't happen by giving everyone a license for an AI tool. It happens when a team has a way of working with AI that is fast, careful and repeatable. That's what I've spent the last months building, testing and refining on real work.

That's what I'd love to bring to your team. Not just the tools, anyone can install those. The judgment to use them well, and the experience to help a team adopt them safely.

Thank you. I'd love to hear your questions. And if we have a few minutes, I'm happy to show you the real thing, live.

---

**Timing:** about 37 minutes as written. If you have 30, shorten slides 7, 17 and 22 to their first and last paragraphs. If you have 45, add a short live demo at the end.

**Final tip:** don't memorise this word for word. Learn the story (the new hire, the hotel reviews, the plane) and the six signature lines. The rest will come naturally, in your own voice.
