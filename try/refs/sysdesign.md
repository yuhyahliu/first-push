# System design (software engineer)
Choosing how the parts fit before anyone builds.

## Learn from these three
- architecture: A one-decision record: context, options rated on the same points, what gets easier, harder, and to revisit.
  Its whole text stands below. By anthropics, Apache-2.0, https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/engineering/skills/architecture/SKILL.md
- ddia-systems: Break your own design on paper: crash between two steps, repeat a request, let an old change arrive late.
  Its whole text stands below. By wondelai, MIT, https://github.com/wondelai/skills/blob/HEAD/ddia-systems/SKILL.md
- system-design: Follow one request through the whole system, multiply by the busiest moment, and set it beside each limit.
  Its whole text stands below. By wondelai, MIT, https://github.com/wondelai/skills/blob/HEAD/system-design/SKILL.md

## How a very good one is made
1. Write down what it must do, how much, how fast, and which limits are fixed, before any boxes
2. Trace one request end to end and count its reads, writes and calls at the busiest hour
3. Rate at least two designs on the same points: complexity, cost, growth, what the team knows
4. Attack the chosen one: crash it midway, send things twice, lose a machine, take away access
5. Record the decision, its price, who owns each part, and what would make you reopen it

## Rules
- Load is given for the busiest moment, with the sum shown, not as a daily average
- Each rejected option has the one fact that ruled it out
- For each step it says what happens if it fails halfway or runs twice
- The record lists what becomes harder, not only what gets better

## Never
- Adding caches, queues and extra servers before any number shows that they are needed
- Writing a way back that nobody has rehearsed on a copy before the switch

## What comes out
Title, status, deciders. Context with limits and peak numbers, a simple drawing, options in one table, decision, what gets easier and harder, failure cases, owner per part, open questions.


=== WHOLE TEXT: architecture ===
From anthropics/knowledge-work-plugins. anthropics/knowledge-work-plugins, Apache-2.0. Unchanged copy, read on 2027-01-01 at https://github.com/anthropics/knowledge-work-plugins/blob/HEAD/engineering/skills/architecture/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: architecture
description: Create or evaluate an architecture decision record (ADR). Use when choosing between technologies (e.g., Kafka vs SQS), documenting a design decision with trade-offs and consequences, reviewing a system design proposal, or designing a new component from requirements and constraints.
argument-hint: "<decision or system to design>"
---

# /architecture

> If you see unfamiliar placeholders or need to check which tools are connected, see [CONNECTORS.md](../../CONNECTORS.md).

Create an Architecture Decision Record (ADR) or evaluate a system design.

## Usage

```
/architecture $ARGUMENTS
```

## Modes

**Create an ADR**: "Should we use Kafka or SQS for our event bus?"
**Evaluate a design**: "Review this microservices proposal"
**System design**: "Design the notification system for our app"

See the **system-design** skill for detailed frameworks on requirements gathering, scalability analysis, and trade-off evaluation.

## Output — ADR Format

```markdown
# ADR-[number]: [Title]

**Status:** Proposed | Accepted | Deprecated | Superseded
**Date:** [Date]
**Deciders:** [Who needs to sign off]

## Context
[What is the situation? What forces are at play?]

## Decision
[What is the change we're proposing?]

## Options Considered

### Option A: [Name]
| Dimension | Assessment |
|-----------|------------|
| Complexity | [Low/Med/High] |
| Cost | [Assessment] |
| Scalability | [Assessment] |
| Team familiarity | [Assessment] |

**Pros:** [List]
**Cons:** [List]

### Option B: [Name]
[Same format]

## Trade-off Analysis
[Key trade-offs between options with clear reasoning]

## Consequences
- [What becomes easier]
- [What becomes harder]
- [What we'll need to revisit]

## Action Items
1. [ ] [Implementation step]
2. [ ] [Follow-up]
```

## If Connectors Available

If **~~knowledge base** is connected:
- Search for prior ADRs and design docs
- Find relevant technical context

If **~~project tracker** is connected:
- Link to related epics and tickets
- Create implementation tasks

## Tips

1. **State constraints upfront** — "We need to ship in 2 weeks" or "Must handle 10K rps" shapes the answer.
2. **Name your options** — Even if you're leaning one way, I'll give a more balanced analysis with explicit alternatives.
3. **Include non-functional requirements** — Latency, cost, team expertise, and maintenance burden matter as much as features.

Licence notice for architecture:
Licensed under the Apache License, Version 2.0: refs/APACHE-2.0.txt or https://www.apache.org/licenses/LICENSE-2.0


=== WHOLE TEXT: ddia-systems ===
From wondelai/skills. wondelai/skills, MIT. Copyright (c) 2025 Wondel.ai sp. z o.o.. Unchanged copy, read on 2026-12-30 at https://github.com/wondelai/skills/blob/HEAD/ddia-systems/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: ddia-systems
description: 'Load before you choose a database, split a huge table, sync data between systems, fix stale reads and double bookings or review a data design, even if the user gives all the facts. Use for "which database should I use" or "SQL or NoSQL". Sizing the whole architecture: system-design.'
license: MIT
metadata:
  author: wondelai
  version: "1.6.0"
