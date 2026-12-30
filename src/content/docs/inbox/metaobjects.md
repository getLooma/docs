---
title: Describe what customers share with metaobjects
description: A metaobject is something several customers share, such as a team or a contract. You choose its fields, and your own systems send the values.
sidebar:
  order: 15
---

A **metaobject** is something several customers share, such as a team, a store or a contract. You choose what
it is called and which fields it has. When one of its values changes, it changes for every customer linked to
it.

For example, define **Team** with the fields **Name** and **Tier**, and link each customer to their team. An
SLA policy can then give everyone in a Gold team faster replies. When a team moves to Gold, you
change one value, not one per customer.

For a detail that belongs to one customer, use a [metafield](../metafields/).

## Before you start

- You need the admin role to define, edit or delete a metaobject.
- The values come from your own systems. Your team sees them in Looma but can't change them there.
- Describe the thing your customers share, not a person. Keep details about one person in a metafield, so
  that they're erased with the customer.

## Define a metaobject

1. Go to **Settings → Metadata**. Under **Metaobjects**, click **Define a metaobject**.
2. Enter a **Name**, such as `Team`. Leave **Key** empty to use the one Looma makes from the name.
3. Looma starts with one field, **Name**. The field with the key `name` is the title your team sees.
4. Click **Add a field** for each other detail, such as `Tier`. Choose its **Type**, then click **Done**.
5. Click **Define metaobject**.

An organization can define up to 10 metaobjects, each with up to 20 fields. Keys and types can't change later.
A field has the same types as a [metafield](../metafields/#define-a-metafield).

## Send metaobjects and link customers

Each metaobject has an id you choose, usually the one from your own system. A customer is linked to one
metaobject of each kind at most.

- **With the API:** send them with [`metaobjectsUpsert`](../../api/mutations/metaobjects-upsert/). To link
  a customer, set the metafield with the definition's key to the metaobject's id. See
  [Send data](../../api/send-data/#send-what-customers-share).
- **From your website's chat:** add `metaobjects` to the token of
  [a signed-in customer](../../integrations/identify-signed-in-customers/#send-details-about-the-customer).

You can link a customer before you send the metaobject. Looma shows its id until the details arrive.

## See them in a conversation

A linked metaobject shows in the **Customer** tab of each of the customer's conversations, under **Customer
details**, with its title, its fields and where they came from. To hide a field there, edit the definition and turn off its **Show on
conversations**.

## Use the fields

Each field works like a metafield, named after its metaobject: **Team → Tier**. You can use it for
[SLA targets](../../quality/sla-targets/#choose-targets-by-customer-data),
[inbox filters](../filter-the-inbox/#filter-by-metadata), rules and [macros](../macro-variables/#metadata).

When a value an SLA policy reads changes, the open conversations of every linked customer move to the policy
that fits now.

## Edit or delete a definition

- Click **Edit** to rename it, or to add, change or remove fields. Removing a field deletes its values.
- Click **Delete** to remove the definition with all its metaobjects and their links. The customers and
  their conversations stay. This can't be undone.
- A definition or a field in use can't be deleted. Looma names what uses it, so you can change that first.

## Related

- [Keep details about customers with metafields](../metafields/)
- [Send data with the API](../../api/send-data/)
