# Integrate a field instrument

For a single view, import only its leaf module through an HTTP-served page. An application that needs the full kit may use the umbrella. Register on the client before using public properties.

~~~html
<script type="module" src="./walking-estimate/walking-estimate.js"></script>
<kite-atlas-walking-estimate></kite-atlas-walking-estimate>
~~~

The instrument named in the host path determines the shape of the shared `kite-atlas-change` event. Listen on the relevant element and read its copied `value` after a valid user edit. Invalid input does not emit an accepted event. A utility setter accepts an ordered array and intentionally does not emit a user event. After a bulk preset restore, redraw the host summary once.

The [travel field note](../examples/travel-card/index.html) presents walk duration and sample daylight overlap independently. The trip interval isn't set by the walk fields, and no live time zone, route or transit data is looked up. The Trip Montage uses an additional `kite-atlas-view` event to describe a successful view-lock independently of itinerary reorder. See [Interaction API](INTERACTION.md) and [Trip math](TRIP-MATH.md).