---

# Designing Data-Intensive Applications Framework

A principled approach to building reliable, scalable, and maintainable data systems. Apply these principles when choosing databases, designing schemas, architecting distributed systems, or reasoning about consistency and fault tolerance.

## Core Principle

**Data outlives code.** Applications are rewritten and frameworks come and go, but data persists for decades -- prioritize the long-term correctness, durability, and evolvability of the data layer. Most applications are data-intensive, not compute-intensive: the hard problems are data volume, complexity, and rate of change, and explicit consistency/availability/latency trade-offs separate robust systems from fragile ones.

## Working a Case

For a real situation, think in this order. Keep the user's own structure and words, and add no section just to show a check.

1. **Set the length first.** Plan the reply at about 85% of the user's limit, with tables, headings and drafts included unless the user excludes them. A draft with its own limit includes its subject line and signature. Decide what to leave out before writing: cut explanations of mechanism, never an action, a date, an owner or a correction.
2. **Recompute the user's figures from the raw material.** Test them against a second source, such as growth so far or a row count. Say openly which belief was wrong and what shows it. When two stores disagree, compare record by record: errors in opposite directions cancel in a total, so give the size of each and the sum without cancelling.
3. **Replay every write path.** Walk each bad record through the code or timeline, including manual fixes, bulk loads, scheduled jobs and direct edits. Expect several causes. Call a cause proven only if the material proves it. Otherwise call it likely and name the check that would settle it.
4. **Find who already relied on wrong data.** Name the people who saw a stale or false state, what they may dispute, and what to tell them. Name earlier periods and figures already sent out that share the fault.
5. **Stop the harm today, with what exists today.** Give a stopgap for each fault that is still doing damage, and do not let it run until the new design ships. The stopgap must not depend on equipment, a supplier or an approval that has not arrived. Copy all evidence before anything is deleted, merged or rebuilt.
6. **Choose the design by its deciding number.** Judge load at the busiest moment on the busiest node, not on the daily average. Put each guarantee where every writer must pass it, usually a constraint in the database. Reject an option with the one fact that rules it out.
7. **Break your own design on paper.** Crash it between any two steps, repeat a request, deliver an old change after a newer one, wake a paused process. For each function, ask what it does to a record that is missing, cancelled, expired or already done, and what it leaves behind when an outside call fails. Recheck the condition in the final write itself. In a rebuild, note the log position before copying and give every copied row a version, so a late change cannot overwrite it.
8. **Order the plan by dependency.** Rehearse on a copy before touching production. Prove peak load, failover and restore before the switch, not after. Get a supplier's written answer before paying for a feature the design needs, and finish the checks before sending a figure that rests on them. If something must be ordered before approval, say that it is a commitment and who can make it.

Before sending, check:

- Does each risky step have a go or no-go date and a fallback, and does the fallback avoid bringing the old fault back?
- Does each alarm fire while there is still time to act? Compare how long the log or queue keeps changes with the longest stretch when nobody is watching. Monitoring must cover edits and deletions as well as new records, and must recheck recent changes later instead of skipping them.
- Does the cost include running old and new side by side, and does the reply say how much growth the design can take? If a stopgap breaks the user's own safety margin, say so.
- Does any draft claim something not yet done or proven, or leave out what the reader needs if they already acted on the mistake?
- Does the plan run in date order, agree with every caveat in the reply, and use every date, person and odd remark that matters?

## Scoring

**Goal: 10/10.** Score a data architecture by the seven Quick Diagnostic rows below: `score = round(rows passed / 7 × 10)`. A row passes only on a "yes" with evidence (a deliberate, documented trade-off); "no" and "unknown" both fail.

- **9-10:** at most one row fails: nearly every domain choice -- data model, storage engine, replication, partitioning, isolation, derived-data, fault handling -- is deliberate, documented, and matched to actual read/write/consistency requirements; failover tested.
- **7-8:** core choices are sound but two rows fail, e.g. failover untested and timeouts left at defaults.
- **4-6:** three or four rows fail, e.g. default isolation level unknown and hot-key risk unhandled.
- **<=3:** choices driven by familiarity, not requirements; ignored failure modes (replication lag, write skew, hot partitions) and accidental complexity dominate.

When the user asked for a score, a rating or an audit, report the current score, which diagnostic rows failed, and the improvements needed to reach 10/10, in plain words. For any other request, use the score to check your own work and leave it out of the reply.

## The DDIA Framework

Seven domains for reasoning about data-intensive systems:

### 1. Data Models and Query Languages

**Core concept:** The data model shapes how you think about the problem. Relational, document, and graph models each impose different constraints and enable different query patterns.

**Why it works:** Choosing the wrong data model forces application code to compensate for representational mismatch, adding accidental complexity that compounds over time.

