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
- **`externalId`** `String`

  The id this token's integration sent it with.
- **`assigneeId`** `ID`

  The member they are assigned to.
- **`issueId`** `ID`

  The issue they are about.
- **`updatedAfter`** [`DateTime`](/api/enums/#datetime)

  Changed after this time.
- **`isSpam`** `Boolean`

  `true` returns only the conversations in Spam. They are left out otherwise.

</div>

## ConversationInput

A conversation to add, or to add messages to.

<div class="api-fields">

- **`externalId`** `String!` _Required_

  The conversation's id in your system. Sending it again adds only the messages Looma does not have.
- **`subject`** `String`
- **`customer`** [`CustomerInput`](/api/inputs/#customerinput)

  Who the conversation is with. With an email, a customer Looma does not know is added.
- **`messages`** [`[MessageInput!]!`](/api/inputs/#messageinput) _Required_

  At least one, the oldest first.

</div>

## ConversationsUpsertInput

<div class="api-fields">

- **`conversations`** [`[ConversationInput!]!`](/api/inputs/#conversationinput) _Required_

  From 1 to 250.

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

## CustomerInput

A customer to add or update. Give `externalId`, `email` or both.

<div class="api-fields">

- **`externalId`** `String`

  The customer's id in your system. Sending it again updates the same customer.
- **`email`** `String`

  The address alone, such as `jane@example.com`.
- **`name`** `String`

</div>

## CustomerPropertiesSetInput

<div class="api-fields">

- **`customerId`** `ID!` _Required_

  Starts with `cus_`.
- **`properties`** [`[FieldValueInput!]!`](/api/inputs/#fieldvalueinput) _Required_

</div>

## CustomersUpsertInput

<div class="api-fields">

- **`customers`** [`[CustomerInput!]!`](/api/inputs/#customerinput) _Required_

  From 1 to 250.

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

## MessageInput

A message of a conversation.

<div class="api-fields">

- **`externalId`** `String!` _Required_

  The message's id in your system.
- **`sender`** [`MessageAuthor!`](/api/enums/#messageauthor) _Required_

  Who wrote it.
- **`body`** `String!` _Required_
- **`sentAt`** [`DateTime`](/api/enums/#datetime)

  When it was written. Leave it out for a message written now.

</div>
