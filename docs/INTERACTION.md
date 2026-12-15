# Interaction API

Trip Montage `value` contains all five unique IDs: pier, tram, arch, tower, river. Reorder with native selects and Save position. Preview/Stop never change the order. Drag the glass close to a numbered frame and release to seat it, or choose View frame then Lock viewfinder. Missing every seat returns the glass to its prior lock. `selectedFrame` is independent of itinerary order. Successful lock emits composed, bubbling `kite-atlas-view` with the selected frame ID in detail.frame. Escape or capture loss discards an unfinished move.

Note Queue value is up to eight {text,done} records. Filtering is transient.

All valid user edits emit bubbling composed kite-atlas-change events with a fresh value snapshot. Utility setters use ordered input arrays; getters expose inputs, exact or derived results, and readable summaries. Programmatic writes are silent.

- **Packing mass**: Bag shell (g), Item count, Each item (g), Allowance (g). Add a shell mass to identical grouped items, then compare with an entered mass allowance. Units are grams.
- **Zone offset**: Origin hour, Origin minute, Origin UTC offset (min), Destination UTC offset (min). Convert one local clock time using signed UTC offsets in minutes. No automatic DST; enter offsets valid at the time and place.
- **Map scale**: Measured line (mm), Scale denominator. Convert a measured line in millimetres at a 1:N printed map scale to ground metres. A curved route needs measurements along its bends.
- **Waypoint bearing**: East offset (m), North offset (m). Find a clockwise grid bearing from signed east/north offsets. This is planar grid geometry, not a magnetic or navigation bearing.
- **Seat tally**: Rows available, Seats per row, Seats already held, Group size. Reserve whole seat rows for a group, accounting for seats already held. A tally only, not a reservation or guarantee of adjoining seats.
- **Walking estimate**: Distance (m), Metres per minute, Pause minutes. Convert metres and an entered metres-per-minute pace to walking minutes, then add planned pause minutes. No terrain or mobility assumptions.
- **Daylight fit**: Light start (minute of day), Light end (minute of day), Trip start (minute of day), Trip end (minute of day). Compare a same-day trip with a user-entered light window. Midnight-spanning schedules are not accepted here; enter only a same-day sketch.
- **Fare compare**: Ride count, Fare per ride (¢), Flat pass (¢). Compare an entered flat pass with an entered per-ride fare in cents. Assumes each ride costs the same and the pass covers exactly these rides.
