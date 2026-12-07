# Live demo: hotel reviews summary in Gentle Shell

A 10 to 12 minute live demo that follows the same story as the talk: one feature, from request to production, using Gentle AI, Gentle Shell and Engram.

## The example

A hotel page has 500 reviews. Nobody reads them all. Travellers want to know quickly: "Is this hotel good, and what do people say?"

A product manager asks: "Travellers don't read 500 reviews. Can we show them the gist of what people say about a hotel, in a few seconds?"

The feature: a **reviews summary card** with an average score, a one-word rating and the points people mention most.

The spec, in plain words (the same one shown in the talk):

- **Goal:** travellers get the gist of 500 reviews in five seconds.
- **Constraints:** loads in under 1.2 seconds, accessible (screen readers and keyboard), works in every supported language, including right-to-left.
- **Out of scope:** writing or editing reviews.
- **Done when:** tests pass and it matches the agreed design.

> This is an illustrative example, not a real trivago project.

## Before the talk: prepare the demo project

- A small React + Vite app with a hotel page.
- `reviews.json` with about 500 sample reviews (score, text, language), including some in Arabic.
- An existing `RatingBadge` component for the agent to discover and reuse.
- Tests set up (Vitest) and a minimal translation system with a few languages, including Arabic (right-to-left).
- A typo in the booking button: "Bok now".
- Two or three decisions already saved in Engram, for example: "Scores always come from the data, never invented."
- A branch with the finished feature, to switch to if the live build takes too long.
- A recorded video of the full demo as a backup.

## Demo script

### Warm-up: small stays small (1 min)

```
Fix the typo in the booking button.
```

**Point out:** ODD does it directly, in seconds. No subagents, no documents.

### Step 1 · Plan (2 min)

```
I want to plan a new feature. This is a proposal only:
do not create or change any files yet.

Feature: a card on the hotel page that summarises the hotel's
reviews, so a traveller gets the gist in five seconds.

Constraints:
- Loads in under 1.2 seconds
- Accessible (screen readers and keyboard)
- Works in all supported languages, including right-to-left

Out of scope: writing or editing reviews.
Done when: tests pass and it matches the agreed design.

Please:
1. Explore the codebase and tell me what already exists that we can reuse.
2. Ask me only the questions that are real product decisions.
3. Classify this change by size and risk, and explain why.
4. Propose a plan in small steps, including which tests come first.

Then stop and wait for my approval.
```

**Point out:**
- The agent explores in read-only mode and finds `RatingBadge` and the translations.
- It only asks product questions. Everything technical, it figures out alone.
- It stops and waits. Say it out loud: *"Notice: it stopped. Nothing gets built until I say so."*

### Step 2 · Challenge the plan (2 min)

```
Before we build anything: how could this plan fail?
Give me one alternative approach and its trade-offs.
Is your risk classification right? Does the plan match the spec exactly?
Still no changes to files.
```

**Point out:** this is where my judgment shows. Read the answer out loud, correct one thing, and only then approve. A plan is the cheapest thing to fix.

### Step 3 · Approve the plan and design the card (3 min)

Same order as the talk: the plan is approved first, and building starts with the screen.

```
Approved, with these changes: [what you corrected in step 2].
Don't build yet: first we design the card.
```

```
/gentle:design A card that sums up 500 hotel reviews in five seconds
```

**Point out:**
- Several real HTML options, side by side, using our design tokens.
- Leave a comment directly on an element, for example "make the score bigger".
- Pick one option. Don't implement it yet: that is the next step.

### Step 4 · Build and verify (2 min)

Click **Implement** on the chosen option. If your version has no button for it, ask:

```
Implement the design option we picked, following the approved plan. Tests first.
```

**Point out:**
- The agent cards working, each with its tokens and cost.
- Tests written before the code, by the same agent that builds that piece.
- Parallel agents only if the plan has independent pieces, each with its own tests. If one agent does it all, say so out loud: "parallel only when it pays".
- If the review asks for your consent, read it out loud and answer it: that is a real "Needs your decision".
- Every change, line by line, in Gentle Changes.
- The review runs on a frozen change and ends in "Ready" or "Needs your decision".

> If the build takes too long, switch to the prepared branch: "And this is the result of what we just asked for."

### Step 5 · Remember (1 min)

Ask the agent to save the key decision, for example: "On mobile, use the summary prepared on the server." Then search for it in Engram.

**Point out:** the next similar feature starts with this knowledge. Every task leaves the team smarter.

## Safety checklist

- [ ] Rehearse the full demo two or three times.
- [ ] Use Normal permission mode, never YOLO.
- [ ] Don't promise a specific agent question; comment on whatever it asks.
- [ ] Check the exact command names in your installed version, including whether Gentle Design has an Implement button.
- [ ] Confirm the "17 AI agents" count (slide 8) against your installed Gentle AI version.
- [ ] Know where the cost and time numbers on slides 14 and 22 come from; you will be asked.
- [ ] Rehearse the review consent prompt so it does not surprise you live.
- [ ] Keep the finished branch and the backup video ready.
- [ ] Check the network and model quota before the call.