---
doc_type: PRD-TAD-ADR-MVP-GTM
title: Singabldr simulation route neutralization
version: 1.0.0
status: planned
---

# Singabldr simulation route neutralization

## PRD

Remove vendor-specific names from local simulation routing while preserving the established request URL and configured proxy behavior.

## TAD

The dev proxy recognizes simulation resources by the `/api/<resource>/simulations/` path shape and forwards the original pathname and query. The local shim accepts same-origin simulation requests with a bounded ID and the `start`, `stop`, or `stream` action. Local simulation state remains owner-controlled.

## ADR

Match the resource collection segment instead of naming one provider in routing predicates. Keep existing request paths, path forwarding, same-origin checks, and proxy origin configuration. Add no routes, dependencies, tests, or runtime services.

## MVP

- Existing simulation requests continue through the generic resource matcher.
- The proxy forwards the original request path and query unchanged.
- Local simulation start, stop, and stream handling remains available.
- Syntax, diff, and targeted reference scans provide the authorized structural checks.

## GTM

This is local owner maintenance. No demand, pricing, deployment, or production claim is made.

Shared-skill disposition: no-change: this route matcher and cache comment update do not change portable Skills or their consumers.
