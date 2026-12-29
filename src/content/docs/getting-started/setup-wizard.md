---
title: Set up your organization with the setup wizard
description: The setup wizard takes an admin through six steps, from describing the team to a first look at Looma. Every step can be skipped and resumed later.
sidebar:
  order: 2
---

The setup wizard opens right after you create an organization. It takes an admin through six
steps: **About your team**, **Connect a channel**, **Let Looma analyse your conversations**,
**Invite your team**, **Thresholds and notifications** and **A first look at Looma**. You can
skip any step, leave at any time, and pick up later from the setup checklist in the inbox.

## Before you start

- You need the admin role. Other members who open the wizard see "An admin sets up the
  organization. You can start working from the inbox."
- The wizard opens by itself only for the person who created the organization. Other admins
  reach it from the [setup checklist](#resume-from-the-setup-checklist).

## Move through the wizard

Each step shows its position, for example "Step 2 of 6". The step bar at the top, under **Set up**
and your organization's name, shows every step as a box with its number, a status icon and its
title. Click a box to open that step.

- On a wide screen, all the steps sit in one row. On a medium screen they sit in three columns.
- On a narrow screen, each box shows only the number and the status icon. Hover over a box, or
  move to it with the keyboard, to see the step's full name. The step's name is also the heading
  below the bar.
- The status icon differs for each status, so you don't depend on color to read it.

- **Continue** saves the step and opens the next one. On the last step it is called **Finish**.
- **Skip** marks the step as skipped and opens the next one.
- **Back** opens the previous step and changes nothing.
- **Exit setup** opens the inbox and changes nothing.

If Looma can't save a step, it says "Could not save this step. Try again." and stays on the step.

## Step 1: About your team

Looma asks three questions so it can point you at the right first steps. Every question is
optional, and **Continue** works with any of them left blank.

<!-- vale Looma.Weasel = NO -->

| Question                                        | Choices                                                                                                                                                                               |
| ----------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **How many people answer your customers?**      | One of **Just me**, **2–10**, **11–50**, **51–200** or **More than 200**                                                                                                              |
| **Where do your customers reach you?**          | Any of **Shopify**, **Our own system (API)**, **Email (our own inbox)**, **Chat on our site**, **Discord**, **HubSpot**, **Gorgias**, **Slack**, **Zendesk**, **Intercom**, **Other** |
| **What are you looking to achieve with Looma?** | Any of **Reply faster**, **Find recurring issues**, **Reduce churn**, **Catch risky customers**, **Understand how customers feel**                                                    |

<!-- vale Looma.Weasel = YES -->

Choose every channel you use, including one Looma can't connect: the list records what your
customers use, and it doesn't connect anything by itself.

Your answers change the next steps:

- The channels you choose decide which integrations the next step shows first.
- A team of one doesn't get the **Invite your team** step, so the wizard has five steps.
- The goals you choose decide which features the last step shows first.

To change your answers later, open this step again from the setup checklist.

## Step 2: Connect a channel

This step brings in your customers' conversations from wherever they reach you. Under **Where
your customers reach you**, it shows a card for each integration.

1. Click the card of the integration you want. Its setup opens.
2. Follow the setup, then click **Back to setup** to return to the wizard.
3. When the step says "A channel is connected. Continue when you are ready.", click
   **Continue**.

How the step chooses what to show:

- The integrations for the channels you chose in step 1 come first. If you chose none, the one
  Looma suggests for your industry comes first, marked **Suggested**.
- **API**, which connects your own systems with the [Looma API](/api/), is always offered.
- A card you can't click is an integration that can't be connected at the moment.
- Integrations you have already connected are listed under **Already connected**.
- Channels you chose that Looma has no integration for are listed under **Not available yet**.
  You can log their conversations by hand with **Log a conversation** in the inbox, or send them
  through the [Looma API](/api/send-data/).

**Continue** appears only once a channel is connected. Until then, use **Skip** and connect one
later.

## Step 3: Let Looma analyse your conversations

Looma's AI reads each conversation to say what the customer wants and how they feel, groups
recurring problems into issues, flags customers at risk of leaving and drafts replies. AI is off
until you turn it on. This step does it in one click.

If AI is in your plan, click **Turn on AI**. Looma turns AI on for the organization and for
each integration that is connected now and brings in conversations, such as the chat widget,
email or Shopify. Notification-only connectors, such as Linear, Slack notifications and Discord
notifications, are left as they are.

If AI isn't in your plan, the step says what to do instead. If you can't turn AI on, get in touch
with Looma.

Once AI is on, the step says "AI is on." Looma analyses the conversations of the last 24 hours,
then each new customer message on those integrations as it arrives.

An integration you connect later that brings in conversations starts with AI on, as long as your
organization uses AI. To turn it off, go to **Settings → AI settings**. See
[Turn AI on or off](../../ai/turn-ai-on-or-off/).

**Continue** appears once AI is on. You don't have to turn AI on now: on this step the skip
button reads **Not now**. Unlike a skipped step elsewhere, **Not now** counts toward setup. You
can turn AI on later in **Settings → AI settings**.

## Step 4: Invite your team

Invite the teammates who answer customers with you. This step isn't shown to a team of one.

1. Enter your teammate's **Email**, for example `jane@example.com`.
2. Choose a **Role**. **Agent** is selected by default.
3. Click **Invite**. The step says "Invitation sent to jane@example.com. It expires in 7 days."
   and lists the invitation under **Invitations**.

Looma emails your teammate a link. They join with that email address, whether or not they
already have a Looma account.

**Continue** appears once your organization has a second member or at least one open invitation.

| Message                                                     | Cause                                                |
| ----------------------------------------------------------- | ---------------------------------------------------- |
| "This person is already a member."                          | The address belongs to a member of the organization. |
| "Too many invitations were sent recently. Try again later." | Looma limits how many invitations you send at once.  |

## Step 5: Thresholds and notifications

This step sets how conversations cluster into issues, when an issue triggers the threshold
alert, and whether your team hears about new issues. It is optional, and the defaults suit most
teams.

| Field                                                   | What it sets                                                                                                     | Allowed values                    | Default   |
| ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------- | --------- |
| **How similar conversations must be to share an issue** | The largest distance at which a conversation still joins its nearest issue. Above it, Looma creates a new issue. | Greater than 0 and at most 2      | 0.25      |
| **Conversations before a threshold alert**              | How many conversations an issue needs within the alert window before Looma sends the threshold alert.            | A whole number between 1 and 1000 | 3         |
| **Alert window (hours)**                                | The period in which an issue's conversations count toward the threshold.                                         | A whole number between 1 and 720  | 24        |
| **Notify the team about each new issue**                | Whether your team hears about each new issue.                                                                    | Checked or unchecked              | Unchecked |

**Continue** saves the four values. If a value is outside its range, the field shows the allowed
range and nothing is saved.

These settings apply to the whole team. Each member chooses which emails they get in
**Settings → Notifications**.

To change the thresholds later, go to **Settings → Issues**. Only admins can change them. To switch new-issue emails on or off later, use the **New issues** row in **Settings → Notifications**.

## Step 6: A first look at Looma

The last step shows what Looma does with every conversation it receives, one card per feature:
**Suggested replies**, **Issues**, **Churn risk in every analysis**, **Customer risk** and
**Sentiment**. Each card links to the inbox or the issues page.

- If you chose goals in step 1, their features come first and the others follow under **Also in
  Looma**.
- While AI is off, every feature that needs it is marked **Needs AI**, with a **Turn on AI** link
  back to step 3. **Customer risk** works without AI: it comes from your orders' refunds and
  chargebacks.
- If a conversation has arrived, the step shows it under **Your first conversation** (or **Your
  latest conversation**, with the number so far): its subject, the one-line summary of its
  analysis or "Not analysed yet", and an **Open the conversation** link.
- If none has arrived, the step says "No conversations yet." Click **Log a conversation in the
  inbox** to add one by hand.

Click **Finish** to open the inbox.

## Resume from the setup checklist

Until setup is done, admins see a setup checklist at the top of the inbox, titled "Set up" and
your organization's name. Other members never see it.

The checklist lists the six steps, each with a status, and says how many of the required steps
are done.

| Status       | Meaning                                                     |
| ------------ | ----------------------------------------------------------- |
| **Done**     | The step is finished.                                       |
| **Skipped**  | You skipped the step. Click **Resume** to open it.          |
| **To do**    | A required step you haven't done. Click **Start**.          |
| **Optional** | A step that setup doesn't need. Click **Start** to open it. |

Which steps count:

- **Connect a channel** is done once your organization has connected an integration such as Shopify or
  the API. The chat widget and inbound email don't count.
- **Turn on AI analysis** is done once AI is in your plan and is on for your organization and for
  at least one integration that brings in conversations. Here the chat widget and email count;
  Linear, Slack notifications and Discord notifications don't. Choosing **Not now** shows the
  step as **Skipped** with **Resume** while the checklist is shown. Once every required step is
  done the checklist disappears, so turn AI on in **Settings → AI settings** instead.
- **Invite your team** is done once your organization has a second member or an open
  invitation. It is optional for a team of one, and required otherwise, including when you
  haven't said how big your team is.
- **Take a first look** is done when you click **Finish** on the last step.
- **Tell us about your team** and **Set thresholds and notifications** are always optional.

The checklist disappears when every required step is done. A skipped step doesn't count, except
**Turn on AI analysis**, where **Not now** counts toward setup.

To hide the checklist before that, click **Dismiss**. To bring it back, go to
**Settings → General** and click **Show the setup checklist**.

## What happens next

- See [what happens to your first conversation](../first-conversation/) once it arrives.
- [Filter the inbox](../../inbox/filter-the-inbox/) to find the conversations that need you.
