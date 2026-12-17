import React, { useState, useEffect } from 'react';
import { mines } from '../data/mockData';
import { Crosshair, AlertTriangle, CheckCircle2, Wind, Activity, MapPin } from 'lucide-react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup, Tooltip, ZoomControl, useMap } from 'react-leaflet';
import { DropdownNavigation, type DropdownItemData } from '../components/DropdownNavigation';

// Helper component to smoothly animate map to a new location
function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo(center, zoom, { duration: 1.5 });
  }, [center, zoom, map]);
  return null;
}

const createCustomIcon = (status: string, isSelected: boolean) => {
  const color = status === 'Non-Compliant' ? '#ef4444' : '#f59e0b';
  const glowColor = status === 'Non-Compliant' ? 'rgba(239,68,68,0.5)' : 'rgba(245,158,11,0.5)';
  const scale = isSelected ? 'scale-125' : 'scale-100';
  const zIndex = isSelected ? 'z-50' : 'z-10';

  return new L.DivIcon({
    html: `
      <div class="relative flex items-center justify-center transition-transform duration-300 ${scale} ${zIndex}">
        ${status === 'Non-Compliant' ? `<div class="absolute w-8 h-8 rounded-full animate-ping opacity-75" style="background-color: ${glowColor};"></div>` : ''}
        <div class="relative w-8 h-8 rounded-full flex items-center justify-center bg-zinc-900 border-[2.5px]" style="border-color: ${color}; box-shadow: 0 0 15px ${glowColor};">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
      </div>
    `,
    className: 'bg-transparent border-none',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32],
  });
};

export function GisMap() {
  const [activeCenter, setActiveCenter] = useState<[number, number]>([22.5, 82.5]);
  const [activeZoom, setActiveZoom] = useState(5);
  const [selectedMineId, setSelectedMineId] = useState<string | null>(null);

  const focusMine = (lat: number, lng: number, id: string) => {
    setActiveCenter([lat, lng]);
    setActiveZoom(12);
    setSelectedMineId(id);
  };

  const resetView = () => {
    setActiveCenter([22.5, 82.5]);
    setActiveZoom(5);
    setSelectedMineId(null);
  };

  const mineOptions: DropdownItemData[] = [
    { id: '', label: 'National View (All Mines)', icon: <Crosshair className="w-4 h-4 text-gov-blue" /> },
    ...mines.map((m) => ({ id: m.id, label: m.name, icon: <MapPin className="w-4 h-4 text-zinc-400" /> })),
  ];

  const selectedIndex = mineOptions.findIndex((m) => m.id === (selectedMineId || ''));

  return (
    <div className="flex flex-col h-full">
      <div className="mb-4 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-gov-text">GIS Mapping Hub</h2>
          <p className="text-sm text-gov-text-muted mt-1">
            Live geo-spatial monitoring of active mines, risks, and environmental factors.
          </p>
        </div>

        {/* Dropdown for selecting mine */}
        <div className="relative z-[1001] w-72">
          <label className="text-xs font-bold text-gov-text-muted uppercase mb-1 block">
            Monitored Geo-Fences
          </label>
          <DropdownNavigation
            items={mineOptions}
            initialSelectedIndex={selectedIndex !== -1 ? selectedIndex : 0}
            onSelect={(_index, item) => {
              if (!item.id) {
                resetView();
              } else {
                const mine = mines.find((m) => m.id === item.id);
                if (mine) focusMine(mine.lat, mine.lng, mine.id);
              }
            }}
          />
        </div>
      </div>

      <div className="flex-1 overflow-hidden flex relative border border-zinc-700 bg-zinc-900 rounded-xl">
        {/* Leaflet Map */}
        <MapContainer
          center={[22.5, 82.5]}
          zoom={5}
          style={{ height: '100%', width: '100%', background: '#09090b' }}
          zoomControl={false}
        >
          <MapController center={activeCenter} zoom={activeZoom} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            className="map-tiles"
          />
          <ZoomControl position="bottomright" />

          {mines.map((mine) => (
            <Marker
              key={mine.id}
              position={[mine.lat, mine.lng]}
              icon={createCustomIcon(mine.status, selectedMineId === mine.id)}
              eventHandlers={{
                click: () => focusMine(mine.lat, mine.lng, mine.id),
              }}
            >
              <Tooltip
                direction="top"
                offset={[0, -40]}
                opacity={1}
                className="font-sans font-bold bg-zinc-900 text-white border-zinc-700"
              >
                {mine.name}
              </Tooltip>
              <Popup>
                <div className="font-sans w-48">
                  <div className="text-sm font-bold text-zinc-800 mb-1">{mine.name}</div>
                  <div className="text-xs text-zinc-500 mb-2">
                    {mine.subsidiary} - {mine.id}
                  </div>
                  <div className="border-t border-zinc-200 mt-2 pt-2 mb-2">
                    <div className="text-[10px] font-bold uppercase text-zinc-400 tracking-wider mb-1">
                      Live Telemetry
                    </div>
                    <div className="flex justify-between items-center text-xs mb-1">
                      <span className="flex items-center text-zinc-600">
                        <Wind className="w-3 h-3 mr-1" /> PM10 Level:
                      </span>
                      <span className="font-semibold">
                        {mine.status === 'Non-Compliant' ? '145 µg/m³ (High)' : '82 µg/m³'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="flex items-center text-zinc-600">
                        <Activity className="w-3 h-3 mr-1" /> Slope Shift:
                      </span>
                      <span className="font-semibold">
                        {mine.status === 'Non-Compliant' ? '2.4mm/hr' : '0.1mm/hr'}
                      </span>
                    </div>
                  </div>
                  {mine.status === 'Non-Compliant' ? (
                    <span className="text-red-600 font-bold flex items-center text-xs bg-red-50 p-1.5 rounded">
                      <AlertTriangle className="w-3 h-3 mr-1" /> Action Required
                    </span>
                  ) : (
                    <span className="text-green-600 font-bold flex items-center text-xs bg-green-50 p-1.5 rounded">
                      <CheckCircle2 className="w-3 h-3 mr-1" /> Monitoring Normal
                    </span>
                  )}
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
