---
title: Invite people to your organization
description: Admins invite people by email from the Members page and choose their role; the invitation link works once and expires after 7 days.
sidebar:
  order: 1
---

Admins invite people from the **Members** page. Each person gets an email with a link, and joins
with the role you chose once they sign in with the address you invited. The invitation works
whether or not they already have a Looma account, and it expires after 7 days.

## Before you start

- To invite people, resend or revoke invitations, change roles or remove members, you need the
  admin role. See [Roles: owner, admin and agent](../roles/).
- Every member sees the **Members** page. It lists each member's name, email address and role in
  columns under a heading with the member count.

## Invite someone

1. Click **Members** in the sidebar.
2. Under **Invite people**, enter the person's **Email**.
3. Choose their **Role**: **Agent** (the default) or **Admin**.
4. Click **Invite**. The page confirms "Invitation sent to jane@example.com. It expires in 7 days."
   and lists the invitation under **Invitations**.

Enter one email address at a time. If the address belongs to someone who is already a member,
Looma says "This person is already a member." and sends nothing. Inviting an address that already
has an open invitation replaces it: the person gets a new link with the role you chose now.

The email names you, the organization, the role and the date the invitation expires.

## Follow an invitation

Each open invitation shows the address, the role, the date it expires and whether the email was
delivered: **Sending…**, **Sent** or **Not delivered**. An invitation that has run out shows
**Expired**.

- **Resend** sends a new link and gives the invitation 7 more days. The previous link stops
  working. Use it for an invitation that is **Not delivered** or **Expired**.
- **Revoke** cancels the invitation after you confirm. Its link stops working.

Your organization can send at most 20 invitation emails an hour and 100 a day, resends included.
You can't resend the same invitation within a minute of the last send. Past these limits, Looma
says "Too many invitations were sent recently. Try again later."

## Accept an invitation

The invited person opens the link in the email.

1. If they aren't signed in, Looma shows **You have been invited to Looma**. They click
   **Create an account** or **Sign in**, using the email address the invitation was sent to.
2. Looma shows **Join Acme Store** (your organization's name), with who invited them and the
   role.
3. They click **Accept** to open the organization's inbox, or **Decline**.

An invitation can be used once. Here is what the person sees when the link doesn't lead to
**Join**:

| Looma shows                               | Why                                                    | What to do                                                                                                 |
| ----------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| **An invitation to Acme Store**           | They are signed in with another address                | Click **Use another account** and sign in with the invited address, or ask to be invited at the other one. |
| **Your invitation to Acme Store expired** | The 7 days have passed                                 | Ask the person who invited them to send a new one.                                                         |
| **This invitation is no longer valid**    | It was already used, declined, revoked or resent since | Ask for a new invitation if they still need one.                                                           |

### Pending invitations in Looma

Someone who already uses Looma also sees their invitations in the app. Every page of their
organization shows "You have 1 pending invitation" (or the number they have). It opens **Your
invitations**, which lists each one with **Accept** and **Decline**. Accepting one invitation
leaves the others pending. **Create your own organization instead** leaves them pending too.

## Change a member's role or remove them

Admins manage members from the same page:

- To change a role, choose **Admin** or **Agent** in the member's row. The change applies at once.
- To remove a member, click **Remove** (the red-bordered button) in their row, then **Remove member** to confirm.

Removing a member also takes them out of every team in the organization.

The owner's row shows an **Owner** tag in the **Role** column, in line with the other members'
role controls, and has neither control. "The owner can't be removed or have
their role changed. Ownership must be transferred first." See
[Transfer ownership](../roles/#transfer-ownership).

## Related

- [Roles: owner, admin and agent](../roles/)
- [Create teams](../teams/)
