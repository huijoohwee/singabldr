---
doc_type: PRD-TAD-ADR-MVP-GTM
title: Singabldr owner-reuse release enrollment
version: 1.0.1
status: implemented
---

# Singabldr owner-reuse release enrollment

## PRD

Enable protected source integration for the registered Singabldr owner while keeping product runtime and deployment under Singabldr control.

## TAD

Singabldr owns product source, simulation behavior, and delivery. The pinned `agentic-os` development dependency supplies lane and release tooling. The required `owner-reuse` workflow compares candidates with the audited Singabldr baseline `d7b6f6859c71ef8a05d175c3e0cda6d383a18630`; the package pin in `package.json` and the action in `.github/workflows/owner-reuse.yml` name the same exact AOS commit. Those two files are the record of the current pin, and they change together.

## ADR

Retain the existing application dependency graph. Require the owner-reuse check for pull requests, merge groups, and main updates. Use the repository profile's quarantine policy for recoverable worktree cleanup.

## MVP

- `agentic-os` is development-only; no application runtime dependency is added.
- The required check is bound to the pinned action and audited owner baseline.
- Source integration does not deploy the product.

## GTM

Maintainers can review and integrate changes through a protected pull request at no added service or plan cost. Customer demand and deployment evidence are not claimed.

Shared-skill disposition: no-change: this enrollment changes development release metadata only; no portable Skills source or consumer changes.
