---
name: rtk
description: >-
  Redux Toolkit (RTK) and modern reactive state management patterns. Use when architecting centralized stores, slices, async thunks, RTK Query API endpoints, and predictable state synchronization.
---

# Redux Toolkit & State Architecture Skill

Best practices and standardized patterns for scalable, type-safe global and slice state management using Redux Toolkit (RTK) and reactive stores.

## Key Architectures

### 1. Slice Design
- Keep slices domain-focused (e.g., `leaderboardSlice`, `playerSlice`, `problemSlice`).
- Use immutable update semantics powered by Immer inside reducers.
- Export strongly typed action creators and memoized selectors (`createSelector`).

### 2. Async Workflows & RTK Query
- Use `createAsyncThunk` for custom asynchronous lifecycles.
- Use RTK Query `createApi` for auto-caching, deduplication, polling, and optimistic updates for server-backed data.

### 3. Normalization
- Use `createEntityAdapter` for managing normalized collections of entities by ID to maintain O(1) lookups and updates.

### 4. Middleware & Persistence
- Attach custom middleware for activity logging, analytics, and persistence synchronization.