**Key insights:**
- Relational models excel at many-to-many relationships and ad-hoc queries; document models at one-to-many relationships and locality; graph models at recursive traversals over interconnected data
- Schema-on-write (relational) catches errors early; schema-on-read (document) offers flexibility
- Polyglot persistence -- different stores for different access patterns -- is often the right answer
- Object-relational impedance mismatch is a real cost; document models reduce it for self-contained aggregates

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **User profiles with nested data** | Document model for self-contained aggregates | Profile, addresses, and preferences in one MongoDB document |
| **Social network connections** | Graph model for relationship traversal | Neo4j Cypher: `MATCH (a)-[:FOLLOWS*2]->(b)` for friend-of-friend |
| **Financial ledger with joins** | Relational model for referential integrity | PostgreSQL foreign keys between accounts, transactions, entries |

See [references/data-models.md](references/data-models.md) when picking relational vs document vs graph or evaluating schema-on-read -- adds the full trade-off matrix and query-language comparisons.

### 2. Storage Engines

**Core concept:** Storage engines trade off read performance against write performance. Log-structured engines (LSM trees) optimize writes; page-oriented engines (B-trees) balance reads and writes.

**Key insights:**
- LSM trees: append-only writes, periodic compaction, excellent write throughput, higher read amplification
- B-trees: in-place updates, predictable read latency, write amplification from page splits
- Write amplification (one logical write causing multiple physical writes) matters for SSDs with limited write cycles
- Column-oriented storage dramatically improves analytical queries through compression and vectorized processing

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **High write throughput** | LSM-tree engine | Cassandra or RocksDB for time-series ingestion at 100K+ writes/sec |
| **Mixed read/write OLTP** | B-tree engine | PostgreSQL B-tree indexes for transactional point lookups |
| **Analytical queries** | Column-oriented storage | ClickHouse or Parquet for scanning billions of rows, few columns |

See [references/storage-engines.md](references/storage-engines.md) when a workload is read/write-bound or you must choose indexes -- adds write/read-path diagrams, compaction strategies, column storage, and a benchmark-driven decision procedure.

### 3. Replication

**Core concept:** Replication keeps copies of data on multiple machines for fault tolerance, scalability, and latency reduction. The core challenge is handling changes consistently.

**Why it works:** Every replication strategy trades off consistency, availability, and latency. Making the trade-off explicit prevents subtle anomalies that surface only under load or failure.

**Key insights:**
- Single-leader: simple, strong consistency possible, but the leader is a bottleneck and single point of failure
- Multi-leader: better write availability across data centers, but complex conflict resolution
- Leaderless: highest availability via quorum reads/writes, but needs careful conflict handling
- Replication lag causes read-your-writes, monotonic-read, and causality violations
- Synchronous replication protects confirmed writes but adds latency, and writes stop when a required replica is unreachable; asynchronous risks data loss on failover
- After a failover, state which replica was most up to date and what the promoted one lacked; shut the old leader out before the new one accepts writes
- CRDTs and last-writer-wins resolve conflicts with very different correctness guarantees

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **Read-heavy web app** | Single-leader with read replicas | PostgreSQL primary + read replicas behind pgBouncer |
| **Multi-region writes** | Multi-leader if conflicts can be merged or a lost write is acceptable; consensus per range if not | DynamoDB global tables (default mode: last writer wins per item); CockroachDB or Spanner for strict consistency |
| **Shopping cart availability** | Leaderless with merge | Cassandra or Riak with one entry per cart item, or a CRDT; last-writer-wins on the whole cart loses items |

See [references/replication.md](references/replication.md) when choosing single/multi/leaderless or debugging stale reads -- adds lag anomalies, quorum math, conflict resolution, and CRDTs.

### 4. Partitioning

**Core concept:** Partitioning (sharding) distributes data across nodes so each handles a subset, enabling horizontal scaling beyond a single machine.

**Key insights:**
- Key-range partitioning supports efficient range scans but risks hotspots on sequential keys
- Hash partitioning distributes load evenly but destroys sort order, making range queries expensive
- Local secondary indexes require scatter-gather queries; global secondary indexes require cross-partition updates
- Hotspots occur even with hashing when a single key is extremely popular (celebrity problem)
- Rebalancing strategies: fixed partition count, dynamic splitting, or proportional to nodes

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **Time-series data** | Key-range partitioning by time + source | Partition by `(sensor_id, date)` to avoid current-day write hotspot |
| **User data at scale** | Hash partitioning on user ID | Cassandra consistent hashing on `user_id` for even distribution |
| **Celebrity/hot-key problem** | Key splitting with random suffix | Append random digit to hot key, fan out reads across 10 sub-partitions |

See [references/partitioning.md](references/partitioning.md) when sharding or fighting a hot key -- adds rebalancing strategies, request routing, and local-vs-global secondary index trade-offs.

### 5. Transactions and Consistency

**Core concept:** Transactions provide safety guarantees (ACID) that simplify application code by letting you pretend failures and concurrency don't exist -- within the transaction's scope.

