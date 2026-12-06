// Mapeos puros de las respuestas de Google Places API (New) al contrato del front

// suggestions[].placePrediction -> [{ placeId, description }]
export function mapAutocomplete(json) {
  return (json?.suggestions ?? [])
    .map((s) => s.placePrediction)
    .filter((p) => p?.placeId)
    .map((p) => ({ placeId: p.placeId, description: p.text?.text ?? "" }));
}

// Place -> Venue { name, address, placeId, lat, lng }
export function mapPlace(json) {
  const venue = {
    name: json?.displayName?.text ?? "",
    address: json?.formattedAddress ?? "",
    placeId: json?.id,
  };
  if (json?.location) {
    venue.lat = json.location.latitude;
    venue.lng = json.location.longitude;
  }
  return venue;
}
