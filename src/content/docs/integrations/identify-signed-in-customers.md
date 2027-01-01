---
title: Recognize signed-in customers in the chat
description: Admins create a sign-in key so customers who are signed in to your website skip the chat form and appear in Looma with their history.
sidebar:
  order: 5
---

When a customer is signed in to your website, the chat widget can know who they are. They skip the
name and email form, and their chats appear in Looma under one customer, with their past
conversations. It works with any website that has its own sign-in.

Your server signs a short-lived token that says who the customer is, and your page hands it to the
widget. Looma checks the signature, so a visitor can't pretend to be somebody else.

## Before you start

- You need the admin role to create a sign-in key.
- [Add the chat widget to your website](../add-the-chat-widget/) first.
- You need a developer who can change your website's server code.

## Create a sign-in key

1. Click **Integrations** in the sidebar, then **Chat widget** under **Connections**.
2. Under **Signed-in customers**, click **Create a sign-in key**.
3. Click the copy icon next to the key and store the key on your server. Looma shows it only once.

:::caution
Anyone who has the key can pretend to be any of your customers. Never put it in a page, an app or a
code repository. If it leaks, revoke it.
:::

## Sign who the customer is

On your server, create a JSON Web Token (JWT) signed with HS256 and your sign-in key. Under **Add it
to your site**, Looma shows code for Node.js, PHP, Python and Ruby. This is the Node.js one:

```js
const jwt = require('jsonwebtoken');

function loomaToken(user) {
  return jwt.sign(
    {
      sub: String(user.id),
      email: user.email,
      email_verified: user.emailVerified === true,
      name: user.name,
    },
    signInKey, // read it from your server's secrets
    { algorithm: 'HS256', expiresIn: '1h' }
  );
}
```

| Claim            | What to put in it                                                                                       |
| ---------------- | ------------------------------------------------------------------------------------------------------- |
| `sub`            | Required. Your own id for the customer, up to 200 characters. Never reuse one.                          |
| `exp`            | Required. When the token expires, at most one hour from now.                                            |
| `email`          | Optional. The customer's email address.                                                                 |
| `email_verified` | `true` only if your site has confirmed that the address belongs to the customer.                        |
| `name`           | Optional. The customer's name, up to 100 characters.                                                    |
| `metafields`     | Optional. [Details about the customer](#send-details-about-the-customer), by key, at most 50.           |
| `metaobjects`    | Optional. [What the customer shares with others](#send-details-about-the-customer), by key, at most 10. |

### Why the email must be verified

Looma uses a verified email to find the customer's past conversations from other channels, such as
email. If your site lets people sign up without confirming their address, send `email_verified` as
`false`. The customer still skips the form, and your team sees the address, but the chat isn't linked
to anyone else's history.

## Send details about the customer

The token can also carry what your site knows about the customer. Your team sees it beside the conversation,
and can use it for [SLA targets](../../quality/sla-targets/#choose-targets-by-customer-data), filters and
rules. Add either claim next to `name`:

```js
{
  metafields: { plan: user.plan },
  metaobjects: {
    team: { id: String(user.team.id), fields: { name: user.team.name, tier: user.team.tier } },
  },
}
```

- **`metafields`** are details of this customer, as text or a number. See
  [metafields](../../inbox/metafields/).
- **`metaobjects`** link the customer to something several customers share. Define it in **Settings →
  Metadata** first, then use its key. `id` is your own id for it, and `fields` is optional. See
  [metaobjects](../../inbox/metaobjects/). Where a customer may have several, send a list of them, such as
  `contract: [{ id: 'c-1' }, { id: 'c-2' }]`.

Send `null` to clear a metafield or remove a link. What you leave out keeps its value. Looma updates them each
time the customer sends a message. A key or value Looma can't use is left out, and the message still
arrives.

:::note
Looma no longer reads the `company` claim. To keep sending companies, define a metaobject for them and send
it under `metaobjects`.
:::

## Hand the token to the widget

In the pages a signed-in customer sees, use this instead of the plain snippet, with your widget's own
key in `data-key` and the token your server signed:

```html
<script
  src="https://chat.getlooma.io/v1/widget.js"
  data-key="lpk_…"
  async
  onload="LoomaChat.identify('your-token')"
></script>
```

- Write a new token into the page each time it loads.
- Never let a page cache or a content delivery network (CDN) store a page that holds a token. Another
  visitor who gets the stored page could write as this customer and ask about their orders.
- If your pages stay open for more than an hour, call `LoomaChat.identify` again with a new token.
- When the customer signs out, call `LoomaChat.reset()`. It clears the chat from the browser.

If your Content-Security-Policy blocks inline code, call `LoomaChat.identify` from your own script
once the widget's script has loaded.

Visitors who aren't signed in keep the plain snippet and the form.

A customer may write before they sign in. Once they sign in and send a message, the chats they had in that
browser are filed under them too, unless they had typed a different email.

## Check that it works

1. Sign in to your website as a test customer and open the chat. The form doesn't appear.
2. Send a message. In Looma, the conversation shows the customer's name.
3. In the widget's settings, the key says when it was last used.

If the form still appears, look under **Signed-in customers**: Looma says why it refused the last
token. The browser's console shows the same reason in short.

| Reason in the console | What to fix                                                              |
| --------------------- | ------------------------------------------------------------------------ |
| `bad_algorithm`       | Sign the token with HS256.                                               |
| `no_key`              | Create a sign-in key for the widget.                                     |
| `bad_signature`       | Sign with a key that is still listed in the settings, as the whole text. |
| `expired`             | Sign a new token on each page load, and check your server's clock.       |
| `too_long`            | Set the expiry to one hour or less, in seconds.                          |
| `missing_sub`         | Put your own id for the customer in `sub`.                               |
| `invalid_claims`      | Check the lengths and forms in the table above.                          |

## Change the key

A widget can have two keys at a time, so your customers notice nothing:

1. Click **Create a second key** and put it on your server.
2. Once the new key says when it was last used, click **Revoke** next to the old one.

A revoked key stops working at once, and this can't be undone.

## Order status without a code

If the AI [tells customers their order status](../../ai/ai-answers-in-chat/), a signed-in customer
with a verified email doesn't need to confirm their address with a code.

## Related

- [Add the chat widget to your website](../add-the-chat-widget/)
- [Manage the chat widget](../manage-the-chat-widget/)
- [Chat widget conversations](../chat-widget-conversations/)
