# @amesio/redux

RTK Query integration for the Amesio `public` API.

## Installation

```bash
pnpm add @amesio/redux
```

## Peer Dependencies

- `@reduxjs/toolkit` >= 2.0.0
- `react` >= 18.0.0
- `react-redux` >= 9.0.0

## Usage

### Store Setup

```typescript
import { configureStore } from '@reduxjs/toolkit';
import { reducer, reducerPath, middleware } from '@amesio/redux/v1';

export const store = configureStore({
  reducer: {
    [reducerPath]: reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(middleware),
});
```

### Configuration

```typescript
import { configure } from '@amesio/redux/v1';

configure({
  endpoint: 'https://api.example.com',
  prepareHeaders: async () => ({
    authorization: `Bearer ${await getToken()}`,
  }),
});
```

### Using Hooks

```typescript
import { useUsersReadMeQuery } from '@amesio/redux/v1';

const MyComponent = () => {
  const { data, error, isLoading } = useUsersReadMeQuery({});

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error</div>;

  return <div>{data?.name}</div>;
};
```

## Methods

3 methods across 2 resources.

| Hook | Resource | Type | Method | Summary |
|------|----------|------|--------|---------|
| [`useClientV1EventsCreateEventMutation`](https://amesio.com/documentation/integration/redux#clientV1EventsCreateEvent) | events | Mutation | `POST` | Create a new calendar event |
| [`useClientV1EventsCreateEventInviteMutation`](https://amesio.com/documentation/integration/redux#clientV1EventsCreateEventInvite) | events | Mutation | `POST` | Invite a user to an event |
| [`useClientV1UsersWhoamiQuery`](https://amesio.com/documentation/integration/redux#clientV1UsersWhoami) | users | Query | `GET` | Get the authenticated user identity |

## License

Apache-2.0
