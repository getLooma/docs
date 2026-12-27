---
title: Add the chat widget to your website
description: Admins enable the chat widget for the sites it may appear on, then paste its snippet into those sites so visitors can start a conversation.
sidebar:
  order: 1
---

The chat widget puts a **Chat** button on your website. An admin enables it in Looma for the
sites it may appear on, then pastes a one-line snippet into those sites. Each chat a visitor
starts arrives in your inbox as a conversation.

## Before you start

- You need the admin role. Other members see the setup steps with the notice "Only an
  organization admin can set up a connector."
- You need to be able to edit your website's HTML, or ask whoever does.
- Your organization has one chat widget. You can show it on up to 20 sites.

## Choose where it may appear

The widget only appears on the sites you list as **Allowed origins**. This stops anyone else from
putting your chat on their site.

1. Click **Integrations** in the sidebar.
2. Under **Where your customers reach you**, click **Chat widget**. If your organization already
   has a connection, click **Add connector** first.
3. In **Allowed origins**, enter each site the widget may appear on, one per line, such as
   `https://shop.example.com`.
4. Click **Enable chat widget**.

The page, **Set up the chat widget**, moves on to the snippet once the widget is enabled.

### What an origin is

An origin is the start of a site's address: `https://`, then the host name, and a port only if
the site uses one. Leave out everything after the host name.

| You enter                          | Accepted?                                     |
| ---------------------------------- | --------------------------------------------- |
| `https://shop.example.com`         | Yes                                           |
| `https://shop.example.com:8443`    | Yes                                           |
| `https://shop.example.com/contact` | No: remove the path                           |
| `http://shop.example.com`          | No: the site must use `https`                 |
| `https://*.example.com`            | No: wildcards aren't accepted, list each host |

Each host is a separate origin. If your site opens on both `https://example.com` and
`https://www.example.com`, list both. Looma removes duplicates and saves host names in lower case.

If an origin isn't accepted, the message under **Allowed origins** names it and says why, for
example "must use https".

## Add the snippet to your website

1. Under **Install snippet**, click **Copy snippet**. If your browser doesn't allow copying, the
   button says **Select and copy**: select the snippet and copy it by hand.
2. Paste the snippet into the HTML of every page that should show the chat, before the closing
   `</body>` tag.

The snippet looks like this, with your widget's own key in `data-key`:

```html
<script src="https://chat.getlooma.io/v1/widget.js" data-key="lpk_…" async></script>
```

Always copy it from Looma: the key in it is your organization's.

The key isn't a secret: anyone can see it in your page's source. The allowed origins are what keep
the widget to your sites.

In an app, load the same script in the web view that shows the chat. The web view's page must be
on one of the allowed origins.

:::note
If your site sets a Content-Security-Policy, add `https://chat.getlooma.io` to its `script-src`
and `frame-src` directives. Otherwise the browser blocks the widget.
:::

## Check that it works

1. Open one of your pages and click **Chat** in the bottom-right corner.
2. Click **Start chatting**, and send a test message. The name and email are optional unless an
   admin [changed what the chat asks first](../manage-the-chat-widget/#choose-what-the-chat-asks-first).

Looma can't see your pages, so the setup page waits for this first message: it says "Waiting for
the first conversation…" until it arrives, then "The first conversation arrived." Click **Open
the first conversation** to see it in Looma.

## What happens next

The widget now appears under **Connections** on the **Integrations** page, as **Chat widget**.
Click it to copy the snippet again or to change the widget's settings.

- [Manage the chat widget](../manage-the-chat-widget/): change the allowed origins, rotate the
  key or disable the widget.
- [Chat widget conversations](../chat-widget-conversations/): what your visitors see and how
  your replies reach them.
