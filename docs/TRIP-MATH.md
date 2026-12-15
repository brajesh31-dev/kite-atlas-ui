# Travel sketch assumptions

The tools accept model inputs you enter. They do not consult live maps, transport, daylight, time-zone services or booking systems. All examples are fictional and planning figures are not travel guarantees.

| Tool | What the value means | Boundary |
| --- | --- | --- |
| Walking Estimate | Distance divided by metres per minute, plus deliberate pause minutes. | A positive pace is required; stairs, traffic, terrain and personal needs are not inferred. |
| Daylight Fit | Overlap between the entered trip and daylight windows, with minutes outside. | Both are same-day local-clock ranges supplied by the operator. No sunset service or crossing midnight. |
| Map Scale and Waypoint Bearing | Ground metres inferred from printed scale, or a planar angle from signed offsets. | Do not infer a real route, navigation safety, or a magnetic heading. |
| Zone Offset | Apply signed offsets in minutes to an entered local time. | Real DST and changes in time zones are not calculated. |
| Fare Compare and Seat Tally | Use supplied cents or seat counts, no live data. | No policy, price, adjoining seats or reservation is confirmed. |

## Example

A sample distance of 1,800 m at 75 m/min takes 24 min moving; add eight pause minutes for 32 min total. An entered light window of 07:00–18:30 and a sample trip window of 16:00–20:00 overlap for 150 minutes, with 90 minutes outside the entered light period. Changing the walk pace does not automatically move the entered trip window. Verify current local conditions elsewhere before applying a planning model.

The [travel field note](../examples/travel-card/index.html) preserves independently accepted inputs using the public events and setters described in [Interaction](INTERACTION.md).
