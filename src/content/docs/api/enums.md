---
title: "Enums and scalars"
description: "The fixed values that fields of the Looma API can hold, such as the status of a conversation, and its date format."
sidebar:
  order: 302
---

The values a field can hold. Write them without quotes in a query and with quotes in JSON variables.

## AiOffReason

Why AI is off for a conversation.

<div class="api-fields">

- **`NOT_ENTITLED`**

  Your plan does not include AI.
- **`ORGANIZATION_OFF`**

  An admin turned AI off for the organization.
- **`INTEGRATION_OFF`**

  AI is off for the conversation's integration.
- **`LIMIT_REACHED`**

  This month's AI limit is reached.
- **`IMPORTED_HISTORY`**

  The conversation was imported, and imported conversations are not analysed.
- **`OTHER`**

  A reason this version does not name.

</div>

## Channel

Where a conversation takes place.

<div class="api-fields">

- **`CHAT_WIDGET`**

  The chat on your website or store.
- **`EMAIL`**
- **`SHOPIFY`**
- **`GMAIL`**
- **`MICROSOFT365`**

  A Microsoft 365 mailbox.
- **`SLACK`**
- **`DISCORD`**
- **`MESSENGER`**
- **`INSTAGRAM`**
- **`PHONE`**

  Text messages.
- **`API`**

  A custom integration.
- **`GORGIAS`**
- **`DIXA`**
- **`ZENDESK`**
- **`OTHER`**

  A channel this version does not name.

</div>

## ConversationStatus

<div class="api-fields">

- **`OPEN`**
- **`PENDING`**

  Waiting for the customer.
- **`RESOLVED`**
- **`CLOSED`**

</div>

## DeliveryStatus

<div class="api-fields">

- **`QUEUED`**
- **`SENT`**
- **`DELIVERED`**
- **`BOUNCED`**
- **`COMPLAINED`**
- **`FAILED`**

</div>

## IssueKind

<div class="api-fields">

- **`QUESTION`**
- **`PROBLEM`**
- **`REQUEST`**

</div>

## IssueSeverity

<div class="api-fields">

- **`LOW`**
- **`MEDIUM`**
- **`HIGH`**
- **`CRITICAL`**

</div>

## IssueStatus

<div class="api-fields">

- **`OPEN`**
- **`ACKNOWLEDGED`**
- **`RESOLVED`**
- **`REGRESSED`**

  It came back after it was resolved. Looma sets this one.
- **`IGNORED`**

</div>

## MessageKind

<div class="api-fields">

- **`REPLY`**

  The customer and your team see it.
- **`NOTE`**

  Only your team sees it.

</div>

## RequestedRemedy

What the customer asks for to put things right.

<div class="api-fields">

- **`NONE`**
- **`REFUND`**
- **`RETURN`**
- **`REPLACEMENT`**
- **`CREDIT`**
- **`CANCELLATION`**

</div>

## SafetyConcern

<div class="api-fields">

- **`NONE`**
- **`SELF_HARM`**

  The customer may intend to harm themselves.
- **`HARM_TO_OTHERS`**

  Someone may intend to harm another person.
- **`DANGER_TO_LIFE`**

  Someone is in danger now for another reason.

</div>

## SenderType

<div class="api-fields">

- **`CUSTOMER`**
- **`MEMBER`**

  A member of your organization.
- **`AI`**

  Looma's AI.
- **`SYSTEM`**

  Looma itself, such as an automatic notice.

</div>

## DateTime

A date and time in UTC, in RFC 3339 format, such as `2027-01-15T12:00:00Z`.
