# First memory slice

A single in-memory collection belongs to one session. The caller supplies a unique ID generator and a clock so tests can replay captures. This describes the standalone domain store. The mobile app now uses SQLite for persistence.

## Acceptance criteria

- Accept nonblank text, including a pasted URL. Preserve the exact input for later review.
- Record a unique ID and UTC timestamp. Repeated text represents separate captures.
- Reject blank input, empty IDs and ID collisions without changing saved records.
- Return undefined for an unknown ID. List in reverse capture order even when timestamps tie.
- Callers cannot change stored records through returned results. Separate collections are independent.

The map provides direct ID lookup and insertion order. Listing makes a reversed snapshot in linear time. Revisit pagination when adding durable storage. Leave inferred titles, places and categories separate from the original note.

## Mobile capture checks

On a clean install, verify an empty list and a device storage notice. Submit spaces and expect inline feedback. Save “Try pottery” then “Visit the garden”. Check that the input clears, the count reaches two and the garden appears first. Close and reopen the app. Verify both notes retain their order and timestamps. Capture a third note and confirm all three appear.

SQLite assigns local integer IDs, exposed as strings. The app orders by numeric ID to handle identical timestamps and clock changes. It loads all rows on startup. Failed writes keep the draft available for retry. No sync, application-level encryption or migration from previous RAM sessions is provided.
