# Multi App with Tanstack Router

This is a sample repository, which demonstrates how to use Tanstack Router with
multiple apps. Each app works indepdedently from each other, and IDEs will not
try to import from other apps.

The `core` package is responsible for orchestrating routing the individual apps.
Each app (under the `apps` folder) has a separate router with file-based
routing. From Vite's perspective, all apps are treated as a single application.

## Adding applications

To add a new application, create a new folder under `apps` with the same
structure as the existing apps. You then need to update its `tsconfig.json` to
reference its own path mapping. You'll also need to update the `tsconfig.json`
of the root as well as the `core` package.

Next you need to create a new entry in `vite.config.ts` to generate the route
tree for the new app. Finally under `core/src/routes/_apps` you need to create
a new route which loads the `Main` component from the app.

Since automated code splitting is enabled, the app's main component will only
be loaded when a user navigates to it.

## Dependency management

Dependencies used by more than one package should be installed in the root of
the repository to avoid version conflicts. If an individual package relies on
a dependency, you can add it to the `package.json` of that package.
