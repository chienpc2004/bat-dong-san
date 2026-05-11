import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';

// Fix for default marker icon in Leaflet + React
const customIcon = L.divIcon({
  html: renderToStaticMarkup(<div className="text-luxury-gold drop-shadow-[0_0_10px_rgba(212,175,55,0.8)]"><MapPin size={32} fill="currentColor" /></div>),
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
  className: 'custom-leaflet-icon'
});

interface PropertyMapProps {
  lat: number;
  lng: number;
  address: string;
  title: string;
}

export const PropertyMap = ({ lat, lng, address, title }: PropertyMapProps) => {
  // Default to Hanoi if coordinates are invalid
  const position: [number, number] = [lat || 21.0285, lng || 105.8542];

  return (
    <div className="w-full h-full rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl relative">
      <MapContainer 
        center={position} 
        zoom={15} 
        scrollWheelZoom={false}
        style={{ height: '100%', width: '100%', background: '#0a0a0a' }}
      >
        {/* Luxury Dark Mode Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        <Marker position={position} icon={customIcon}>
          <Popup className="luxury-popup">
            <div className="p-2">
              <h4 className="text-xs font-bold text-luxury-black mb-1">{title}</h4>
              <p className="text-[10px] text-gray-600">{address}</p>
            </div>
          </Popup>
        </Marker>
      </MapContainer>

      {/* Luxury Overlay Decor */}
      <div className="absolute top-4 left-4 z-[1000] px-4 py-2 bg-luxury-black/80 backdrop-blur-md border border-white/10 rounded-full shadow-xl pointer-events-none">
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-luxury-gold">Vị trí dự án thực tế</span>
      </div>
      
      <style>{`
        .leaflet-container {
          filter: grayscale(0.2) contrast(1.1);
        }
        .luxury-popup .leaflet-popup-content-wrapper {
          background: white;
          color: black;
          border-radius: 12px;
          padding: 0;
        }
        .luxury-popup .leaflet-popup-tip {
          background: white;
        }
      `}</style>
    </div>
  );
};
