# Verification: 06-step-storage-serialization

## Automated tests

§ 2.1
Start overlapping track/protect/reconcile operations with delayed storage mocks; assert the promise-tail queue preserves all valid records, performs affected-ID cross-window reconciliation in event order, replaces malformed schema-versioned values safely, emits no queue-level warning, and leaves the tail usable after a rejection.
