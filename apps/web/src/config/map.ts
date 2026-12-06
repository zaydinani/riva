/**
 * Map tiles for the Properties map view. OpenStreetMap's own tiles are fine for a demo with little
 * traffic; a live site should use a tile provider it has an account with (MapTiler, Stadia,
 * Thunderforest…) and put its address and attribution here. Tiles are only requested when a
 * visitor opens the map view.
 */
export const mapConfig = {
  tileUrl: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  maxZoom: 18,
  /** Northern Morocco, from Tangier down to Marrakech. */
  bounds: [
    [31.4, -9.9],
    [35.95, -5.2],
  ] as [[number, number], [number, number]],
} as const;
