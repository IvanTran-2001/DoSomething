# First memory slice

A single in-memory collection belongs to one session. The caller supplies a unique ID generator and a clock so tests can replay captures. Restarting loses the collection.

## Acceptance criteria

- Accept nonblank text, including a pasted URL. Preserve the exact input for later review.
- Record a unique ID and UTC timestamp. Repeated text represents separate captures.
- Reject blank input, empty IDs and ID collisions without changing saved records.
- Return undefined for an unknown ID. List in reverse capture order even when timestamps tie.
- Callers cannot change stored records through returned results. Separate collections are independent.

The map provides direct ID lookup and insertion order. Listing makes a reversed snapshot in linear time. Revisit pagination when adding durable storage. Leave inferred titles, places and categories separate from the original note.
