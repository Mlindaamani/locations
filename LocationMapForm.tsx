import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Plus, X, MapPin, Navigation } from 'lucide-react';
import * as Label from '@radix-ui/react-label';
import * as ScrollArea from '@radix-ui/react-scroll-area';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface Location {
  id: string;
  name: string;
  latitude: string;
  longitude: string;
}

// Component to update map view when locations change
const MapUpdater: React.FC<{ locations: Location[] }> = ({ locations }) => {
  const map = useMap();

  useEffect(() => {
    if (locations.length > 0) {
      const validLocations = locations.filter(
        loc => loc.latitude && loc.longitude && !isNaN(Number(loc.latitude)) && !isNaN(Number(loc.longitude))
      );

      if (validLocations.length > 0) {
        const bounds = validLocations.map(loc => [
          Number(loc.latitude),
          Number(loc.longitude)
        ] as [number, number]);

        if (bounds.length === 1) {
          map.setView(bounds[0], 13);
        } else {
          map.fitBounds(bounds, { padding: [50, 50] });
        }
      }
    }
  }, [locations, map]);

  return null;
};

const LocationMapForm: React.FC = () => {
  const [locations, setLocations] = useState<Location[]>([
    { id: '1', name: '', latitude: '', longitude: '' }
  ]);

  const addLocation = () => {
    const newLocation: Location = {
      id: Date.now().toString(),
      name: '',
      latitude: '',
      longitude: ''
    };
    setLocations([...locations, newLocation]);
  };

  const removeLocation = (id: string) => {
    if (locations.length > 1) {
      setLocations(locations.filter(loc => loc.id !== id));
    }
  };

  const updateLocation = (id: string, field: keyof Location, value: string) => {
    setLocations(locations.map(loc =>
      loc.id === id ? { ...loc, [field]: value } : loc
    ));
  };

  const validLocations = locations.filter(
    loc => loc.latitude && loc.longitude && !isNaN(Number(loc.latitude)) && !isNaN(Number(loc.longitude))
  );

  const defaultCenter: [number, number] = [40.7128, -74.0060]; // New York City

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-800 mb-2 flex items-center justify-center gap-3">
            <MapPin className="w-10 h-10 text-blue-600" />
            Location Mapper
          </h1>
          <p className="text-slate-600">Add multiple locations and visualize them on the map</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Form Section */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-slate-800 flex items-center gap-2">
                <Navigation className="w-6 h-6 text-blue-600" />
                Locations
              </h2>
              <button
                onClick={addLocation}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
              >
                <Plus className="w-5 h-5" />
                Add Location
              </button>
            </div>

            <ScrollArea.Root className="h-[600px]">
              <ScrollArea.Viewport className="w-full h-full pr-4">
                <div className="space-y-4">
                  {locations.map((location, index) => (
                    <div
                      key={location.id}
                      className="bg-slate-50 rounded-lg p-5 border border-slate-200 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-slate-700 flex items-center gap-2">
                          <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          Location {index + 1}
                        </h3>
                        {locations.length > 1 && (
                          <button
                            onClick={() => removeLocation(location.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            aria-label="Remove location"
                          >
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>

                      <div className="space-y-4">
                        <div>
                          <Label.Root
                            htmlFor={`name-${location.id}`}
                            className="block text-sm font-medium text-slate-700 mb-2"
                          >
                            Location Name
                          </Label.Root>
                          <input
                            id={`name-${location.id}`}
                            type="text"
                            value={location.name}
                            onChange={(e) => updateLocation(location.id, 'name', e.target.value)}
                            placeholder="e.g., Home, Office, Park"
                            className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label.Root
                              htmlFor={`latitude-${location.id}`}
                              className="block text-sm font-medium text-slate-700 mb-2"
                            >
                              Latitude
                            </Label.Root>
                            <input
                              id={`latitude-${location.id}`}
                              type="text"
                              value={location.latitude}
                              onChange={(e) => updateLocation(location.id, 'latitude', e.target.value)}
                              placeholder="e.g., 40.7128"
                              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            />
                          </div>

                          <div>
                            <Label.Root
                              htmlFor={`longitude-${location.id}`}
                              className="block text-sm font-medium text-slate-700 mb-2"
                            >
                              Longitude
                            </Label.Root>
                            <input
                              id={`longitude-${location.id}`}
                              type="text"
                              value={location.longitude}
                              onChange={(e) => updateLocation(location.id, 'longitude', e.target.value)}
                              placeholder="e.g., -74.0060"
                              className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                            />
                          </div>
                        </div>

                        {location.latitude && location.longitude && (
                          isNaN(Number(location.latitude)) || isNaN(Number(location.longitude)) ? (
                            <div className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">
                              Please enter valid numeric coordinates
                            </div>
                          ) : (
                            <div className="text-sm text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                              ✓ Valid coordinates
                            </div>
                          )
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea.Viewport>
              <ScrollArea.Scrollbar
                className="flex select-none touch-none p-0.5 bg-slate-100 transition-colors duration-150 ease-out hover:bg-slate-200 data-[orientation=vertical]:w-2.5 data-[orientation=horizontal]:flex-col data-[orientation=horizontal]:h-2.5"
                orientation="vertical"
              >
                <ScrollArea.Thumb className="flex-1 bg-slate-400 rounded-full relative before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-full before:h-full before:min-w-[44px] before:min-h-[44px]" />
              </ScrollArea.Scrollbar>
            </ScrollArea.Root>
          </div>

          {/* Map Section */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-slate-200">
            <div className="bg-slate-800 text-white px-6 py-4">
              <h2 className="text-xl font-semibold">Map View</h2>
              <p className="text-slate-300 text-sm mt-1">
                {validLocations.length} {validLocations.length === 1 ? 'location' : 'locations'} displayed
              </p>
            </div>
            <div className="h-[650px]">
              <MapContainer
                center={defaultCenter}
                zoom={13}
                className="h-full w-full"
                scrollWheelZoom={true}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapUpdater locations={validLocations} />
                {validLocations.map((location) => (
                  <Marker
                    key={location.id}
                    position={[Number(location.latitude), Number(location.longitude)]}
                  >
                    <Popup>
                      <div className="p-2">
                        <h3 className="font-semibold text-slate-800 mb-1">
                          {location.name || 'Unnamed Location'}
                        </h3>
                        <p className="text-sm text-slate-600">
                          Lat: {location.latitude}
                        </p>
                        <p className="text-sm text-slate-600">
                          Lng: {location.longitude}
                        </p>
                      </div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationMapForm;
