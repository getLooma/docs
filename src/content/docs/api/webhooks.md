---
title: Webhooks
description: Looma sends a signed request to your address when a conversation, message, issue or survey changes. Check the signature and answer quickly.
sidebar:
  order: 8
---

A webhook tells your code when something happens in Looma, so you don't have to keep asking. Looma sends
a signed `POST` request to an address you choose. It holds ids and statuses, and you read the rest with the
[API](/api/).

## Add a webhook

1. Click **Integrations**, then open your custom integration.
2. Under **Webhooks**, click **Add webhook**.
3. Type your address. It starts with `https://` and is open to the internet.
4. Choose the events to receive, and save.
5. Copy the `LOOMA_WEBHOOK_SECRET` line into your server's environment variables. Looma shows it only once.
6. Add the code that [checks the signature](#check-the-signature), then click **Send test**.

## Send a test

Click **Send test** on the webhook and choose an event. You see the sample before Looma sends it, and how your
address answered after. The data is made up, and `"test": true` tells your code that it can ignore the event.
Looma sends a test once and doesn't try again.

## Events

| Event                     | When                                               |
| ------------------------- | -------------------------------------------------- |
| `conversation.created`    | A conversation starts.                             |
| `conversation.updated`    | Its details change. `changes` names what changed.  |
| `conversation.resolved`   | A conversation is resolved.                        |
| `message.received`        | A customer writes.                                 |
| `message.sent`            | Your team or AI replies.                           |
| `analysis.recorded`       | AI analyzed a conversation.                        |
| `analysis.safety_concern` | AI found that someone's safety may be at risk.     |
| `issue.created`           | Looma finds a new issue.                           |
| `issue.escalating`        | An issue grows unusually fast.                     |
| `issue.regressed`         | A resolved issue comes back.                       |
| `csat.answered`           | A customer answers a satisfaction survey.          |
| `sla.at_risk`             | A conversation is close to missing an SLA target.  |
| `sla.breached`            | A conversation missed an SLA target.               |
| `customer.redacted`       | A customer's data was erased. Erase your copy too. |

## What you receive

```json
{
  "id": "0197a1c3-0b52-7d6e-a1f4-3c9e7d20b8a6",
  "type": "conversation.resolved",
  "api_version": "2027-01",
  "created_at": "2027-01-15T12:30:00Z",
  "organization_id": "01979c2f-41d3-7b08-8e65-d2a90f6c7e14",
  "data": {
    "conversation": {
      "id": "0197a1c2-5d1e-7b3a-9c40-2f6b8e1d7a05",
      "channel": "email",
      "integration_id": "01979c31-2a90-7d06-94be-c7e15f8a3b60",
      "status": "resolved",
      "priority": 5,
      "assignee_id": "01979c30-8e44-7a25-b1f8-90d3a7c65e42",
      "customer_id": "cus_8KqT2mVx4RbNzL7wYcJ5hE",
      "created_at": "2027-01-15T12:04:00Z",
      "resolved_at": "2027-01-15T12:30:00Z"
    }
  }
}
```

## Check the signature

Anyone can send a request to your address, so check that it comes from Looma. Looma signs webhooks the
[Standard Webhooks](https://www.standardwebhooks.com/) way, which has libraries for most languages:

```js
import { Webhook } from 'standardwebhooks';

const webhook = new Webhook(process.env.LOOMA_WEBHOOK_SECRET);

app.post('/looma', express.raw({ type: 'application/json' }), (request, response) => {
  let event;
  try {
    event = webhook.verify(request.body, request.headers);
  } catch {
    return response.sendStatus(400);
  }
  response.sendStatus(204);
  handle(event);
});
```

Check the body exactly as it arrived, before anything parses it. The library also refuses a request more
than 5 minutes old, so your server's clock has to be right.

Without a library, compute an HMAC-SHA256 of `webhook-id`, `webhook-timestamp` and the body, joined with
dots. The key is the part of the secret after `whsec_`, decoded from base64. Compare the result, in base64,
with each value after `v1,` in `webhook-signature`.

## Answer quickly

Answer with a `2xx` status as soon as you have stored the event, and do the work after. Two things to
plan for:

- **An event can arrive twice.** `webhook-id` is the same each time, so skip an id you have already handled.
- **Events can arrive out of order.** Read the current state with the API instead of relying on the order.

## When your address fails

Looma tries again after 1 minute, 5 minutes, 30 minutes, 2 hours, 6 hours, 12 hours and 24 hours. Click
**Show deliveries** on the webhook to see what arrived, and **Retry** to send a failed one again.

| Looma says                          | What to do                                                                                     |
| ----------------------------------- | ---------------------------------------------------------------------------------------------- |
| Answered with an error, such as 500 | Read your server's logs for the time shown. The error comes from your code.                    |
| Refused the request (401 or 403)    | Let Looma's requests in without a sign-in, and [check the signature](#check-the-signature).    |
| Nothing at your address (404)       | Compare the address with your route, then edit the webhook.                                    |
| Took too long to answer             | Answer within 10 seconds and [do the work after](#answer-quickly).                             |
| Could not reach your address        | Check that your server runs, and that its firewall lets in the addresses shown under Webhooks. |
| No valid certificate                | Renew the certificate, and check that it covers the host name.                                 |
| Sent Looma to another address       | Use the final address. Looma doesn't follow redirects.                                         |

If your address fails for 72 hours, or answers `410`, Looma turns the webhook off and emails your admins. Fix
the address, then turn it on again on the integration's page.

## Replace the signing secret

Open the webhook's **⋯** menu and click **Rotate secret**. For 24 hours, each request carries a signature from the old
secret and one from the new one, so nothing is refused while you switch.
