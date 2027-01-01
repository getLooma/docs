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
- **`SPAM`**

  The conversation is in Spam.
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
- **`WHATSAPP`**
- **`PHONE`**

  Text messages.
- **`API`**

  An API integration.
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

## JobProblemReason

<div class="api-fields">

- **`UNKNOWN_CUSTOMER`**

  The conversation names a customer by an id Looma does not know.
- **`INVALID_EMAIL`**
- **`TOO_LONG`**

  An id or an email is over 1,000 characters.
- **`INVALID_CHARACTER`**

  It has a null character (U+0000).
- **`OTHER`**

  A reason this version does not name.

</div>

## JobStatus

<div class="api-fields">

- **`PENDING`**

  Looma has it and is working through it.
- **`DONE`**
- **`FAILED`**

  Looma could not process it and kept nothing. Send the request again.

</div>

## MessageAuthor

Who wrote a message you send.

<div class="api-fields">

- **`CUSTOMER`**
- **`TEAM`**

  A person on your team.
- **`SYSTEM`**

  Your system, such as an automatic notice.

</div>

## MessageKind

<div class="api-fields">

- **`REPLY`**

  The customer and your team see it.
- **`NOTE`**

  Only your team sees it.

</div>

## MetafieldSource

<div class="api-fields">

- **`TEAM`**

  A person on your team, in Looma.
- **`API`**

  This API.
- **`CHAT`**

  The signed token of your website's chat.
- **`HUBSPOT`**
- **`OTHER`**

  A source this version does not name.

</div>

## MetafieldType

<div class="api-fields">

- **`TEXT`**

  Up to 500 characters.
- **`NUMBER`**

  A decimal number, such as `42` or `-1.5`.
- **`DROPDOWN`**

  One of the definition's `options`, whatever the case.
- **`DATE`**

  A day, written as `2027-01-15`.
- **`METAOBJECT`**

  A connection to other metaobjects. Only a field of a metaobject definition has this type.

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
