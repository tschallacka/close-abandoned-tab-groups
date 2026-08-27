# Verification: 01-step-startup-cleanup

## Automated tests

§ 2.1
Mock stable and unstable group lists, tab-query rejection, and fake timers; assert attempt 1 starts immediately, each retry timer is scheduled only after settlement and is exactly 250 ms, each first/second group-list comparison, immediate success stop, no baseline/cleanup after third failure, and one complete tabs.remove call only for a stable candidate. Race the removal guard against expansion and protection changes and assert that neither changed candidate is removed; guard rejection removes zero tabs.
