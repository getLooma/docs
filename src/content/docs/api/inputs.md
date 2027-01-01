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
- **`metafields`** [`[MetafieldInput!]`](/api/inputs/#metafieldinput)

  Up to 50. Metafields you don't name keep their value.

</div>

## CustomerMetafieldInput

A value to set on a customer Looma knows. Give `key` or `definitionId`, not both.

<div class="api-fields">

- **`ownerId`** `ID!` _Required_

  The customer. Starts with `cus_`.
- **`key`** `String`

  Lower-case letters, digits and underscores, starting with a letter. A key without a definition is kept as text.
- **`definitionId`** `ID`

  Starts with `mfd_`, or `mod_` for a link to a metaobject.
- **`value`** `String`

  For a link, the metaobject's `externalId`; you can send the metaobject itself later. Null clears it.
- **`values`** `[String!]`

  For a link, in place of `value`: the `externalId` of each metaobject the customer has, up to 100. They replace the ones you sent before, and an empty list clears them. More than one needs a definition with `many`.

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

## MetafieldDefinitionCreateInput

<div class="api-fields">

- **`key`** `String!` _Required_

  1 to 40 lower-case letters, digits and underscores, starting with a letter. It never changes.
- **`name`** `String!` _Required_

  What your team reads, up to 60 characters.
- **`description`** `String`

  Up to 200 characters.
- **`type`** [`MetafieldType!`](/api/enums/#metafieldtype) _Required_

  It never changes.
- **`options`** `[String!]`

  The values a dropdown takes, from 1 to 50.
- **`pinned`** `Boolean`

  True when left out.

</div>

## MetafieldDefinitionDeleteInput

<div class="api-fields">

- **`id`** `ID!` _Required_

  Starts with `mfd_`.
- **`deleteValues`** `Boolean!` _Required_

  True deletes your customers' values for good. False keeps them as text without a definition.

</div>

## MetafieldDefinitionUpdateInput

<div class="api-fields">

- **`id`** `ID!` _Required_

  Starts with `mfd_`.
- **`name`** `String`
- **`description`** `String`
- **`options`** `[String!]`

  Every value the dropdown takes from now on. One in use cannot be left out.
- **`pinned`** `Boolean`

</div>

## MetafieldInput

A value to set on a customer you send. Give `key` or `definitionId`, not both.

<div class="api-fields">

- **`key`** `String`

  Lower-case letters, digits and underscores, starting with a letter. A key without a definition is kept as text.
- **`definitionId`** `ID`

  Starts with `mfd_`, or `mod_` for a link to a metaobject.
- **`value`** `String`

  For a link, the metaobject's `externalId`; you can send the metaobject itself later. Null clears it.
- **`values`** `[String!]`

  For a link, in place of `value`: the `externalId` of each metaobject the customer has, up to 100. They replace the ones you sent before, and an empty list clears them. More than one needs a definition with `many`.

</div>

## MetafieldsSetInput

<div class="api-fields">

- **`metafields`** [`[CustomerMetafieldInput!]!`](/api/inputs/#customermetafieldinput) _Required_

  From 1 to 25.

</div>

## MetaobjectDefinitionCreateInput

<div class="api-fields">

- **`key`** `String!` _Required_

  1 to 40 lower-case letters, digits and underscores, starting with a letter, such as `company`. It never changes.
- **`name`** `String!` _Required_

  What your team reads, up to 60 characters.
- **`description`** `String`

  Up to 200 characters.
- **`many`** `Boolean`

  Whether a customer may have several, such as deals. False when left out.
- **`fields`** [`[MetaobjectFieldDefinitionCreateInput!]!`](/api/inputs/#metaobjectfielddefinitioncreateinput) _Required_

  From 1 to 20. A field with the key `name` is what your team sees a metaobject by.

</div>

## MetaobjectDefinitionDeleteInput

<div class="api-fields">

- **`id`** `ID!` _Required_

  Starts with `mod_`.

</div>

## MetaobjectDefinitionUpdateInput

<div class="api-fields">

- **`id`** `ID!` _Required_

  Starts with `mod_`.
- **`name`** `String`
- **`description`** `String`
- **`many`** `Boolean`

  False is refused while a customer has several.
- **`fieldsCreate`** [`[MetaobjectFieldDefinitionCreateInput!]`](/api/inputs/#metaobjectfielddefinitioncreateinput)

  Fields to add.
- **`fieldsUpdate`** [`[MetaobjectFieldDefinitionUpdateInput!]`](/api/inputs/#metaobjectfielddefinitionupdateinput)

  Fields to change, by their key.
- **`fieldsDelete`** `[String!]`

  The keys of fields to delete, with their values. One in use cannot be deleted.

</div>

## MetaobjectDeleteInput

<div class="api-fields">

- **`definitionKey`** `String!` _Required_

  The definition's key, such as `company`.
- **`externalId`** `String!` _Required_

  The metaobject's id in your system.

</div>

## MetaobjectFieldDefinitionCreateInput

<div class="api-fields">

- **`key`** `String!` _Required_

  1 to 40 lower-case letters, digits and underscores, starting with a letter. It never changes.
- **`name`** `String!` _Required_

  What your team reads, up to 60 characters.
- **`description`** `String`

  Up to 200 characters.
- **`type`** [`MetafieldType!`](/api/enums/#metafieldtype) _Required_

  It never changes.
- **`options`** `[String!]`

  The values a dropdown takes, from 1 to 50.
- **`connectsTo`** `String`

  For the type METAOBJECT, the key of the definition to connect to, this one's own included. It never changes.
- **`many`** `Boolean`

  For the type METAOBJECT, whether it connects to several. False when left out.
- **`pinned`** `Boolean`

  True when left out.

</div>

## MetaobjectFieldDefinitionUpdateInput

<div class="api-fields">

- **`key`** `String!` _Required_

  Which field to change.
- **`name`** `String`
- **`description`** `String`
- **`options`** `[String!]`

  Every value the dropdown takes from now on. One in use cannot be left out.
- **`many`** `Boolean`

  For a field of the type METAOBJECT. False is refused while a metaobject connects to several.
- **`pinned`** `Boolean`

</div>

## MetaobjectFieldInput

A value to set on a metaobject.

<div class="api-fields">

- **`key`** `String!` _Required_

  The key of one of the definition's fields.
- **`value`** `String`

  For a connection, the metaobject's `externalId`; you can send the metaobject itself later. Null clears it.
- **`values`** `[String!]`

  For a connection, in place of `value`: the `externalId` of each metaobject it is to, up to 100. They replace the ones you sent before, and an empty list clears them. More than one needs a field with `many`.

</div>

## MetaobjectInput

A metaobject to add or update.

<div class="api-fields">

- **`externalId`** `String!` _Required_

  The metaobject's id in your system, up to 200 characters. Sending it again updates the same one.
- **`fields`** [`[MetaobjectFieldInput!]`](/api/inputs/#metaobjectfieldinput)

  Fields you don't name keep their value.

</div>

## MetaobjectsUpsertInput

<div class="api-fields">

- **`definitionKey`** `String!` _Required_

  The definition's key, such as `company`.
- **`metaobjects`** [`[MetaobjectInput!]!`](/api/inputs/#metaobjectinput) _Required_

  From 1 to 250.

</div>
