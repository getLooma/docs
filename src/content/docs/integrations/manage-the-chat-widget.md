---
title: Manage the chat widget
description: Admins change the chat widget's allowed origins, rotate its key, disable it or re-enable it with its saved origins from Integrations.
---

Admins manage the chat widget from its page: click **Integrations** in the sidebar, then **Chat
widget** under **Connections**. The **Install and settings** card holds the snippet, the allowed
origins, **Rotate key** and **Disable chat widget**. While the widget is disabled, it holds the
allowed origins and **Re-enable chat widget** instead.

## Before you start

- You need the admin role. Other members can open the page, but Looma refuses their changes with
  "Only an organization admin can change the chat widget." While the widget is disabled, they see
  only a notice, without the form to re-enable it.

## Change the allowed origins

Add a site the widget may appear on, or remove one it should no longer appear on.

1. Edit the list in **Allowed origins**, one origin per line, such as `https://shop.example.com`.
2. Click **Save allowed origins**. Looma confirms with "Allowed origins saved."

The same rules apply as when you enabled the widget: 1 to 20 origins, each `https://` and a host
name, with no path or wildcard. See
[what an origin is](../add-the-chat-widget/#what-an-origin-is).

The snippet doesn't change, so you don't need to update your pages. A new site still needs the
snippet pasted into it. On a site you removed, the widget stops appearing even if the snippet is
still there.

## Copy the snippet again

Under **Install snippet**, click **Copy snippet**. It's the same snippet until you rotate the key.

## Rotate the key

Rotating replaces the widget's key with a new one, and the snippet with it.

1. Click **Rotate key**.
2. Read the warning in **Rotate the chat widget key**, then click **Confirm rotate**.

:::caution
The current key stops working at once: the widget disappears from your sites until each one has
the new snippet. Copy the new snippet and replace the old one on every page right after you
rotate.
:::

Conversations already in your inbox stay there. It can take up to a minute before the old key
stops working everywhere.

## Disable the chat widget

Click **Disable chat widget**. The widget then answers no visitor: they can't start a chat or send
a message. Conversations already in your inbox stay there, and the snippet can stay on your pages.

A disabled widget stays under **Connections** with a **Disabled** badge. It keeps its key and its
allowed origins. Its settings page shows the snippet again once you re-enable it.

## Re-enable the chat widget

1. Click **Integrations** in the sidebar.
2. Under **Connections**, click **Chat widget**.
3. Check the **Allowed origins**. Looma fills in the ones you had, and you can change them.
4. Click **Re-enable chat widget**. If Looma refuses an origin, it says why under the field.

The settings show the snippet, **Rotate key** and **Disable chat widget** again. The widget keeps
its key, so the snippet already on your pages works again.

Members who aren't admins see only this notice: "The chat widget is disabled: it answers no visitor
until you re-enable it. It keeps its key, so the snippet already on your sites works again."

## Related

- [Add the chat widget to your website](../add-the-chat-widget/)
- [Chat widget conversations](../chat-widget-conversations/)
