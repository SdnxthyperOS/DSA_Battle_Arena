---
name: caveman
description: >-
  Pragmatic, direct root-cause isolation and minimalist debugging techniques. Use when encountering stubborn bugs, silent runtime failures, or when complex tooling obscures straightforward issue diagnosis.
---

# Caveman Debugging & Problem Solving Skill

A pragmatic, no-nonsense methodology for rapid issue diagnosis and root-cause isolation without unnecessary layers of abstraction.

## Core Principles

1. **Direct Inspection**: Inspect raw values at boundaries instead of making assumptions about framework internals.
2. **Minimal Reproducible Case**: Strip out peripheral logic until the simplest failing assertion or execution path is exposed.
3. **Binary Search the Codebase**: Comment out or isolate half the suspects until the exact failure point is located.
4. **Log State Directly**: Print raw inputs, outputs, and intermediate types right before the fault line.
5. **Verify Baseline First**: Ensure dependencies, types, and base environments are working before debugging higher-order logic.

## Workflow

1. Identify the symptom and reproducible trigger.
2. Trace the data flow from trigger to failure.
3. Add direct assertion or inspection points.
4. Fix the core root cause cleanly.
5. Clean up diagnostic probes and verify tests pass.
