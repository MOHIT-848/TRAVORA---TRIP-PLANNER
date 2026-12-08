
import React, { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default Leaflet marker icons
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const API_URL = "http://localhost:3000/api/map";

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

function MapCenter({ location }) {
  const map = useMap();

  useEffect(() => {
    if (location) {
      map.flyTo(
        [location.latitude, location.longitude],
        12,
        { duration: 1.5 }
      );
    }
  }, [location, map]);

  return null;
}

export default function TravoraMap() {
  const [locations, setLocations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(API_URL)
      .then(response => {
        if (!response.ok) {
          throw new Error("Unable to load map locations");
        }
        return response.json();
      })
      .then(data => {
        setLocations(data);
        setSelected(data[0] || null);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading Travora map...</p>;

  if (error) {
    return <p>Map error: {error}. Check that the Map API is running.</p>;
  }

  return (
    <div className="travora-map-section">
      <div className="section-head">
        <span className="eyebrow">EXPLORE THE WORLD</span>
        <h2>Find your next destination</h2>
        <p>Explore destinations and discover nearby attractions.</p>
      </div>

      <div className="map-destinations">
        {locations.map(location => (
          <button
            key={location.id}
            className={
              selected?.id === location.id
                ? "map-destination active"
                : "map-destination"
            }
            onClick={() => setSelected(location)}
          >
            {location.name}
          </button>
        ))}
      </div>

      <div className="travora-map-frame">
        <MapContainer
          center={[
            selected?.latitude || 26.9124,
            selected?.longitude || 75.7873
          ]}
          zoom={6}
          scrollWheelZoom={true}
          style={{ height: "430px", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapCenter location={selected} />

          {locations.map(location => (
            <React.Fragment key={location.id}>
              <Marker
                position={[location.latitude, location.longitude]}
                icon={defaultIcon}
              >
                <Popup>
                  <strong>{location.name}, {location.country}</strong>
                </Popup>
              </Marker>

              {location.attractions?.map((attraction, index) => (
                <Marker
                  key={`${location.id}-${index}`}
                  position={[
                    attraction.latitude,
                    attraction.longitude
                  ]}
                  icon={defaultIcon}
                >
                  <Popup>
                    <strong>{attraction.name}</strong>
                    <br />
                    {location.name}
                  </Popup>
                </Marker>
              ))}
            </React.Fragment>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
