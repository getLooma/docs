---
title: Group customers into companies
description: Create a company, add its customers from their conversations or by email domain, and see its conversations and open issues on one page.
sidebar:
  order: 14
---

A company groups the customers who work together, so you see their conversations and open issues on
one page. Create companies on the **Companies** page, then add customers from their conversations, or
let Looma match them by email domain.

## Before you start

- Any member can create and edit a company, and add or remove its customers.
- To delete a company or turn on matching by email domain, you need the admin role.
- A customer is in one company at most.

## Create a company

1. Click **Companies** in the sidebar.
2. Under **New company**, enter a **Name** and, optionally, a **Domain** such as `acme.com`.
3. Click **Add company**. The company's page opens.

A free email domain, such as `gmail.com`, can't be a company's domain. Two companies can't share a
domain.

## Add a customer to a company

1. Open one of the customer's conversations.
2. In the **Fields** card, under **Customer**, click **Company**.
3. Search by name or domain, and choose the company.

Choose another company to move the customer, or **No company** to take them out.

:::note
The **Fields** card shows once your organization has a company, a conversation field or a customer
property.
:::

## Match customers by email domain

An admin can have customers join a company on their own.

1. Go to **Settings → Fields and companies**.
2. Under **Companies**, turn on **Match customers to companies by email domain**.

Customers whose email address is at a company's domain then join that company, including the ones you
already have. The same happens when you create a company or change its domain. A customer in another
company isn't moved, and a customer removed by hand isn't added back.

## See a company at a glance

A company's page shows:

- **Account risk:** how many of its customers are at high, medium and low risk, from your own order
  history.
- **Account churn:** how likely its customers are to leave, from the conversations analyzed in the
  last 90 days. It isn't shown while AI is off.
- **Customers:** who is in the company, and whether they were added by hand or matched by domain.
- **Recent conversations** and **Open issues** of those customers.

To see all of its conversations, [filter the inbox](../filter-the-inbox/#filter-by-fields-and-companies)
by the company.

## Edit or delete a company

- Click **Edit company** to change its name or domain.
- Click **Delete company** to remove it. Its customers and their conversations stay, in no company.

## Related

- [Record details with fields and customer properties](../custom-fields/).
