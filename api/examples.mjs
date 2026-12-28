// One example per query and mutation of the Looma API (openspec change looma-api, design.md D3).
// `answer` in the reference is not typed by hand: the example runs against the schema with this
// invented data, so it holds exactly the fields asked for and a wrong field or type fails the check.
const ids = {
  conversation: '0197a1c2-5d1e-7b3a-9c40-2f6b8e1d7a05',
  message: '0197a1c2-6f20-7c11-8d52-41a9c3e7b210',
  issue: '0197a0f4-1b7c-7e90-a3d6-58c2f0b94e17',
  member: '01979c30-8e44-7a25-b1f8-90d3a7c65e42',
  integration: '01979c31-2a90-7d06-94be-c7e15f8a3b60',
  tag: '01979c35-7bb1-7f48-8a19-6e02d4c9f583',
  customer: 'cus_8KqT2mVx4RbNzL7wYcJ5hE',
  plan: 'mfd_01979c3a4d187c52a0e69b37f15c8d24',
  team: 'mod_01979c3b6e2f7a91b8d40c5ea7236f18',
  job: '0197a1e4-7d02-7a6c-9e35-b1f40c8d2a97',
};
const cursor = 'eyJ1IjoiMjAyNy0wMS0xNVQxMjowNDowMFoifQ';
const pageInfo = { hasNextPage: true, endCursor: cursor };
const lastPage = { hasNextPage: false, endCursor: null };

const member = {
  id: ids.member,
  name: 'Sam Lee',
  email: 'sam@example.com',
  role: 'admin',
  isOwner: false,
};
const tag = { id: ids.tag, name: 'Damaged', color: 'red' };
const customer = {
  id: ids.customer,
  identities: [{ channel: 'EMAIL', externalId: 'customer-123' }],
  metafields: [
    { key: 'plan', value: 'gold', metaobject: null },
    {
      key: 'team',
      value: 't-9',
      metaobject: {
        externalId: 't-9',
        definitionKey: 'team',
        fields: [
          { key: 'name', value: 'Red squad' },
          { key: 'tier', value: 'Gold' },
        ],
      },
    },
  ],
};
const planDefinition = {
  id: ids.plan,
  key: 'plan',
  name: 'Plan',
  type: 'DROPDOWN',
  options: ['free', 'gold'],
};
const teamDefinition = {
  id: ids.team,
  key: 'team',
  name: 'Team',
  fields: [
    { key: 'name', name: 'Name', type: 'TEXT' },
    { key: 'tier', name: 'Tier', type: 'TEXT' },
  ],
};
const issue = {
  id: ids.issue,
  title: 'Mugs arrive broken',
  severity: 'HIGH',
  status: 'OPEN',
  occurrenceCount: 14,
  lastSeenAt: '2027-01-15T12:04:00Z',
};
const conversation = {
  id: ids.conversation,
  subject: 'Order arrived damaged',
  status: 'OPEN',
  customer,
  tags: [tag],
  updatedAt: '2027-01-15T12:04:00Z',
  messages: {
    nodes: [
      {
        kind: 'REPLY',
        body: 'The mug inside the box is broken.',
        sender: { type: 'CUSTOMER', name: 'Jane Doe' },
        createdAt: '2027-01-15T12:04:00Z',
      },
    ],
    pageInfo: lastPage,
  },
  analysis: {
    summary: 'A mug arrived broken and the customer wants a new one.',
    urgencyScore: 0.6,
  },
};

const second = {
  id: '0197a1d0-3c44-7e08-b5f2-8d19e6a07b31',
  subject: 'Can I change my address?',
  customer: { ...customer, id: 'cus_2PfW9sDx6HtMkQ3vBnGa7R' },
};

const job = {
  id: ids.job,
  status: 'DONE',
  received: 3,
  kept: 2,
  leftOut: 1,
  problems: [
    {
      index: 2,
      externalId: 'ticket-4498',
      reason: 'UNKNOWN_CUSTOMER',
      message:
        "Looma doesn't know its customer. Send it again with the customer's email inside the conversation.",
    },
  ],
};
const pending = { id: ids.job, status: 'PENDING' };

