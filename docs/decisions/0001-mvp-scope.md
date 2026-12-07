# ADR 0001: Narrow MVP scope

## Status

Accepted on 2026-12-06.

## Decision

The first release will use:

- the official `google/cellgemma-e4b` checkpoint;
- Tahoe-100M data and the matching `tahoe` expression decoder;
- one fixed A549 (`CVCL_0023`) baseline cell context;
- DMSO_TF as the control condition;
- a curated panel of 12 single drugs;
- research-only claims.

The first release will not support arbitrary cell-data uploads, fine-tuning,
drug combinations, patient data, or clinical decisions.

## Why

Expression decoders are dataset-specific. Fixing the dataset, decoder, cell
line, and drug panel reduces scientific ambiguity and allows us to test the
entire engineering path before adding more flexibility.

## Next decision

Choose the exact model execution environment and reproduce the official
Panobinostat inference example.

