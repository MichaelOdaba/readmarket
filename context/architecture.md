# ReadMarket — Architecture

Last reviewed: 2026-12-28

## Repository boundaries

```text
client/       React + TypeScript browser application
server2/      Active Express + TypeScript API
server/       Legacy backend; reference only unless explicitly requested
context/      Agent-facing project guidance
```

The root README is a useful overview, but inspect the active route and service files before relying on an endpoint or feature description.

## Runtime and responsibilities

### Client

- `client/src/main.tsx` mounts the React Router application inside Redux and theme providers.
- `client/src/routes/index.tsx` defines browser routes; `client/src/App.tsx` is the shared `/app` shell.
- `client/src/services/SummaryAPI.ts` defines API request paths and methods.
- `client/src/utils/customAxios.ts` attaches the current Firebase ID token and handles API responses.
- `client/src/store/` contains Redux state. The cart is currently client-side state; do not assume it is persisted or synchronized with the server unless the implementation changes.
- Firebase client initialization is in `client/src/config/firebase.ts`.

### API

- `server2/src/index.ts` initializes Express, Firebase Admin, MongoDB, CORS, health check, and route mounts.
- Routes are mounted under `/api/user`, `/api/product`, `/api/collection`, and `/api/notification`.
- Route modules connect HTTP methods/paths and middleware to controllers.
- Controllers implement request handling; Mongoose models in `server2/src/models/` define persisted entities.
- `server2/src/config/` owns MongoDB and Firebase Admin initialization.

Configure `VITE_API_BASE_URL` to point at the API. The client fallback currently uses port `8009`, while the API defaults to port `3000`; local setups must explicitly align these values.

## Authentication and authorization flow

1. Firebase Authentication signs users in on the client; passwords are not handled by the application API.
2. The client obtains a Firebase ID token and sends it as `Authorization: Bearer <token>`.
3. Protected API routes use `verifyFirebaseToken` to verify the token and attach the decoded identity to the request.
4. User profile data is stored in MongoDB and associated with the Firebase UID.
5. Email verification and admin authorization are enforced by route middleware where configured. Check each route; do not assume all routes inherit protection.

The browser's route guards improve navigation UX; server middleware is the security boundary. Never trust a client-only role or route guard to authorize an API operation.

## Data flow

```text
React page/component
  -> SummaryAPI endpoint descriptor
  -> customAxios (base URL + Firebase bearer token)
  -> Express route and middleware
  -> controller
  -> Mongoose model / external service
  -> JSON response
```

Keep API paths, HTTP methods, controller contracts, and client call sites consistent when changing an endpoint. Check the actual route registration; a client endpoint descriptor alone does not prove an API endpoint exists.

## Routing

- `/` renders the landing page.
- `/app` hosts the main application shell and public marketplace/account pages.
- Dashboard pages are under `/app/dashboard`; route protection is applied at specific route elements, so inspect `routes/index.tsx` and the relevant guard when changing access.
- `ProtectedRoute` checks for an application user profile; `AdminRoute` additionally checks the profile role.

## External services and configuration

- Firebase Authentication: client identity; Firebase Admin: server-side token verification.
- MongoDB: application records through Mongoose.
- Cloudinary: client media upload integration.
- Runtime configuration is provided through environment variables. Never commit `.env` values, private keys, or credentials. `VITE_*` values are shipped to the browser and must not contain secrets.

## Known implementation cautions

- The client and server each have their own package manifest and scripts; run commands from the correct package directory.
- The client fallback API port and server default port differ (see above).
- README endpoint examples may not exactly match current route names. `server2/src/routes/` is authoritative for registered server routes.
- Do not add a new service, persistence layer, or state-management dependency when an existing module already owns that responsibility.