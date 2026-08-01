import { useEffect, useMemo } from "react";
import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import { useLibraryStore } from "../../stores/library";
import { fetchLibraries } from "../../lib/calil";

const TOKYO_CENTER = { lat: 35.6762, lng: 139.6503 };
const LIBRARY_GEOCODE = "139.6503,35.6762";

export function MapView() {
  const { libraries, setSelectedLibrary, setLibraries, setLoading, setError, isLoading, error } =
    useLibraryStore();

  useEffect(() => {
    setLoading(true);
    fetchLibraries({ geocode: LIBRARY_GEOCODE, limit: 50 })
      .then(setLibraries)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to fetch libraries"))
      .finally(() => setLoading(false));
  }, []);

  const markers = useMemo(
    () =>
      libraries.map((lib) => {
        const [lng, lat] = lib.geocode.split(",").map(Number);
        return { lat, lng, library: lib };
      }),
    [libraries],
  );

  return (
    <div className="flex-1 h-full relative">
      <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
        <Map
          style={{ width: "100%", height: "100%" }}
          defaultCenter={TOKYO_CENTER}
          defaultZoom={12}
          mapId="DEMO_MAP_ID"
        >
          {markers.map((m) => (
            <AdvancedMarker
              key={m.library.libid}
              position={{ lat: m.lat, lng: m.lng }}
              onClick={() => setSelectedLibrary(m.library)}
            />
          ))}
        </Map>
      </APIProvider>
      {isLoading && (
        <div className="absolute top-2 left-2 bg-background/80 px-3 py-1 rounded text-sm">
          Loading libraries...
        </div>
      )}
      {error && (
        <div className="absolute top-2 left-2 bg-destructive/10 text-destructive px-3 py-1 rounded text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
