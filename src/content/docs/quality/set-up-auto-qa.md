---
title: Set up Auto QA
description: Admins turn on Auto QA in Settings, confirm the team was told, choose the notice period, share reviewed and monthly limit, and edit the scorecard.
---

Admins turn on Auto QA from its settings page. Looma emails every member, waits for the notice
period, and then scores resolved conversations.

## Before you start

- You need the admin role. Only an organization admin can change these settings.
- Your plan must include AI. If it doesn't, Looma tells you so and leaves Auto QA off.
- Scoring a member's work is employee monitoring. Tell your team first and, where the law
  requires it, consult employee representatives.

## Turn on Auto QA

1. In **Settings**, find the **Auto QA** card and click **Auto QA settings**.
2. Read **What your team is told**.
3. Check **Score replies automatically**.
4. Check **I have informed my team (and, where required, consulted employee representatives)**.
   You can't save without it.
5. Adjust the values below if you need to.
6. Click **Save Auto QA settings**.

Every member gets an email, and scoring starts when the **Notice period (days)** has passed. The
page then shows "Scoring conversations resolved from" and the date. Other members see the date as
**Scoring starts**.

| Setting                                          | Allowed values | Default |
| ------------------------------------------------ | -------------- | ------- |
| **Notice period (days)**                         | 0 to 30        | 7       |
| **Share of resolved conversations reviewed (%)** | 1 to 100       | 100     |
| **Reviews per month**                            | 10 to 20,000   | 1,000   |

Conversations resolved before the notice period ends are not scored. With a share below 100,
Looma reviews only that percentage of resolved conversations. Once an organization reaches
**Reviews per month**, Looma stops until the next month; the limit resets at the start of each
calendar month (UTC). A value outside its range is refused and nothing changes. Other members see
the share as **Share reviewed**.

## Edit the scorecard

The **Scorecard** card on the same page sets what Auto QA scores.

1. Under **Default criteria**, uncheck any criterion you don't want scored. At least one criterion
   must stay.
2. Under **Custom criteria**, click **Add a criterion** to add your own, up to 5. Give each a name,
   up to 60 characters and different from the others, and describe **What a good reply does**, up
   to 200 characters, in plain language.
3. To drop a custom criterion, click **Remove criterion** next to it.
4. Click **Save scorecard**.

Changes apply to conversations reviewed after you save.

## Turn off Auto QA

Uncheck **Score replies automatically** and click **Save Auto QA settings**. Reviews that were
waiting are cancelled. Scores already given stay until they reach 365 days.

## What happens next

Members open the **Quality** page to see their scores. See
[Review, correct and dispute scores](../review-qa-scores/).
