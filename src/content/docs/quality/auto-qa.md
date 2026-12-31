---
title: Auto QA
description: Auto QA scores the replies in resolved conversations on five criteria so you can coach your team; admins see every score and members see their own.
sidebar:
  order: 4
---

Auto QA reviews resolved conversations and scores each reply to the customer, from your team
and from the AI, on five criteria. The scores are coaching input: they never decide anything by
themselves, and an admin can correct any of them.

## How a conversation is scored

Auto QA is off until an admin turns it on. Once it is on and the notice period is over, Looma
reviews a conversation after it is resolved, whoever resolves it. Reviews are scored in batches,
so a score can take up to about a day to appear. Closing a conversation doesn't start a review,
and reopening it cancels a review that hasn't run yet.

Each member who replied to the customer gets a score from 1 to 5 on every criterion, and so does
the AI when it replied. Each score comes with a short reason quoting the reply. A criterion that
doesn't apply reads **Not applicable**.

| Criterion    | What a good reply does                                            |
| ------------ | ----------------------------------------------------------------- |
| Accuracy     | Matches the conversation and the FAQ; nothing invented.           |
| Completeness | Every question answered, the next step clear.                     |
| Tone         | Professional and clear, in the customer's language.               |
| Empathy      | Acknowledges the customer's situation.                            |
| Policy       | Follows the FAQ and safe-handling rules; no unsupported promises. |

Admins can turn default criteria off and add their own in the **Scorecard**. See
[Set up Auto QA](../set-up-auto-qa/).

Looma scores a conversation only when AI is on for its integration. See
[Turn AI on or off](../../ai/turn-ai-on-or-off/).

## Who sees which scores

| You are          | You see                                                               |
| ---------------- | --------------------------------------------------------------------- |
| An admin         | Every score                                                           |
| A team lead      | Your own scores, the AI's, and those of the members of teams you lead |
| Any other member | Your own scores and the AI's, never a colleague's                     |

A member's averages appear only after five reviewed conversations in the period you look at.
Removing someone as a lead, or from the team, ends their access at once.

## What the team is told

Before scoring starts, every member gets an email that names the start date, the criteria, who
sees scores and how long they are kept. The app also shows a notice, with a **How Auto QA works**
link, until each member clicks **Got it**. The **Quality** page links to this page from its
heading, so the facts stay one click away.

When an admin names the first lead in an organization whose members were told only that admins
see everyone's scores, every member gets a second email about leads, and the notice appears
again. Leads then see their members' scores only after the notice period ends. This happens once.

## How long scores are kept

Looma keeps scores for 365 days. If a member leaves the organization, their scores are deleted.
Redacting a customer clears the reasons and notes of that customer's conversations and keeps the
numbers. Auto QA data isn't part of a customer data request.

## Related

- [Set up Auto QA](../set-up-auto-qa/)
- [Review, correct and dispute scores](../review-qa-scores/)
- [Create teams](../../team/teams/)
