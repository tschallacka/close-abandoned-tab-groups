# Verification: 07-step-error-handling

## Automated tests

§ 2.1
Install a process-level unhandledRejection assertion, synchronously throw and reject every named event boundary and nested Chrome API promise in turn, including a rejected storageQueue task, await the safeListener promise, and assert zero unhandled events, no queue-level warning, exactly one named `console.warn` at the owning boundary, and successful later invocation of the same listener.
