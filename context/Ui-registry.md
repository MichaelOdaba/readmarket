# ReadMarket — UI Registry

> **Living document:** Update this registry immediately after every UI component is built, before treating that component as complete. This applies to reusable components and page-level components. Keep entries current when a component is renamed, moved, or removed.

Last inventory: 2026-12-28

## Registry update checklist

For every new or substantially changed component, record:

- Component name and source path.
- Purpose and where it is used (page/parent).
- Important props or data contract.
- User-visible states/interactions.
- Responsive, theme, and accessibility considerations that matter.
- Relevant tests or validation, if present.

When completing a component task, update this file in the same change set. Do not wait for a batch of components. Remove or mark obsolete entries when source files are removed. Verify paths and actual use in the router/import graph rather than relying on this inventory alone.

## Application shell and shared infrastructure

| Name | Source | Role / usage |
| --- | --- | --- |
| `App` | `client/src/App.tsx` | Shared `/app` shell; header, footer, outlet, and auth-state handling. |
| `ThemeProvider` | `client/src/hooks/ThemeProvider.tsx` | Provides light/dark theme state and persists the preference in local storage. |
| Router | `client/src/routes/index.tsx` | Defines the landing route and `/app` pages. |
| `ProtectedRoute` | `client/src/routes/ProtectedRoute.tsx` | Client-side navigation guard based on the loaded user profile. |
| `AdminRoute` | `client/src/routes/AdminRoute.tsx` | Client-side admin navigation guard. Server authorization remains authoritative. |

## Reusable components

| Component | Source | Current role |
| --- | --- | --- |
| `Header` | `client/src/components/Header.tsx` | Main application navigation and account/action entry points. |
| `UserMenu` | `client/src/components/UserMenu.tsx` | Desktop user menu. |
| `UserMenuMobile` | `client/src/components/UserMenuMobile.tsx` | Mobile user menu/navigation variant. |
| `NotificationsDropdown` | `client/src/components/NotificationsDropdown.tsx` | Notifications interface. |
| `ProductsGrid` | `client/src/components/ProductsGrid.tsx` | Product listing/grid presentation. |
| `CollectionGrid` | `client/src/components/CollectionGrid.tsx` | Collection listing/grid presentation. |
| `CollectionFilter` | `client/src/components/CollectionFilter.tsx` | Collection filtering controls. |
| `Search` | `client/src/components/Search.tsx` | Search interface used by the app; verify call sites when changing it. |
| `SeasonalLogo` | `client/src/components/SeasonalLogo.tsx` | Shared ReadMarket logo; decorates it with a Christmas hat from December 1 through January 6. Used in the header, footer, and landing page. |
| `Footer` | `client/src/components/Footer.tsx` | Shared footer content. |
| `StarField` | `client/src/components/StarField.tsx` | Decorative star-field visual; keep decorative output out of the accessibility tree. |

## Routed pages

Routes below are from `client/src/routes/index.tsx`. Descriptions are a navigation-level inventory; inspect the page implementation for complete behavior and API contracts.

| Route | Page | Source |
| --- | --- | --- |
| `/` | Landing page | `client/src/pages/LandingPage.tsx` |
| `/app` | Home/marketplace | `client/src/pages/Home.tsx` |
| `/app/register` | Registration | `client/src/pages/Register.tsx` |
| `/app/login` | Login | `client/src/pages/Login.tsx` |
| `/app/search` | Search results | `client/src/pages/SearchPage.tsx` |
| `/app/collections` | Collections listing | `client/src/pages/CollectionsPage.tsx` |
| `/app/collection/:id` | Collection detail | `client/src/pages/CollectionPage.tsx` |
| `/app/product/:id` | Product detail | `client/src/pages/ProductDetail.tsx` |
| `/app/todo` | TODO page | `client/src/pages/Todo.tsx` |
| `/app/dashboard` | Dashboard shell | `client/src/pages/DashBoard.tsx` |
| `/app/dashboard/library` | Library | `client/src/pages/Library.tsx` |
| `/app/dashboard/upload` | Product upload | `client/src/pages/UploadPage.tsx` |
| `/app/dashboard/product/:id/edit` | Product editing | `client/src/pages/EditProduct.tsx` |
| `/app/dashboard/profile` | Profile | `client/src/pages/Profile.tsx` |
| `/app/dashboard/forgot-password` | Password reset | `client/src/pages/Forgotpassword.tsx` |
| `/app/dashboard/collection/add` | Add collection | `client/src/pages/AddCollectionPage.tsx` |
| `/app/dashboard/create-admin` | Admin creation | `client/src/pages/CreateAdminPage.tsx` |
| Router error element | Route error UI | `client/src/pages/ErrorPage.tsx` |

The current router applies route guard elements to specific children. Re-check the route tree whenever access behavior changes; do not assume that nesting alone makes every dashboard child protected.

## New component entry template

| Name | Source | Used by | Props/data | States and interactions | Responsive/theme/a11y notes | Validation |
| --- | --- | --- | --- | --- | --- | --- |
| `ComponentName` | `client/src/...` | Page/parent | Main contract | Loading, empty, error, actions | Relevant behavior | Check run or N/A |