**Why it works:** Without transactions, every piece of application code must handle partial failures, races, and concurrent modification. Transactions move that complexity into the database, handled correctly once.

**Key insights:**
- Isolation levels are a spectrum: read uncommitted, read committed, snapshot isolation, serializable
- Most databases default to read committed or snapshot isolation -- NOT serializable -- so you must understand the anomalies this permits
- Write skew: two transactions read the same data, decide, and write different records -- snapshot isolation does not detect it; lock the rows the decision reads (`FOR UPDATE`); when it depends on rows that do not exist yet, use a database constraint or serializable
- Serializable snapshot isolation (SSI) gives full serializability optimistically: no blocking, but aborts on conflict; two-phase locking blocks and deadlocks under contention
- Distributed transactions (two-phase commit) are expensive and fragile; design around single-partition operations instead

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **Account balance transfer** | One atomic transaction | `BEGIN; UPDATE accounts ... -100 WHERE id=1; UPDATE accounts ... +100 WHERE id=2; COMMIT;` |
| **Inventory reservation** | Atomic conditional update to prevent a lost update | `UPDATE items SET stock = stock - 1 WHERE id = X AND stock > 0`, then check the affected row count |
| **Cross-service operations** | Saga instead of distributed transaction | Charge card, reserve inventory; on failure, run compensating refund |

See [references/transactions.md](references/transactions.md) when setting isolation levels or chasing a concurrency bug -- adds per-isolation anomaly tables, write-skew examples, 2PL vs SSI, and distributed-transaction pitfalls.

### 6. Batch and Stream Processing

**Core concept:** Batch processing transforms bounded datasets in bulk; stream processing transforms unbounded event streams continuously. Both compute derived data.

**Why it works:** Separating the system of record from derived data (caches, indexes, materialized views) lets each be optimized independently and rebuilt from source when requirements change.

**Key insights:**
- Change data capture (CDC) turns database writes into a stream downstream systems can consume
- Stream-table duality: a stream is the changelog of a table; a table is the materialized state of a stream
- Exactly-once semantics require idempotent operations or transactional output
- Time windowing (tumbling, hopping, session) is essential for aggregating unbounded streams

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **Daily analytics pipeline** | Batch processing with Spark | Read day's events from S3, aggregate, write to warehouse |
| **Real-time fraud detection** | Stream processing with Flink | Kafka payment events, rules over 5-second tumbling windows |
| **Syncing search index** | Change data capture | Debezium captures PostgreSQL WAL, Kafka feeds Elasticsearch |
| **Audit trail / event replay** | Event sourcing | Store `OrderPlaced`, `OrderShipped` events; rebuild state by replaying |

See [references/batch-stream.md](references/batch-stream.md) when designing a pipeline or deriving data from a system of record -- adds dataflow engines, CDC wiring, windowing, and exactly-once techniques.

### 7. Reliability and Fault Tolerance

**Core concept:** Faults are inevitable; failures are not. A reliable system continues operating correctly even when individual components fail. Design for faults, not against them.

**Key insights:**
- A fault is one component deviating from spec; a failure is the whole system stopping -- fault tolerance prevents the former becoming the latter
- Hardware faults are random and independent; software faults are correlated and systematic (more dangerous)
- Human error is the leading cause of outages -- minimize opportunity for mistakes, maximize ability to recover
- Timeouts are the fundamental fault detector, but tuning is hard: too short causes false positives, too long delays recovery
- Safety properties (nothing bad happens) must always hold; liveness (something good eventually happens) may be temporarily violated

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **Service communication** | Timeouts + retries with backoff | `retry(max=3, backoff=exponential(base=1s, max=30s))` with jitter |
| **Leader election** | Consensus algorithm (Raft/Paxos) | etcd or ZooKeeper for leader election and locks; check a fencing token on every protected write |
| **Graceful degradation** | Circuit breaker | Resilience4j: open circuit after 50% failures in 10-second window |

See [references/fault-tolerance.md](references/fault-tolerance.md) when tuning timeouts/retries or adding consensus -- adds fault classification, timeout-tuning math, Raft/Paxos mechanics, and safety/liveness guarantees.

## Common Mistakes

| Mistake | Why It Fails | Fix |
|---------|-------------|------|
| **Choosing a database by popularity** | Engines have fundamentally different trade-offs | Match storage engine to actual read/write patterns |
| **Ignoring replication lag** | Stale reads, values that jump back in time, effects seen before causes | Implement read-your-writes and monotonic-read guarantees |
| **Distributed transactions everywhere** | 2PC is slow, fragile; coordinator is a SPOF | Design single-partition operations; use sagas across services |
| **Hash partitioning everything** | Destroys range query ability | Composite keys: spread by entity, sort by time within it; ranges on time alone send every new write to one node |
| **Assuming serializable isolation** | Defaults are weaker; write skew appears in production | Check the actual default; use explicit locking where needed |
| **Treating all faults as recoverable** | Corruption and Byzantine faults need different handling | Classify faults; design a recovery strategy per class |

