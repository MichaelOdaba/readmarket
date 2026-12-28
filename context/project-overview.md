# ReadMarket — Project Overview

Last reviewed: 2026-12-28

## Purpose

ReadMarket is a marketplace for ebooks and other digital learning resources, aimed primarily at Nigerian university students. It helps buyers discover and purchase study materials and gives sellers a way to publish and manage digital products.

## Main user groups

- **Buyers:** discover products, view product details, and access resources they have purchased.
- **Sellers:** maintain a profile and publish/manage digital products.
- **Administrators:** manage collections and privileged platform operations.

These describe product intent. Before claiming a particular workflow is complete, verify it in the active client routes and `server2` API; the README's feature list may include planned or partially implemented functionality.

## Product principles

- Make educational resources easy to discover and evaluate.
- Keep purchase and account actions clear and trustworthy.
- Support small-screen use and accessible interaction.
- Give users explicit loading, success, empty, and error feedback.
- Protect accounts and paid digital resources.

## Current application shape

- The browser client is in `client/` and uses React, TypeScript, Vite, Redux Toolkit, Firebase Authentication, and Tailwind CSS.
- The active API is `server2/`, implemented with Express and TypeScript.
- MongoDB/Mongoose stores application data; Firebase Authentication owns identity and credentials.
- Cloudinary is used by client upload utilities for media hosting.
- `server/` is a legacy backend; do not extend it unless the user specifically requests legacy work.

See `architecture.md` for boundaries and data flow, and `Ui-registry.md` for the current interface inventory.

## Scope and truthfulness

Treat source code and package manifests as the current implementation record. Treat README marketing copy, TODOs, mock UI, and ideas as intent until verified end-to-end. Do not represent checkout, payment processing, purchase fulfillment, reviews, wishlists, or analytics as implemented merely because they appear in a feature list.

When a feature spans client and server, verify both sides and the authorization/data ownership rules before describing it as complete.