/** The data every example reads. A mutation answers its own `result`. */
export const data = {
  conversation,
  conversations: { nodes: [conversation, second], pageInfo },
  issue,
  issues: { nodes: [issue], pageInfo: lastPage },
  customer,
  job,
  tags: { nodes: [tag], pageInfo: lastPage },
  members: { nodes: [member], pageInfo: lastPage },
  metafieldDefinitions: [planDefinition],
  metaobjectDefinitions: [teamDefinition],
  metaobjects: { nodes: [customer.metafields[1].metaobject], pageInfo: lastPage },
};

/**
 * @type {Record<string, { description: string, notes?: string, query: string,
 *   variables?: object, idempotencyKey?: string, result?: object }>}
 */
export const examples = {
  conversations: {
    description:
      "List your organization's conversations page by page, filtered by status, channel, integration, assignee, issue or time.",
    notes:
      'To copy conversations into another system, keep the last `endCursor` and ask for the page after it. A conversation that changes moves to the end of the list, so you read it again.',
    query: `query OpenConversations($after: String) {
  conversations(
    first: 2
    after: $after
    filter: { status: OPEN }
  ) {
    nodes {
      id
      subject
      customer {
        id
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}`,
    variables: { after: null },
  },
  conversation: {
    description:
      'Read one conversation with its messages, customer, tags, issues and AI analysis in a single request.',
    query: `query Conversation($id: ID!) {
  conversation(id: $id) {
    subject
    status
    messages(first: 20) {
      nodes {
        kind
        body
        sender {
          type
          name
        }
        createdAt
      }
      pageInfo {
        hasNextPage
      }
    }
    analysis {
      summary
      urgencyScore
    }
  }
}`,
    variables: { id: ids.conversation },
  },
  customer: {
    description:
      'Read one customer: how each integration knows them, and their metafields, with the metaobjects they link to.',
    query: `query Customer($id: ID!) {
  customer(id: $id) {
    id
    identities {
      channel
      externalId
    }
    metafields {
      key
      value
      metaobject {
        fields {
          key
          value
        }
      }
    }
  }
}`,
    variables: { id: ids.customer },
  },
  job: {
    description:
      'Check what became of the customers or conversations you sent: how many were kept, and which were left out.',
    notes: 'Ask again every few seconds until `status` is `DONE` or `FAILED`.',
    query: `query Job($id: ID!) {
  job(id: $id) {
    status
    received
    kept
    leftOut
    problems {
      externalId
      reason
      message
    }
  }
}`,
    variables: { id: ids.job },
  },
  issue: {
    description:
      'Read one issue: its title, kind, severity, status, owner and how many times Looma has seen it.',
    query: `query Issue($id: ID!) {
  issue(id: $id) {
    title
    severity
    status
    occurrenceCount
  }
}`,
    variables: { id: ids.issue },
  },
  issues: {
    description:
      "List your organization's issues page by page, filtered by status or by when they last changed.",
    query: `query OpenIssues {
  issues(first: 10, filter: { status: OPEN }) {
    nodes {
      id
      title
      severity
      occurrenceCount
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}`,
  },
  members: {
    description:
      'List the members of your organization with their ids, which you need to assign work or to write as someone.',
    query: `query Members {
  members(first: 50) {
    nodes {
      id
      name
      email
      role
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}`,
  },
  tags: {
    description:
      "List your organization's tags with their ids, which you need to tag a conversation.",
    query: `query Tags {
  tags(first: 50) {
    nodes {
      id
      name
      color
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}`,
  },
  messageCreate: {
    description:
      'Send a reply to the customer of a conversation, or add a note that only your team can see.',
    notes:
      'A reply goes out on the channel of the conversation, as if the member had written it in Looma. Send the same `Idempotency-Key` again if you get no answer: the customer never gets the reply twice.',
    query: `mutation Reply($input: MessageCreateInput!) {
  messageCreate(input: $input) {
    message {
      id
      deliveryStatus
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: {
      input: {
        conversationId: ids.conversation,
        kind: 'REPLY',
        body: 'Sorry about that. A new mug is on its way.',
        authorId: ids.member,
      },
    },
    idempotencyKey: 'order-1001-replacement',
    result: { message: { id: ids.message, deliveryStatus: 'QUEUED' }, userErrors: [] },
  },
  conversationUpdate: {
    description:
      'Change the status, priority, assignee or fields of a conversation. What you leave out keeps its value.',
    query: `mutation Resolve($input: ConversationUpdateInput!) {
  conversationUpdate(input: $input) {
    conversation {
      id
      status
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: { input: { id: ids.conversation, status: 'RESOLVED' } },
    result: { conversation: { id: ids.conversation, status: 'RESOLVED' }, userErrors: [] },
  },
  conversationTagsSet: {
    description:
      'Replace the tags of a conversation with the ones you send. An empty list removes every tag.',
    query: `mutation SetTags($input: ConversationTagsSetInput!) {
  conversationTagsSet(input: $input) {
    tagIds
    userErrors {
      field
      message
    }
  }
}`,
    variables: { input: { conversationId: ids.conversation, tagIds: [ids.tag] } },
    result: { tagIds: [ids.tag], userErrors: [] },
  },
  issueUpdate: {
    description:
      'Change the status of an issue or the member who owns it. What you leave out keeps its value.',
    query: `mutation Acknowledge($input: IssueUpdateInput!) {
  issueUpdate(input: $input) {
    issue {
      id
      status
      assigneeId
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: { input: { id: ids.issue, status: 'ACKNOWLEDGED', assigneeId: ids.member } },
    result: {
      issue: { id: ids.issue, status: 'ACKNOWLEDGED', assigneeId: ids.member },
      userErrors: [],
    },
  },
  metafieldDefinitions: {
    description:
      "List your organization's metafield definitions with their ids, keys, types and allowed values.",
    query: `query MetafieldDefinitions {
  metafieldDefinitions {
    id
    key
    name
    type
    options
  }
}`,
  },
  metaobjectDefinitions: {
    description: "List your organization's metaobject definitions with their ids, keys and fields.",
    query: `query MetaobjectDefinitions {
  metaobjectDefinitions {
    id
    key
    name
    fields {
      key
      name
      type
    }
  }
}`,
  },
  metaobjects: {
    description:
      'List the metaobjects of one definition page by page, or find one by the id from your own system.',
    query: `query Teams {
  metaobjects(definitionKey: "team", first: 50) {
    nodes {
      externalId
      fields {
        key
        value
      }
    }
    pageInfo {
      hasNextPage
      endCursor
    }
  }
}`,
  },
  metafieldsSet: {
    description:
      'Set up to 25 metafields on customers Looma knows, all or none of them. The ones you leave out keep their value.',
    notes:
      "To link a customer to a metaobject, set the metafield with the definition's key to the metaobject's `externalId`.",
    query: `mutation SetPlan($input: MetafieldsSetInput!) {
  metafieldsSet(input: $input) {
    metafields {
      ownerId
      key
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: { input: { metafields: [{ ownerId: ids.customer, key: 'plan', value: 'gold' }] } },
    result: { metafields: [{ ownerId: ids.customer, key: 'plan' }], userErrors: [] },
  },
  metafieldDefinitionCreate: {
    description:
      'Define a metafield, so that it has a type and your team can use it in SLA targets, rules, filters and macros.',
    query: `mutation DefinePlan($input: MetafieldDefinitionCreateInput!) {
  metafieldDefinitionCreate(input: $input) {
    metafieldDefinition {
      id
      key
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: {
      input: { key: 'plan', name: 'Plan', type: 'DROPDOWN', options: ['free', 'gold'] },
    },
    result: { metafieldDefinition: planDefinition, userErrors: [] },
  },
  metafieldDefinitionUpdate: {
    description:
      "Change a metafield definition's name, description or allowed values. What you leave out stays as it is.",
    query: `mutation AddPlan($input: MetafieldDefinitionUpdateInput!) {
  metafieldDefinitionUpdate(input: $input) {
    metafieldDefinition {
      id
      options
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: { input: { id: ids.plan, options: ['free', 'gold', 'platinum'] } },
    result: {
      metafieldDefinition: { ...planDefinition, options: ['free', 'gold', 'platinum'] },
      userErrors: [],
    },
  },
  metafieldDefinitionDelete: {
    description:
      "Delete a metafield definition that nothing uses, and keep your customers' values as text or delete them too.",
    query: `mutation DeletePlan($input: MetafieldDefinitionDeleteInput!) {
  metafieldDefinitionDelete(input: $input) {
    deletedId
    userErrors {
      field
      message
    }
  }
}`,
    variables: { input: { id: ids.plan, deleteValues: false } },
    result: { deletedId: ids.plan, userErrors: [] },
  },
  metaobjectDefinitionCreate: {
    description:
      'Define a metaobject, something several customers share, and the fields your team can use.',
    query: `mutation DefineTeam($input: MetaobjectDefinitionCreateInput!) {
  metaobjectDefinitionCreate(input: $input) {
    metaobjectDefinition {
      id
      key
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: {
      input: {
        key: 'team',
        name: 'Team',
        fields: [
          { key: 'name', name: 'Name', type: 'TEXT' },
          { key: 'tier', name: 'Tier', type: 'TEXT' },
        ],
      },
    },
    result: { metaobjectDefinition: teamDefinition, userErrors: [] },
  },
  metaobjectDefinitionUpdate: {
    description:
      'Rename a metaobject definition, or add, change and delete its fields. What you leave out stays as it is.',
    query: `mutation AddRegion($input: MetaobjectDefinitionUpdateInput!) {
  metaobjectDefinitionUpdate(input: $input) {
    metaobjectDefinition {
      id
      name
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: {
      input: { id: ids.team, fieldsCreate: [{ key: 'region', name: 'Region', type: 'TEXT' }] },
    },
    result: { metaobjectDefinition: teamDefinition, userErrors: [] },
  },
  metaobjectDefinitionDelete: {
    description:
      'Delete a metaobject definition that nothing uses, with all its metaobjects and their links to customers.',
    query: `mutation DeleteTeam($input: MetaobjectDefinitionDeleteInput!) {
  metaobjectDefinitionDelete(input: $input) {
    deletedId
    userErrors {
      field
      message
    }
  }
}`,
    variables: { input: { id: ids.team } },
    result: { deletedId: ids.team, userErrors: [] },
  },
  metaobjectsUpsert: {
    description:
      'Add up to 250 metaobjects from your own system, or update the ones you already sent, all or none of them.',
    notes:
      'A new value counts for every customer linked to the metaobject, so their open conversations may get another SLA policy.',
    query: `mutation SendTeams($input: MetaobjectsUpsertInput!) {
  metaobjectsUpsert(input: $input) {
    metaobjects {
      externalId
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: {
      input: {
        definitionKey: 'team',
        metaobjects: [
          {
            externalId: 't-9',
            fields: [
              { key: 'name', value: 'Red squad' },
              { key: 'tier', value: 'Gold' },
            ],
          },
        ],
      },
    },
    result: { metaobjects: [{ externalId: 't-9', definitionKey: 'team' }], userErrors: [] },
  },
  metaobjectDelete: {
    description:
      'Delete one metaobject and its links to customers. The customers and their conversations stay.',
    query: `mutation DeleteTeamRecord($input: MetaobjectDeleteInput!) {
  metaobjectDelete(input: $input) {
    deletedExternalId
    userErrors {
      field
      message
    }
  }
}`,
    variables: { input: { definitionKey: 'team', externalId: 't-9' } },
    result: { deletedExternalId: 't-9', userErrors: [] },
  },
  customersUpsert: {
    description:
      'Add up to 250 customers from your own system, or update the ones you already sent. Looma answers with a job.',
    query: `mutation SendCustomers($input: CustomersUpsertInput!) {
  customersUpsert(input: $input) {
    job {
      id
      status
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: {
      input: {
        customers: [{ externalId: 'customer-123', email: 'jane@example.com', name: 'Jane Doe' }],
      },
    },
    result: { job: pending, userErrors: [] },
  },
  conversationsUpsert: {
    description:
      'Add up to 250 conversations from your own system, or add new messages to the ones you already sent.',
    query: `mutation SendConversations($input: ConversationsUpsertInput!) {
  conversationsUpsert(input: $input) {
    job {
      id
      status
    }
    userErrors {
      field
      message
    }
  }
}`,
    variables: {
      input: {
        conversations: [
          {
            externalId: 'ticket-4521',
            subject: 'Order arrived damaged',
            customer: { email: 'jane@example.com', name: 'Jane Doe' },
            messages: [
              {
                externalId: 'msg-1',
                sender: 'CUSTOMER',
                body: 'The mug inside the box is broken.',
              },
            ],
          },
        ],
      },
    },
    result: { job: pending, userErrors: [] },
  },
};
