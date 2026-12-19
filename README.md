# @amesio/redux

[![npm](https://img.shields.io/npm/v/@amesio/redux)](https://www.npmjs.com/package/@amesio/redux)

RTK Query endpoints and React hooks for the Amesio `public` API,
on top of the Amesio TypeScript SDK.

📖 **[Documentation](https://amesio.com/business/docs/sdks/redux)**

## Install

- **npm**: [@amesio/redux](https://www.npmjs.com/package/@amesio/redux)

  ```bash
  npm install @amesio/redux
  ```

- **JSR**: [@amesio/redux](https://jsr.io/@amesio/redux)

  ```bash
  npx jsr add @amesio/redux
  deno add jsr:@amesio/redux
  ```

## Peer Dependencies

- `@reduxjs/toolkit`: `^2.11.2`, from npm or JSR.
- `react`: `^19.2.6`, from npm or JSR.
- `react-redux`: `^9.2.0`, from npm or JSR.

Your application brings its own, and the endpoints and hooks use that copy.
Each range stays within the major the package is tested with.

## Supported runtimes

- Node.js `>=22.0.0` (the package's `engines`), from npm or JSR.
- Deno 2.x, tested on Deno 2.9.8, from JSR.
- Bun `>=1.3.0`, tested on Bun 1.3.4, from npm.
- Cloudflare Workers, tested on workerd 1.20261216.1, from npm, bundled by Wrangler with no `nodejs_compat` flag.
- Browsers, inside your React application, through its bundler.

In a browser it runs inside your React application, through its bundler.

## Usage

### Store Setup

```typescript
import { configureStore } from '@reduxjs/toolkit';
import { middleware, reducer, reducerPath } from '@amesio/redux';

export const store = configureStore({
  reducer: {
    [reducerPath]: reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(middleware),
});
```

`@amesio/redux` gives the latest API version, the same as `@amesio/redux/v1`
today. Import `@amesio/redux/v1` to stay on that version when a later one ships.

### Authentication

Authenticate with an OAuth access token, sent as `Authorization: Bearer
<token>`. The simplest form sends one token with every request, for a quick
start, a script or a test:

```typescript
import { configure } from '@amesio/redux';

configure({
  accessToken: '<access-token>',
});
```

In an app, access tokens expire. Pass `prepareHeaders` instead, which asks for
the current token before each request, and `onUnauthorized`, which refreshes
the session once when the API refuses a token and retries the call:

```typescript
import { configure } from '@amesio/redux';

configure({
  prepareHeaders: async () => ({
    Authorization: `Bearer ${await getAccessToken()}`,
  }),
  // Called once on a 401 or 403: refresh the session and return true to retry.
  onUnauthorized: async () => refreshSession(),
});
```

This package runs in browsers and apps, where anyone can read what it holds,
so it takes no API key: `configure` refuses one. A workspace API key belongs on
a server, with `@amesio/typescript`.

Requests go to `https://api.amesio.com`; pass `endpoint` to send them
elsewhere.

### Using Hooks

```tsx
import {
  useClientV1UsersWhoamiQuery,
  useClientV1WorkspacesReadWorkspaceBookingsQuery,
} from '@amesio/redux';

export const Bookings = ({ workspaceId }: { workspaceId: string }) => {
  const me = useClientV1UsersWhoamiQuery({});
  const { data, error, isLoading } = useClientV1WorkspacesReadWorkspaceBookingsQuery({
    params: {
      workspaceId,
    },
    query: {
      limit: 25,
    },
  });

  if (isLoading) {
    return <p>Loading…</p>;
  }

  if (error) {
    // { statusCode, body, headers }: the API's status as a string, or
    // 'FETCH_ERROR' when no answer came back.
    return <p>Error {'statusCode' in error ? error.statusCode : ''}</p>;
  }

  return (
    <ul>
      {data?.items.map((booking) => <li key={booking.id}>{booking.id}</li>)}
    </ul>
  );
};
```

List operations answer `{ items, nextCursor }`: pass `nextCursor` back as
`query.cursor` for the next page.

### Without React

Every operation is also an RTK Query endpoint of its resource's handle
(`workspacesApi`, `usersApi`, …), which a store dispatches directly. These
examples list a workspace's bookings.

#### Node.js

```typescript node
import { configureStore } from '@reduxjs/toolkit';

import { configure, middleware, reducer, reducerPath, workspacesApi } from '@amesio/redux';

configure({
  accessToken: process.env.AMESIO_ACCESS_TOKEN,
});

const store = configureStore({
  reducer: {
    [reducerPath]: reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(middleware),
});

const result = await store.dispatch(workspacesApi.endpoints.clientV1WorkspacesReadWorkspaceBookings.initiate({
  params: {
    workspaceId: '<workspace-id>',
  },
  query: {
    limit: 25,
  },
}));

if (result.data) {
  for (const booking of result.data.items) {
    console.log(booking.id, booking.startAt);
  }
} else {
  // { statusCode, body, headers }
  console.error(result.error);
}
```

Save it as `main.ts` and run `node main.ts` (Node.js 22.18 or later runs
TypeScript directly), or compile it with your build.

#### Deno

```typescript deno
import { configureStore } from '@reduxjs/toolkit';

import { configure, middleware, reducer, reducerPath, workspacesApi } from '@amesio/redux';

configure({
  accessToken: Deno.env.get('AMESIO_ACCESS_TOKEN'),
});

const store = configureStore({
  reducer: {
    [reducerPath]: reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(middleware),
});

const result = await store.dispatch(workspacesApi.endpoints.clientV1WorkspacesReadWorkspaceBookings.initiate({
  params: {
    workspaceId: '<workspace-id>',
  },
  query: {
    limit: 25,
  },
}));

if (result.data) {
  for (const booking of result.data.items) {
    console.log(booking.id, booking.startAt);
  }
} else {
  // { statusCode, body, headers }
  console.error(result.error);
}
```

```bash
deno add jsr:@amesio/redux npm:@reduxjs/toolkit npm:react npm:react-redux
deno run --allow-net=api.amesio.com --allow-env main.ts
```

`--allow-env` is not narrowed to `AMESIO_ACCESS_TOKEN`: axios, which the SDK
sends requests with, reads the whole environment when it loads.

#### Bun

The Node.js example runs unchanged: Bun reads `process.env` too, and runs
TypeScript directly.

```bash
bun add @amesio/redux @reduxjs/toolkit react react-redux
bun main.ts
```

#### Cloudflare Workers

The token is a secret of the worker, which reaches the handler in `env`. A
worker serves many requests from one isolate, so each request makes its own
store.

```typescript workerd
import { configureStore } from '@reduxjs/toolkit';

import { configure, middleware, reducer, reducerPath, workspacesApi } from '@amesio/redux';

type Env = {
  AMESIO_ACCESS_TOKEN: string;
};

export default {
  async fetch(_request: Request, env: Env): Promise<Response> {
    configure({
      accessToken: env.AMESIO_ACCESS_TOKEN,
    });

    const store = configureStore({
      reducer: {
        [reducerPath]: reducer,
      },
      middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(middleware),
    });

    const result = await store.dispatch(workspacesApi.endpoints.clientV1WorkspacesReadWorkspaceBookings.initiate({
      params: {
        workspaceId: '<workspace-id>',
      },
      query: {
        limit: 25,
      },
    }));

    if (!result.data) {
      return Response.json(result.error, {
        status: 502,
      });
    }

    return Response.json(result.data.items.map((booking) => ({
      id: booking.id,
      startAt: booking.startAt,
    })));
  },
};
```

```bash
npm install @amesio/redux @reduxjs/toolkit react react-redux
npx wrangler secret put AMESIO_ACCESS_TOKEN
npx wrangler deploy
```

Wrangler bundles the packages from npm with no `nodejs_compat` flag: they use
no Node.js built-in.

## Methods

42 methods across 7 resources.

| Hook | Resource | Type | Method | Summary |
|------|----------|------|--------|---------|
| [`useClientV1AppsCancelAddedEventMutation`](https://amesio.com/business/docs/api/operation/client.v1.apps.cancelAddedEvent) | apps | Mutation | `DELETE` | Cancel an event the app added |
| [`useClientV1AppsUpdateAddedEventMutation`](https://amesio.com/business/docs/api/operation/client.v1.apps.updateAddedEvent) | apps | Mutation | `PATCH` | Change an event the app added |
| [`useClientV1EventsCreateEventMutation`](https://amesio.com/business/docs/api/operation/client.v1.events.createEvent) | events | Mutation | `POST` | Create a new calendar event |
| [`useClientV1EventsCreateEventInviteMutation`](https://amesio.com/business/docs/api/operation/client.v1.events.createEventInvite) | events | Mutation | `POST` | Invite a user to an event |
| [`useClientV1FinanceReadInvoiceSummaryQuery`](https://amesio.com/business/docs/api/operation/client.v1.finance.getWorkspaceInvoiceSummary) | finance | Query | `GET` | Get one workspace invoice without the payer |
| [`useClientV1FinanceReadInvoiceSummariesQuery`](https://amesio.com/business/docs/api/operation/client.v1.finance.listWorkspaceInvoiceSummaries) | finance | Query | `GET` | List a workspace's invoices without the payer (paginated) |
| [`useClientV1FinanceReadWorkspacePaymentsQuery`](https://amesio.com/business/docs/api/operation/client.v1.finance.listWorkspacePayments) | finance | Query | `GET` | List a workspace's payments (paginated) |
| [`useClientV1StaffReadTimeOffQuery`](https://amesio.com/business/docs/api/operation/client.v1.staff.listStaffTimeOff) | staff | Query | `GET` | List the time off the calling app wrote |
| [`useClientV1StaffRemoveTimeOffMutation`](https://amesio.com/business/docs/api/operation/client.v1.staff.removeStaffTimeOff) | staff | Mutation | `DELETE` | Withdraw time off the app wrote |
| [`useClientV1StaffUpsertTimeOffMutation`](https://amesio.com/business/docs/api/operation/client.v1.staff.upsertStaffTimeOff) | staff | Mutation | `PUT` | Write a staff member's time off under the app's own reference |
| [`useClientV1UsersWhoamiQuery`](https://amesio.com/business/docs/api/operation/client.v1.users.whoAmI) | users | Query | `GET` | Get the authenticated user identity |
| [`useClientV1WebhooksCreateOneMutation`](https://amesio.com/business/docs/api/operation/client.v1.webhooks.createWebhookSubscription) | webhooks | Mutation | `POST` | Create a webhook subscription |
| [`useClientV1WebhooksDeleteOneMutation`](https://amesio.com/business/docs/api/operation/client.v1.webhooks.deleteWebhookSubscription) | webhooks | Mutation | `DELETE` | Delete a webhook subscription |
| [`useClientV1WebhooksReadOneQuery`](https://amesio.com/business/docs/api/operation/client.v1.webhooks.getWebhookSubscription) | webhooks | Query | `GET` | Get a webhook subscription by ID |
| [`useClientV1WebhooksReadDeliveriesQuery`](https://amesio.com/business/docs/api/operation/client.v1.webhooks.listWebhookDeliveries) | webhooks | Query | `GET` | List the delivery history of a webhook subscription (paginated) |
| [`useClientV1WebhooksReadManyQuery`](https://amesio.com/business/docs/api/operation/client.v1.webhooks.listWebhookSubscriptions) | webhooks | Query | `GET` | List all webhook subscriptions |
| [`useClientV1WebhooksReplayDeliveryMutation`](https://amesio.com/business/docs/api/operation/client.v1.webhooks.replayWebhookDelivery) | webhooks | Mutation | `POST` | Send a past delivery to the subscription again |
| [`useClientV1WebhooksRotateSecretMutation`](https://amesio.com/business/docs/api/operation/client.v1.webhooks.rotateWebhookSecret) | webhooks | Mutation | `POST` | Rotate the signing secret of a webhook subscription |
| [`useClientV1WebhooksTestOneMutation`](https://amesio.com/business/docs/api/operation/client.v1.webhooks.testWebhookSubscription) | webhooks | Mutation | `POST` | Send a test delivery to a webhook subscription |
| [`useClientV1WebhooksUpdateOneMutation`](https://amesio.com/business/docs/api/operation/client.v1.webhooks.updateWebhookSubscription) | webhooks | Mutation | `PATCH` | Partial update of a webhook subscription |
| [`useClientV1WorkspacesApproveBookingMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.approveBooking) | workspaces | Mutation | `POST` | Approve a workspace booking |
| [`useClientV1WorkspacesArchiveClientMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.archiveClient) | workspaces | Mutation | `DELETE` | Archive a client |
| [`useClientV1WorkspacesCancelBookingMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.cancelWorkspaceBooking) | workspaces | Mutation | `POST` | Cancel a booking of the workspace |
| [`useClientV1WorkspacesCheckInBookingMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.checkInBooking) | workspaces | Mutation | `POST` | Check a booking in at the front desk |
| [`useClientV1WorkspacesCreateBookingMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.createWorkspaceBooking) | workspaces | Mutation | `POST` | Book a service for a client |
| [`useClientV1WorkspacesCreateClientMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.createWorkspaceClient) | workspaces | Mutation | `POST` | Create a workspace client |
| [`useClientV1WorkspacesReadOneQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.getWorkspace) | workspaces | Query | `GET` | Read a single workspace |
| [`useClientV1WorkspacesListServiceTypesQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.listServiceTypes) | workspaces | Query | `GET` | List workspace service types |
| [`useClientV1WorkspacesReadWorkspaceBookingsQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceBookings) | workspaces | Query | `GET` | List bookings for a workspace (paginated) |
| [`useClientV1WorkspacesReadClientBookingsQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceClientBookings) | workspaces | Query | `GET` | List a client's bookings |
| [`useClientV1WorkspacesListClientsQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceClients) | workspaces | Query | `GET` | List workspace clients |
| [`useClientV1WorkspacesListSlotsQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceSlots) | workspaces | Query | `GET` | List the times a service can be booked |
| [`useClientV1WorkspacesReadWorkspaceStaffQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.listWorkspaceStaff) | workspaces | Query | `GET` | List the members of a workspace |
| [`useClientV1WorkspacesMarkNoShowMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.markNoShow) | workspaces | Mutation | `POST` | Mark a booking as no-show |
| [`useClientV1WorkspacesReadBookingTimelineQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.readBookingTimeline) | workspaces | Query | `GET` | Read the history of a booking |
| [`useClientV1WorkspacesReadServiceTypeQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.readServiceType) | workspaces | Query | `GET` | Read one service |
| [`useClientV1WorkspacesReadWorkspaceBookingQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.readWorkspaceBooking) | workspaces | Query | `GET` | Read one booking of a workspace by ID |
| [`useClientV1WorkspacesReadClientQuery`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.readWorkspaceClient) | workspaces | Query | `GET` | Read a workspace client by ID |
| [`useClientV1WorkspacesRejectBookingMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.rejectBooking) | workspaces | Mutation | `POST` | Reject a workspace booking |
| [`useClientV1WorkspacesRescheduleBookingMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.rescheduleBooking) | workspaces | Mutation | `POST` | Move a booking to a new range |
| [`useClientV1WorkspacesUpdateClientMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.updateClient) | workspaces | Mutation | `PATCH` | Change a client |
| [`useClientV1WorkspacesUpsertClientMutation`](https://amesio.com/business/docs/api/operation/client.v1.workspaces.upsertWorkspaceClient) | workspaces | Mutation | `POST` | Find a client by email, phone or external reference, and fill it or create it |

## Telemetry

Every request this package sends carries an `X-User-Agent` header naming the package, the SDK under it and their versions, for example `amesio-redux/1.0.0 amesio-typescript/1.0.0`, preceded by any `name/version` products you pass in `userAgentProducts`. Nothing else about the machine it runs on is collected: never host names, internal IP addresses, directory paths, environment variables, installed package lists, the language or runtime version, the operating system or the user. The SDK never sets or changes the standard `User-Agent` header, and neither does this package: it stays whatever your browser or runtime sends.

Amesio uses this header only for maintaining API compatibility, debugging, and planning SDK deprecations. It keeps only aggregate counts per software name and version, never stored with your account, API key or IP address. See the [Privacy Policy](https://amesio.com/legal/privacy).

To turn it off, pass `telemetryDisabled: true` to `configure()`, or set the environment variable `AMESIO_TELEMETRY_DISABLED=1`. The package then sends no `X-User-Agent`, not even its own product. A browser has no environment variables, so there only `telemetryDisabled` turns it off.

For example:

```typescript
import { configure } from '@amesio/redux';

configure({
  accessToken: '<access-token>',
  telemetryDisabled: true,
});
```

## License

Apache-2.0
