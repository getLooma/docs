---
title: "Objects"
description: "Every object the Looma API returns, with its fields, their types and the access a token needs to read them."
sidebar:
  order: 300
---

What queries and mutations return. A type ending in `!` is never null, and one in brackets, such as `[Tag!]!`, is a list.

## Analysis

What Looma's AI read in a conversation, with your team's corrections.

<div class="api-facts">

- **Access:** Read conversations

</div>

<div class="api-fields">

- **`id`** `ID!`
- **`summary`** `String`

  One or two sentences on what the conversation is about.
- **`sentiment`** `String`

  Such as `positive`, `neutral` or `negative`.
- **`sentimentScore`** `Float`

  From 0, very negative, to 1, very positive.
- **`urgencyScore`** `Float`

  From 0 to 1.
- **`frustrationScore`** `Float`

  From 0 to 1.
- **`churnRiskScore`** `Float`

  How likely the customer is to leave, from 0 to 1.
- **`customerIntent`** `String`

  What the customer wants.
- **`intentKind`** [`IssueKind`](/api/enums/#issuekind)
- **`topics`** `[String!]!`

  At most five.
- **`actionItems`** `[String!]!`

  What the AI suggests your team does next. At most five.
- **`escalationRecommended`** `Boolean`

  Whether a person should take over.
- **`language`** `String`

  The language the customer writes in.
- **`requestedRemedy`** [`RequestedRemedy`](/api/enums/#requestedremedy)
- **`safetyConcern`** [`SafetyConcern`](/api/enums/#safetyconcern)

  Whether someone's safety may be at risk.
- **`createdAt`** [`DateTime!`](/api/enums/#datetime)

</div>

## Attachment

A file's details. The file itself is opened in Looma.

<div class="api-facts">

- **Access:** Read conversations

</div>

<div class="api-fields">

- **`id`** `ID!`
- **`filename`** `String`
- **`mimeType`** `String`
- **`size`** `Float`

  In bytes.

</div>

## Conversation

A conversation with a customer, on any channel.

<div class="api-facts">

- **Access:** Read conversations

</div>

<div class="api-fields">

- **`id`** `ID!`
- **`subject`** `String`
- **`status`** [`ConversationStatus!`](/api/enums/#conversationstatus)
- **`priority`** `Int`

  From 1 to 25; a higher number is more urgent. Null when nobody set one.
- **`channel`** [`Channel!`](/api/enums/#channel)

  Where the conversation takes place.
- **`integrationId`** `ID!`

  The integration the conversation came through.
- **`externalId`** `String`

  The id an API integration sent it with. Null for any other conversation.
- **`assigneeId`** `ID`

  The member it is assigned to.
- **`assignee`** [`Member`](/api/objects/#member)

  The member it is assigned to, or null when they left the organization.
- **`customer`** [`Customer`](/api/objects/#customer)

  The customer, or null when Looma does not know who it is.
- **`tags`** [`[Tag!]!`](/api/objects/#tag)

  At most 10.
- **`fields`** [`[FieldValue!]!`](/api/objects/#fieldvalue)

  The values of your organization's conversation fields.
- **`messages`** [`MessageConnection!`](/api/objects/#messageconnection)

  The conversation's messages, the oldest first. Takes `first: Int!`, `after: String`.
- **`issues`** [`IssueConnection!`](/api/objects/#issueconnection)

  The issues the conversation is about. Takes `first: Int!`, `after: String`.
- **`analysis`** [`Analysis`](/api/objects/#analysis)

  The latest AI analysis, with your team's corrections. Null when there is none.
- **`aiOffReason`** [`AiOffReason`](/api/enums/#aioffreason)

  Why AI is off for this conversation, or null while it is on.
- **`imported`** `Boolean!`

  Whether it was imported from another help desk.
- **`isSpam`** `Boolean!`

  Whether it is in Spam: your team marked it, or its sender is blocked. It is deleted after 30 days.
- **`mergedIntoId`** `ID`

  The conversation its messages are in, when your team merged it into another. It has no messages itself.
- **`createdAt`** [`DateTime!`](/api/enums/#datetime)
- **`updatedAt`** [`DateTime!`](/api/enums/#datetime)
- **`resolvedAt`** [`DateTime`](/api/enums/#datetime)
- **`redactedAt`** [`DateTime`](/api/enums/#datetime)

  When its content was erased. An erased conversation has no text.

</div>

## ConversationConnection

A page of conversations.

<div class="api-facts">

- **Access:** Read conversations

</div>

<div class="api-fields">

- **`nodes`** [`[Conversation!]!`](/api/objects/#conversation)
- **`pageInfo`** [`PageInfo!`](/api/objects/#pageinfo)

</div>

## ConversationsUpsertPayload

<div class="api-fields">

- **`job`** [`Job`](/api/objects/#job)

  The work Looma does next, or null when `userErrors` says why nothing was accepted.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the conversations were accepted.

</div>

## ConversationTagsSetPayload

<div class="api-fields">

- **`tagIds`** `[ID!]`

  The conversation's tags after the change, or null when `userErrors` says why nothing changed.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the tags were set.

</div>

## ConversationUpdated

What a conversation update can change, after the change.

<div class="api-fields">

- **`id`** `ID!`
- **`status`** [`ConversationStatus!`](/api/enums/#conversationstatus)
- **`priority`** `Int`
- **`assigneeId`** `ID`
- **`fieldsSet`** `[String!]!`

  The keys of the fields that were set.
- **`updatedAt`** [`DateTime!`](/api/enums/#datetime)

</div>

## ConversationUpdatePayload

<div class="api-fields">

- **`conversation`** [`ConversationUpdated`](/api/objects/#conversationupdated)

  The conversation after the change, or null when `userErrors` says why nothing changed.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the conversation was changed.

</div>

## Customer

A customer of your organization.

<div class="api-facts">

- **Access:** Read customers

</div>

<div class="api-fields">

- **`id`** `ID!`

  Starts with `cus_`. It is the same in every answer and webhook, and only your organization has it.
- **`identities`** [`[CustomerIdentity!]!`](/api/objects/#customeridentity)

  How the customer is known on each integration.
- **`metafields`** [`[Metafield!]!`](/api/objects/#metafield)

  What your organization knows about the customer: a plan, a renewal date.
- **`createdAt`** [`DateTime!`](/api/enums/#datetime)
- **`updatedAt`** [`DateTime!`](/api/enums/#datetime)
- **`redactedAt`** [`DateTime`](/api/enums/#datetime)

  When the customer's data was erased.

</div>

## CustomerIdentity

How a customer is known on one integration.

<div class="api-facts">

- **Access:** Read customers

</div>

<div class="api-fields">

- **`id`** `ID!`
- **`integrationId`** `ID!`
- **`channel`** [`Channel!`](/api/enums/#channel)
- **`externalId`** `String`

  The customer's id on that integration, such as the id your own system sent. Null when there is none.
- **`createdAt`** [`DateTime!`](/api/enums/#datetime)

</div>

## CustomersUpsertPayload

<div class="api-fields">

- **`job`** [`Job`](/api/objects/#job)

  The work Looma does next, or null when `userErrors` says why nothing was accepted.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the customers were accepted.

</div>

## FieldValue

The value of a conversation field, by the key set in Looma.

<div class="api-fields">

- **`key`** `String!`
- **`value`** `String!`

  A number or a date is written as text, such as `42` or `2027-01-15`.

</div>

## Issue

A problem, question or request that Looma found in one or more conversations. To read its conversations, filter `conversations` by `issueId`.

<div class="api-facts">

- **Access:** Read issues

</div>

<div class="api-fields">

- **`id`** `ID!`
- **`title`** `String!`
- **`description`** `String`
- **`kind`** [`IssueKind!`](/api/enums/#issuekind)
- **`severity`** [`IssueSeverity!`](/api/enums/#issueseverity)
- **`status`** [`IssueStatus!`](/api/enums/#issuestatus)
- **`assigneeId`** `ID`

  The member who owns it.
- **`assignee`** [`Member`](/api/objects/#member)

  The member who owns it, or null when they left the organization.
- **`occurrenceCount`** `Int!`

  How many times it was seen.
- **`firstSeenAt`** [`DateTime!`](/api/enums/#datetime)
- **`lastSeenAt`** [`DateTime!`](/api/enums/#datetime)
- **`resolvedAt`** [`DateTime`](/api/enums/#datetime)
- **`escalatingSince`** [`DateTime`](/api/enums/#datetime)

  Since when it has been growing unusually fast. Null while it is not.
- **`createdAt`** [`DateTime!`](/api/enums/#datetime)
- **`updatedAt`** [`DateTime!`](/api/enums/#datetime)

</div>

## IssueConnection

A page of issues.

<div class="api-facts">

- **Access:** Read issues

</div>

<div class="api-fields">

- **`nodes`** [`[Issue!]!`](/api/objects/#issue)
- **`pageInfo`** [`PageInfo!`](/api/objects/#pageinfo)

</div>

## IssueUpdated

What an issue update can change, after the change.

<div class="api-fields">

- **`id`** `ID!`
- **`status`** [`IssueStatus!`](/api/enums/#issuestatus)
- **`assigneeId`** `ID`
- **`updatedAt`** [`DateTime!`](/api/enums/#datetime)

</div>

## IssueUpdatePayload

<div class="api-fields">

- **`issue`** [`IssueUpdated`](/api/objects/#issueupdated)

  The issue after the change, or null when `userErrors` says why nothing changed.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the issue was changed.

</div>

## Job

The customers or conversations of one request, and what became of them.

<div class="api-fields">

- **`id`** `ID!`
- **`status`** [`JobStatus!`](/api/enums/#jobstatus)
- **`received`** `Int!`

  How many you sent.
- **`kept`** `Int`

  How many Looma kept. Null until the job is done.
- **`leftOut`** `Int`

  How many Looma left out. Null until the job is done.
- **`problems`** [`[JobProblem!]!`](/api/objects/#jobproblem)

  One for each customer or conversation left out.
- **`createdAt`** [`DateTime!`](/api/enums/#datetime)
- **`finishedAt`** [`DateTime`](/api/enums/#datetime)

  When it was done or failed.

</div>

## JobProblem

A customer or conversation that was left out.

<div class="api-fields">

- **`index`** `Int!`

  Its position in the list you sent, from 0.
- **`externalId`** `String`

  The id you sent it with. Null when it had none, and 30 days after you sent it.
- **`reason`** [`JobProblemReason!`](/api/enums/#jobproblemreason)

  Why it was left out.
- **`message`** `String!`

  What to do about it.

</div>

## Member

A person in your organization.

<div class="api-facts">

- **Access:** Read members

</div>

<div class="api-fields">

- **`id`** `ID!`
- **`name`** `String`
- **`email`** `String!`
- **`role`** `String!`

  The name of their role, such as `admin`.
- **`isOwner`** `Boolean!`

  Whether they own the organization.

</div>

## MemberConnection

A page of members.

<div class="api-facts">

- **Access:** Read members

</div>

<div class="api-fields">

- **`nodes`** [`[Member!]!`](/api/objects/#member)
- **`pageInfo`** [`PageInfo!`](/api/objects/#pageinfo)

</div>

## Message

A message or a note in a conversation.

<div class="api-facts">

- **Access:** Read conversations

</div>

<div class="api-fields">

- **`id`** `ID!`
- **`kind`** [`MessageKind!`](/api/enums/#messagekind)
- **`body`** `String`

  The text. Null when it was erased.
- **`sender`** [`MessageSender!`](/api/objects/#messagesender)

  Who wrote it.
- **`deliveryStatus`** [`DeliveryStatus`](/api/enums/#deliverystatus)

  How far a reply has come. Null for any other message.
- **`attachments`** [`[Attachment!]!`](/api/objects/#attachment)

  The files sent with it.
- **`createdAt`** [`DateTime!`](/api/enums/#datetime)

</div>

## MessageConnection

A page of messages.

<div class="api-facts">

- **Access:** Read conversations

</div>

<div class="api-fields">

- **`nodes`** [`[Message!]!`](/api/objects/#message)
- **`pageInfo`** [`PageInfo!`](/api/objects/#pageinfo)

</div>

## MessageCreated

The message that was created. Read its text with `conversation`.

<div class="api-fields">

- **`id`** `ID!`
- **`conversationId`** `ID!`
- **`kind`** [`MessageKind!`](/api/enums/#messagekind)
- **`authorId`** `ID!`
- **`deliveryStatus`** [`DeliveryStatus`](/api/enums/#deliverystatus)

  How far a reply has come. Null for a note.
- **`createdAt`** [`DateTime!`](/api/enums/#datetime)

</div>

## MessageCreatePayload

<div class="api-fields">

- **`message`** [`MessageCreated`](/api/objects/#messagecreated)

  The new message, or null when `userErrors` says why there is none.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the message was created.

</div>

## MessageSender

Who wrote a message.

<div class="api-facts">

- **Access:** Read conversations

</div>

<div class="api-fields">

- **`type`** [`SenderType!`](/api/enums/#sendertype)
- **`name`** `String`
- **`memberId`** `ID`

  The member's id, when a member wrote it.
- **`customerId`** `ID`

  The customer's id, when the customer wrote it.

</div>

## Metafield

One value your organization keeps about a customer, by its key.

<div class="api-facts">

- **Access:** Read customers

</div>

<div class="api-fields">

- **`key`** `String!`
- **`value`** `String!`

  A number or a date is written as text, such as `42` or `2027-01-15`. For a link to a metaobject it is the metaobject's `externalId`, the newest one's when the customer has several.
- **`values`** `[String!]!`

  The `externalId` of every metaobject a link is to, the newest first. For any other metafield, its one value.
- **`definitionId`** `ID`

  The definition of this key: `mfd_…`, or `mod_…` for a link to a metaobject. Null while the key has none.
- **`metaobject`** [`Metaobject`](/api/objects/#metaobject)

  The metaobject this links to, such as the customer's company, the newest one when there are several. Null for any other metafield.
- **`metaobjects`** [`[Metaobject!]!`](/api/objects/#metaobject)

  Every metaobject this links to, the newest first. Empty for any other metafield.
- **`source`** [`MetafieldSource!`](/api/enums/#metafieldsource)

  Where the value came from.
- **`updatedAt`** [`DateTime!`](/api/enums/#datetime)

</div>

## MetafieldDefinition

What a metafield is: its name, its key and the values it takes.

<div class="api-facts">

- **Access:** Read customers

</div>

<div class="api-fields">

- **`id`** `ID!`

  Starts with `mfd_`. You can write a value by this id or by the key.
- **`key`** `String!`
- **`name`** `String!`
- **`description`** `String!`
- **`type`** [`MetafieldType!`](/api/enums/#metafieldtype)
- **`options`** `[String!]!`

  The values a dropdown takes. Empty for the other types.
- **`pinned`** `Boolean!`

  Whether conversations show it without opening Show all.

</div>

## MetafieldDefinitionCreatePayload

<div class="api-fields">

- **`metafieldDefinition`** [`MetafieldDefinition`](/api/objects/#metafielddefinition)

  The new definition, or null when `userErrors` says why there is none.
- **`valuesNotFitting`** `Int`

  How many customers have a value sent before that does not fit the type. It is kept, unused, until you send another.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the definition was created.

</div>

## MetafieldDefinitionDeletePayload

<div class="api-fields">

- **`deletedId`** `ID`

  The id of the deleted definition, or null when `userErrors` says why it is still there.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the definition was deleted.

</div>

## MetafieldDefinitionUpdatePayload

<div class="api-fields">

- **`metafieldDefinition`** [`MetafieldDefinition`](/api/objects/#metafielddefinition)

  The definition after the change, or null when `userErrors` says why nothing changed.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the definition was changed.

</div>

## MetafieldSet

A metafield that was set or cleared.

<div class="api-fields">

- **`ownerId`** `ID!`

  The customer. Starts with `cus_`.
- **`key`** `String!`
- **`definitionId`** `ID`

  Null while the key has no definition.

</div>

## MetafieldsSetPayload

<div class="api-fields">

- **`metafields`** [`[MetafieldSet!]`](/api/objects/#metafieldset)

  What was set, in the order you sent it, or null when `userErrors` says why nothing changed.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when every metafield was set.

</div>

## Metaobject

Something several customers share, such as a company. Only your own systems write one.

<div class="api-facts">

- **Access:** Read customers

</div>

<div class="api-fields">

- **`externalId`** `String!`

  The metaobject's id in your system.
- **`definitionKey`** `String!`

  The key of its definition, such as `company`.
- **`fields`** [`[MetaobjectField!]!`](/api/objects/#metaobjectfield)

  The fields that have a value, in the definition's order. Empty when a customer was linked to it before it was sent.

</div>

## MetaobjectConnection

A page of metaobjects.

<div class="api-facts">

- **Access:** Read customers

</div>

<div class="api-fields">

- **`nodes`** [`[Metaobject!]!`](/api/objects/#metaobject)
- **`pageInfo`** [`PageInfo!`](/api/objects/#pageinfo)

</div>

## MetaobjectDefinition

What a metaobject is: its name, its key and its fields.

<div class="api-facts">

- **Access:** Read customers

</div>

<div class="api-fields">

- **`id`** `ID!`

  Starts with `mod_`.
- **`key`** `String!`

  It names the definition in every request, and is the key of the metafield that links a customer to one.
- **`name`** `String!`
- **`description`** `String!`
- **`many`** `Boolean!`

  Whether a customer may have several, such as deals.
- **`fields`** [`[MetaobjectFieldDefinition!]!`](/api/objects/#metaobjectfielddefinition)

  From 1 to 20.

</div>

## MetaobjectDefinitionCreatePayload

<div class="api-fields">

- **`metaobjectDefinition`** [`MetaobjectDefinition`](/api/objects/#metaobjectdefinition)

  The new definition, or null when `userErrors` says why there is none.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the definition was created.

</div>

## MetaobjectDefinitionDeletePayload

<div class="api-fields">

- **`deletedId`** `ID`

  The id of the deleted definition, or null when `userErrors` says why it is still there.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the definition was deleted.

</div>

## MetaobjectDefinitionUpdatePayload

<div class="api-fields">

- **`metaobjectDefinition`** [`MetaobjectDefinition`](/api/objects/#metaobjectdefinition)

  The definition after the change, or null when `userErrors` says why nothing changed.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the definition was changed.

</div>

## MetaobjectDeletePayload

<div class="api-fields">

- **`deletedExternalId`** `String`

  The `externalId` of the deleted metaobject, or null when `userErrors` says why it is still there.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when the metaobject was deleted.

</div>

## MetaobjectField

One value of a metaobject, by its field's key.

<div class="api-facts">

- **Access:** Read customers

</div>

<div class="api-fields">

- **`key`** `String!`
- **`value`** `String!`

  A number or a date is written as text, such as `42` or `2027-01-15`. For a connection it is the newest connected metaobject's `externalId`.
- **`values`** `[String!]!`

  The `externalId` of every metaobject a connection is to, the newest first. For any other field, its one value.
- **`source`** [`MetafieldSource!`](/api/enums/#metafieldsource)

  Where the value came from.
- **`updatedAt`** [`DateTime!`](/api/enums/#datetime)

</div>

## MetaobjectFieldDefinition

A field of a metaobject definition.

<div class="api-facts">

- **Access:** Read customers

</div>

<div class="api-fields">

- **`key`** `String!`
- **`name`** `String!`
- **`description`** `String!`
- **`type`** [`MetafieldType!`](/api/enums/#metafieldtype)
- **`options`** `[String!]!`

  The values a dropdown takes. Empty for the other types.
- **`connectsTo`** `String`

  The key of the definition a METAOBJECT field connects to. Null for the other types.
- **`many`** `Boolean!`

  Whether a METAOBJECT field connects to several.
- **`pinned`** `Boolean!`

  Whether conversations show it without opening Show all.

</div>

## MetaobjectsUpsertPayload

<div class="api-fields">

- **`metaobjects`** [`[MetaobjectUpserted!]`](/api/objects/#metaobjectupserted)

  What was written, in the order you sent it, or null when `userErrors` says why nothing changed.
- **`userErrors`** [`[UserError!]!`](/api/objects/#usererror)

  Empty when every metaobject was written.

</div>

## MetaobjectUpserted

A metaobject that was added or updated.

<div class="api-fields">

- **`externalId`** `String!`

  The metaobject's id in your system.
- **`definitionKey`** `String!`

  The key of its definition, such as `company`.

</div>

## PageInfo

Where a page of a list ends.

<div class="api-fields">

- **`hasNextPage`** `Boolean!`

  Whether there are more items after this page.
- **`endCursor`** `String`

  Send it as `after` to get the next page. Null on the last page.

</div>

## Tag

A tag of your organization.

<div class="api-facts">

- **Access:** Read conversations

</div>

<div class="api-fields">

- **`id`** `ID!`
- **`name`** `String!`
- **`color`** `String!`

</div>

## TagConnection

A page of tags.

<div class="api-facts">

- **Access:** Read conversations

</div>

<div class="api-fields">

- **`nodes`** [`[Tag!]!`](/api/objects/#tag)
- **`pageInfo`** [`PageInfo!`](/api/objects/#pageinfo)

</div>

## UserError

A reason a mutation changed nothing.

<div class="api-fields">

- **`field`** `String`

  The input field to correct, or null when the problem is not with one field.
- **`message`** `String!`

  What to correct.

</div>
