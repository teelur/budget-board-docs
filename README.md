# Budget Board Docs

This website is built using [Docusaurus](https://docusaurus.io/), a modern static website generator.

## Installation

```bash
yarn
```

## Local Development

```bash
yarn start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

## Build

```bash
yarn build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

## Versions

`docs/` is the documentation for the latest major version. Older major versions are in `versioned_docs/`, and visitors switch between them with the version dropdown. A fix that applies to both needs to be made in both places.

When a new major version is on the way, save the current docs first with `yarn docusaurus docs:version <N>.x`.

## Deployment

Merging to `main` builds the site and deploys it to GitHub Pages with GitHub Actions. See [deploy.yml](.github/workflows/deploy.yml).
