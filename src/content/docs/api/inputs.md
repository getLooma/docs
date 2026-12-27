---
title: "Inputs"
description: "Every input the Looma API accepts: the filters of the lists and the values that mutations take."
sidebar:
  order: 301
---

What you send in arguments. Leave out a field that is not required, unless you want to clear it with null.

## ConversationFilter

Which conversations to return.

<div class="api-fields">

- **`status`** [`ConversationStatus`](/api/enums/#conversationstatus)
- **`channel`** [`Channel`](/api/enums/#channel)
- **`integrationId`** `ID`

  The integration they came through.
- **`assigneeId`** `ID`

  The member they are assigned to.
- **`issueId`** `ID`

  The issue they are about.
- **`updatedAfter`** [`DateTime`](/api/enums/#datetime)

  Changed after this time.

</div>

## ConversationTagsSetInput

<div class="api-fields">

- **`conversationId`** `ID!` _Required_
- **`tagIds`** `[ID!]!` _Required_

  Every tag the conversation has afterwards, at most 10. An empty list removes them all.

</div>

## ConversationUpdateInput

<div class="api-fields">

- **`id`** `ID!` _Required_
- **`status`** [`ConversationStatus`](/api/enums/#conversationstatus)
- **`priority`** `Int`

  From 1 to 25. Null clears it.
- **`assigneeId`** `ID`

  A member's id. Null unassigns the conversation.
- **`fields`** [`[FieldValueInput!]`](/api/inputs/#fieldvalueinput)

  Fields you don't name keep their value.

</div>

## CustomerPropertiesSetInput

<div class="api-fields">

- **`customerId`** `ID!` _Required_

  Starts with `cus_`.
- **`properties`** [`[FieldValueInput!]!`](/api/inputs/#fieldvalueinput) _Required_

</div>

## FieldValueInput

A value to set.

<div class="api-fields">

- **`key`** `String!` _Required_

  The key set in Looma.
- **`value`** `String`

  Null clears it.

</div>

## IssueFilter

Which issues to return.

<div class="api-fields">

- **`status`** [`IssueStatus`](/api/enums/#issuestatus)
- **`updatedAfter`** [`DateTime`](/api/enums/#datetime)

  Changed after this time.

</div>

## IssueUpdateInput

<div class="api-fields">

- **`id`** `ID!` _Required_
- **`status`** [`IssueStatus`](/api/enums/#issuestatus)

  Any status except `REGRESSED`, which Looma sets.
- **`assigneeId`** `ID`

  A member's id. Null unassigns the issue.

</div>

## MessageCreateInput

<div class="api-fields">

- **`conversationId`** `ID!` _Required_
- **`kind`** [`MessageKind!`](/api/enums/#messagekind) _Required_
- **`body`** `String!` _Required_
- **`authorId`** `ID!` _Required_

  The member who writes it. The customer sees their name on a reply.

</div>
