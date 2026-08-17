---
name: sandbox
description: >-
  Isolated environment execution, mock testing harness, dry-run safety verification, and reproducible scratch executions. Use when verifying complex multi-step workflows in an isolated test harness prior to committing.
---

# Sandbox Execution & Isolation Skill

Guidelines and procedures for running isolated tests, mock servers, and safe verification loops.

## Workflows

1. **Dry-Run Validation**:
   - Verify all test assertions in unit test harnesses (`vitest`, `jest`) before merging features.
   - Run type-checking without emitting files (`tsc --noEmit`).
2. **Mock State Generation**:
   - Seed reproducible, deterministic mock datasets for multi-user scenarios.
   - Test edge cases: tie-breaks, boundary dates (Sunday 23:59:59 to Monday 00:00:00), zero solves, and duplicate submissions.
3. **Browser Testing**:
   - Validate UI flows across desktop (1440px) and mobile (375px) viewports.
   - Verify modal closures, tab switches, and responsive interactions.