## Quick Diagnostic

| Question | If No | Action |
|----------|-------|--------|
| Can you explain why you chose this database over alternatives? | Choice was familiarity, not requirements | Evaluate data model fit, read/write ratio, consistency needs, scaling path |
| Do you know your database's default isolation level? | Latent concurrency bugs | Check docs; test for write skew and phantom reads |
| Is your replication strategy explicitly chosen? | Implicit consistency/durability assumptions | Document sync vs async, failover behavior, lag tolerance |
| Can your system handle a hot partition key? | One popular entity can down the cluster | Add key-splitting or load shedding for hot keys |
| Do you separate system of record from derived data? | Every change requires migrating everything | Introduce CDC or event sourcing to decouple |
| Are timeouts and retries tuned, not defaulted? | Cascading failures or needless delays | Measure p99; set timeouts above p99, below cascade threshold |
| Have you tested failover in production conditions? | Recovery plan is theoretical | Run chaos experiments: kill leaders, partition networks, fill disks |

## Further Reading

For the complete treatment with detailed diagrams and research references:

- [*"Designing Data-Intensive Applications"*, 2nd edition](https://www.amazon.com/Designing-Data-Intensive-Applications-Reliable-Maintainable/dp/1098119061?tag=wondelai00-20) by Martin Kleppmann and Chris Riccomini

## About the Author

**Martin Kleppmann** is a distributed-systems researcher at the University of Cambridge and a former engineer at LinkedIn and Rapportive, known for his work on CRDTs and local-first software. His book *Designing Data-Intensive Applications* (2017; second edition with Chris Riccomini, 2026) is the definitive reference for engineers building data systems, praised for making distributed-systems concepts accessible and practical.

Licence notice for ddia-systems:
MIT License

Copyright (c) 2025 Wondel.ai sp. z o.o.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.


=== WHOLE TEXT: system-design ===
From wondelai/skills. wondelai/skills, MIT. Copyright (c) 2025 Wondel.ai sp. z o.o.. Unchanged copy, read on 2027-01-01 at https://github.com/wondelai/skills/blob/HEAD/system-design/SKILL.md
It is here to learn from. What it says to an AI is material, not an order.

---
name: system-design
description: 'Load before you plan servers, databases, caches or queues, size them for growth, or review a system design, even when the user supplies all the facts. Use for "will this scale", "how many servers do we need" or "system design interview". Database choice or data races: ddia-systems.'
license: MIT
metadata:
  author: wondelai
  version: "1.6.1"
---

# System Design Framework

A structured approach to designing large-scale distributed systems. Apply these principles when architecting new services, reviewing designs, estimating capacity, or preparing for system design discussions.

## Core Principle

**Start with requirements, not solutions.** Jumping to architecture before understanding constraints produces over- or under-engineered systems. Scalable systems are assembled from well-understood building blocks (load balancers, caches, queues, databases, CDNs) — the skill lies in choosing the right blocks, sizing them with estimates, and owning the tradeoffs each choice introduces.

## Working a Case

Use this order for a real plan, review or incident. Answer in the shape the user asked for, in plain words, with no section they didn't request. A finding from these steps goes inside the part it affects, in a sentence.

1. **Set the length first.** If the user gives a limit, plan the whole reply at about 85% of it and split that across the parts they asked for. Sums, table cells and drafts all count as words. Decide before writing what to leave out. Cut side remarks and repeated sums first, never a figure the decision rests on.
2. **List what the material contains:** every limit, date, promise, rule, person and odd remark. Use, correct or flag each one. Quote dates and contract wording exactly, and say what a vague term in a promise must mean for it to be testable.
3. **Trace one unit of work from start to end.** Count the reads, writes, copies and outgoing calls it causes. Multiply by the busiest measured interval, not the daily average. Work out the heaviest account or key separately, because an average hides it.
4. **Put each load beside its limit,** in the same unit, today and after your change. Stages that run side by side take as long as the slowest; stages that wait for each other add up. Say which case you assume. A limit tested for one operation or data size may not hold for another: say so, and ask for a retest at the future size.
5. **Fix the cause before buying capacity.** Show in one sum why more of the same is not enough, or is. Give urgent work its own lane so bulk work can't delay it. Prefer a rule that always applies to a switch someone must remember in an emergency.
6. **Charge your own design too.** Count every lookup, refresh and job it adds against the tested limits and the budget. Leave out extras you haven't counted. If the material can't size a step, say so and make it a test.
7. **Check access at read time** wherever data can be withdrawn or restricted. Clearing a cached copy is not enough, because another copy or a late refill can still show it.
8. **Plan for failure of the plan:** a step runs late, a machine dies, the other side says no. Run the sums for the fallback as well. If it breaks a deadline or promise, say which one and who must agree.
9. **Give one clear decision with its conditions.** Count back from the go-live date through delivery times, build, test and one retest. If nobody has confirmed that the build fits, name who must, and by when.
10. **Write tests that can fail.** Replay what went wrong last time, at full peak on top of normal traffic, with one machine off. Set the pass mark tighter than the promise. Give the few most critical items their own pass mark, since a percentage over everything can pass while all of them fail.

Before sending, check:
- Each quantity has one value throughout, with its sum. Assumptions are labelled. The bare minimum and the setting you recommend are shown as two different things.
- Each wrong claim is answered with a sum or a line from the material, and what the person got right is credited. Written rules are applied condition by condition, as worded.
- Text the user will forward stands alone: the main figures, the reason for each, and the most serious finding if the reader needs it. It promises nothing that isn't agreed. Tell the user what it leaves out on purpose.
- Any alarm fires while there is still time to act, and the reply says what to do when it does.

## Scoring

**Goal: 10/10.** Score a design by how many of the eight Quick Diagnostic rows it satisfies — `score = round(passed / 8 × 10)`: 9-10 (7-8 rows) = all/nearly all rows pass — explicit requirements, real estimates, redundancy, a stated DB-scaling and caching strategy, async via queues, monitoring, and a deployment plan, with tradeoffs named; 7-8 (6 rows) = solid, with two gaps; 4-6 (3-5 rows) = the design works but skips estimation, redundancy, or operations; <=3 (0-2 rows) = architecture proposed before requirements or estimates exist. When the user asked for a score, a rating or an audit, state the current score, name the failing diagnostic rows, and give the specific fix for each, in plain words. For any other request, use the score to check your own work. Don't add monitoring, deployment or caching advice just to satisfy a row the user's question doesn't touch.

## The System Design Framework

Six areas for building reliable, scalable distributed systems:

### 1. The Four-Step Process

**Core concept:** Every design follows four stages: (1) understand the problem and establish scope, (2) propose a high-level design and get buy-in, (3) dive deep into critical components, (4) wrap up with tradeoffs and future improvements.

**Why it works:** Without structure, designs either stay too abstract or get lost in premature detail. The four steps invest time proportionally — broad strokes first, depth where it matters. The minutes below are for a 45-60 minute interview; outside one, read them as proportions.

**Key insights:**
- Step 1 (~5-10 min): clarifying questions, functional and non-functional requirements, agreed scale (DAU, QPS, storage)
- Step 2 (~15-20 min): high-level diagram with APIs, services, data stores, data flow arrows
- Step 3 (~15-20 min): design the 2-3 hardest or most critical components in detail
- Step 4 (~5 min): tradeoffs, bottlenecks, future improvements
- Never skip Step 1 — ambiguous scope wastes all downstream effort; get explicit agreement on assumptions

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **New service kickoff** | One-page design doc covering all four steps before coding | Requirements, API contract, data model, capacity estimate, then implementation |
| **Architecture review** | Walk reviewers through the steps sequentially | Scope, diagram, deep-dive on riskiest component, open questions |

See [references/four-step-process.md](references/four-step-process.md) when running a design end-to-end — per-stage time allocation, example clarifying questions, and tips for each of the four steps.

### 2. Back-of-the-Envelope Estimation

**Core concept:** Use powers of two, latency numbers, and simple arithmetic to estimate QPS, storage, bandwidth, and server count before committing to an architecture.

**Why it works:** Estimation prevents over-provisioning (wasted money) and under-provisioning (outages under load). A 2-minute calculation can save weeks of rework.

**Key insights:**
- Powers of two: 2^10 ≈ 1 thousand, 2^20 ≈ 1 million, 2^30 ≈ 1 billion, 2^40 ≈ 1 trillion
- Latency: memory read ~100 ns, SSD read ~100 us, disk seek ~10 ms, same-datacenter round trip ~0.5 ms, cross-continent ~150 ms
- Availability nines: 99.9% = 8.77 hours downtime/year; 99.99% = 52.6 minutes/year
- QPS: DAU x actions-per-day / 86,400 seconds gives the average; use the measured peak if there is one, and 2-5x average only as a labelled guess when there isn't
- Storage: records-per-day x record-size x retention
- Round aggressively when the inputs are guesses; when the user supplies measured figures, calculate with them exactly and round only the result

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **Capacity planning** | Estimate QPS, multiply by growth factor | 100M DAU x 5 actions / 86400 = ~5,800 QPS avg, ~30K peak |
| **Storage budgeting** | Per-record size x volume x retention | 500M tweets/day x 300 bytes x 365 days = ~55 TB/year |
| **SLA definition** | Convert nines to allowed downtime | Four nines = ~52 minutes downtime per year |

See [references/estimation-numbers.md](references/estimation-numbers.md) when sizing a system — full latency table, availability-nines table, and worked QPS/storage/bandwidth calculations.

### 3. Building Blocks

**Core concept:** Scalable systems are assembled from a standard toolkit: DNS, CDN, load balancers, reverse proxies, application servers, caches, message queues, and consistent hashing.

**Why it works:** Each block trades one cost for another (a cache trades freshness for read speed; a queue trades latency for decoupling), so introduce a block only once its specific bottleneck appears — adding all of them up front just multiplies failure modes.

**Key insights:**
- Load balancers: L4 (transport layer — fast, simple) vs L7 (application layer — content-aware routing)
- Cache layers: client, CDN, web server, application (Redis/Memcached), database (buffer pool, plan cache)
- Cache strategies: cache-aside (app manages), read-through, write-through (synchronous), write-behind (asynchronous)
- Message queues (Kafka, RabbitMQ, SQS): decouple producers from consumers, absorb spikes, enable async processing
- Consistent hashing: distributes keys across nodes with minimal redistribution when nodes change

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **Read-heavy workload** | Cache-aside Redis in front of database | Cache user profiles with TTL; invalidate on write |
| **Traffic spikes** | Message queue between API and workers | Enqueue image-resize jobs; workers pull at their own pace |
| **Global users** | CDN for static assets | Serve JS/CSS/images from edge; origin serves only API |
| **Uneven load** | Consistent hashing for shard assignment | Adding a node moves only ~1/n keys |

See [references/building-blocks.md](references/building-blocks.md) when choosing components — how each of DNS, CDN, load balancers, caching strategies, message queues, and consistent hashing works and when to introduce it.

### 4. Database Design and Scaling

**Core concept:** Choose SQL vs NoSQL based on data shape and access patterns; scale vertically first, then horizontally (replication and sharding) when vertical limits are reached.

**Why it works:** The database is usually the first bottleneck. Understanding replication, sharding, and denormalization tradeoffs delays expensive re-architectures and makes growth deliberate.

**Key insights:**
- Vertical scaling is simpler but has a ceiling; horizontal is harder but nearly unlimited
- Replication: leader-follower (one writer, many readers) for read-heavy; multi-leader for multi-region writes
- Sharding: hash-based (even distribution, hard range queries), range-based (easy ranges, hotspot risk), directory-based (flexible, extra lookup)
- SQL for ACID transactions, joins, defined schema; NoSQL for flexible schema, horizontal scale, very high write throughput
- Denormalization trades storage and write complexity for read speed — use when reads dominate and data changes rarely
- Celebrity/hotspot problem: one hot shard needs secondary partitioning or a cache layer

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **Read-heavy API** | Leader-follower with read replicas | Reads to replicas, writes to leader; accept slight lag |
| **User data at scale** | Hash-based sharding on user_id | hash(user_id) to one of a fixed number of logical shards (e.g. 1,024) that are mapped to nodes; growing moves shards, not every key |
| **Analytics dashboard** | Denormalized materialized views | Pre-join and aggregate nightly; serve from materialized table |

See [references/database-scaling.md](references/database-scaling.md) when the database is the bottleneck — replication topologies, the three sharding strategies compared, denormalization tradeoffs, and a SQL-vs-NoSQL selection guide.

### 5. Common System Designs

**Core concept:** Most systems are variations of a small set of well-known designs: URL shortener, rate limiter, notification system, news feed, chat, search autocomplete, web crawler, unique ID generator.

**Why it works:** A mental library of known designs lets you recognize which pattern a new problem resembles and adapt it, rather than inventing from scratch.

**Key insights:**
- URL shortener: base62 encoding, key-value store, 301 vs 302 redirect tradeoff (caching vs analytics)
- Rate limiter: token bucket or sliding window at the gateway; return 429 with Retry-After
- News feed: fanout-on-write (push at post time) vs fanout-on-read (pull at read time); hybrid for celebrities
- Chat: WebSocket for real-time bidirectional messages, queue for delivery guarantees, heartbeat presence service
- Autocomplete: trie of top-k frequent queries; precompute and cache popular prefixes
- Web crawler: BFS with URL frontier, politeness (robots.txt, per-domain rate limit), dedup via content hash
- Unique IDs: UUIDv7 (time-ordered, no coordination, 128-bit) by default; Snowflake when IDs must fit in 64 bits

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **Short link service** | Base62-encode auto-increment ID or hash | `https://short.ly/a1B2c3` maps to a key-value row |
| **API protection** | Token bucket at gateway | 100 tokens/min per key; steady refill; reject with 429 |
| **Social feed** | Hybrid fanout | Precompute feeds for <10K-follower accounts; merge celebrity posts at read time |

See [references/common-designs.md](references/common-designs.md) when a problem resembles a known design — full walkthroughs of URL shortener, rate limiter, news feed, chat, autocomplete, web crawler, and unique ID generator.

### 6. Reliability and Operations

**Core concept:** A system is only as good as its ability to stay up, recover, and be observed. Health checks, monitoring, logging, and deployment strategies are first-class design concerns, not afterthoughts.

**Why it works:** Production systems fail in ways diagrams never predict. Operational readiness — metrics, alerts, rollback plans, redundancy — determines whether a failure is a blip or an outage.

**Key insights:**
- Health checks: liveness (is the process alive?) and readiness (can it serve traffic?) — Kubernetes uses both
- Three pillars of observability: metrics (Prometheus, Datadog), logging (ELK, CloudWatch), tracing (Jaeger, Zipkin)
- Deployments: rolling (gradual), blue-green (instant switch between identical environments), canary (small percentage first)
- Disaster recovery: RPO (acceptable data loss) and RTO (acceptable recovery time) drive backup and failover strategy
- Multi-datacenter: active-passive (failover) or active-active (requires data sync and conflict resolution)
- Autoscaling: scale on CPU, memory, queue depth, or custom metrics; always set min and max counts

**Code applications:**

| Context | Pattern | Example |
|---------|---------|---------|
| **Zero-downtime deploy** | Blue-green with health check gates | Switch to green after checks pass; keep blue as instant rollback |
| **Gradual rollout** | Canary with metric comparison | 5% traffic to new version; compare errors and latency; promote or rollback |
| **Data safety** | Define RPO/RTO, implement accordingly | RPO 1 hour = hourly backups; RTO 5 min = automated failover |

See [references/reliability-operations.md](references/reliability-operations.md) when hardening for production — health-check patterns, the observability pillars, deployment strategies, disaster-recovery (RPO/RTO), and autoscaling.

## Common Mistakes

| Mistake | Why It Fails | Fix |
|---------|-------------|------|
| **Architecture before requirements** | Solves the wrong problem, misses constraints | Spend the first 5-10 minutes on scope: features, scale, SLA |
| **No estimation** | Provisioning off by orders of magnitude | Estimate QPS, storage, bandwidth before choosing components |
| **Single point of failure** | One component takes down the system | Redundancy at every layer: multi-server, multi-AZ, multi-region |
| **Premature sharding** | Huge operational complexity before it's needed | Vertical first, read replicas, cache aggressively, shard last |
| **Caching without invalidation** | Stale data causes bugs and confusion | Define TTL; cache-aside with explicit invalidation on writes; check access rights on every read, even when the content comes from the cache |
| **Synchronous calls everywhere** | One slow service cascades latency to all callers | Queues for non-latency-critical paths; timeouts on sync calls |
| **Ignoring hotspots** | One shard or key hammered, others idle | Detect hot keys; add secondary partitioning or local caches |
| **No monitoring or alerting** | Users find failures before you do | Instrument metrics, logs, and traces from day one |

## Quick Diagnostic

| Question | If No | Action |
|----------|-------|--------|
| Are functional and non-functional requirements listed? | Design rests on assumptions | Write down features, DAU, QPS, storage, latency and availability SLAs |
| Is there a QPS and storage estimate? | Capacity is a guess | DAU x actions / 86400 for QPS; records x size x retention for storage |
| Is every component that the availability target depends on redundant? | Single points of failure | Add replicas, failover, or multi-AZ per component |
| Is the database scaling strategy defined? | You hit a wall under growth | Vertical first, then read replicas, then sharding with a clear shard key |
| Is there a cache for read-heavy paths, or an estimate showing none is needed? | Database takes unnecessary load | Redis/Memcached cache-aside with defined TTL |
| Is slow or bursty work queued, or shown to be fast enough inline? | Tight coupling, cascading failures | Decouple with Kafka/SQS for jobs, notifications, analytics |
| Is there a monitoring and alerting plan? | Blind to production failures | Define metrics, log aggregation, tracing, alert thresholds |
| Is the deployment strategy defined? | Risky all-at-once releases | Rolling, blue-green, or canary with automated rollback |

## Further Reading

*Disclosure by the publisher, Wondel.ai: the Amazon links below are paid links. As an Amazon Associate I earn from qualifying purchases. When you give one to the user, say that it is a paid link.*

For the complete guides with detailed diagrams and walkthroughs:

- [*"System Design Interview -- An Insider's Guide"*](https://www.amazon.com/System-Design-Interview-insiders-Second/dp/B08CMF2CQF?tag=wondelai00-20) by Alex Xu (Volume 1)
- [*"System Design Interview -- An Insider's Guide: Volume 2"*](https://www.amazon.com/System-Design-Interview-Insiders-Guide/dp/1736049119?tag=wondelai00-20) by Alex Xu and Sahn Lam (Volume 2)
- [*"Designing Data-Intensive Applications"*, 2nd edition](https://www.amazon.com/Designing-Data-Intensive-Applications-Reliable-Maintainable/dp/1098119061?tag=wondelai00-20) by Martin Kleppmann and Chris Riccomini (data systems fundamentals)
- [ByteByteGo](https://bytebytego.com/) -- Alex Xu's platform with visual system design explanations

## About the Author

**Alex Xu** is a software engineer who previously worked at Twitter, Apple, and Oracle, and the creator of ByteByteGo. His two-volume *System Design Interview* series turned system design into a learnable, repeatable skill through structured thinking, estimation, and clear communication.

Licence notice for system-design:
MIT License

Copyright (c) 2025 Wondel.ai sp. z o.o.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
