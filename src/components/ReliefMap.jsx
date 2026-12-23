import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import useContentData from '../hooks/useContentData';

const extent = [[31.479, 78.195], [31.575, 78.316]];
const overview = [[31.511, 78.227], [31.546, 78.274]];
const labels = [
  ['Kalpa', 31.5332, 78.2498], ['Roghi', 31.51306, 78.22998],
  ['Reckong Peo', 31.54214, 78.27082], ['Kothi', 31.5525, 78.26579],
  ['Barang', 31.51104, 78.26515], ['Powari', 31.554, 78.2825],
  ['Shongtong', 31.52066, 78.27125], ['Duni', 31.55451, 78.26034],
];

function drawLand(map, data) {
  const paint = { interactive: false, stroke: false, fillOpacity: 0.47 };
  const layer = L.layerGroup().addTo(map);
  for (const polygon of data.wood) L.polygon(polygon, { ...paint, fillColor: '#799b7b' }).addTo(layer);
  L.polygon(data.building, { ...paint, fillColor: '#806b52' }).addTo(layer);
  const line = (points, color, weight, dashArray) =>
    L.polyline(points, { interactive: false, color, weight, dashArray }).addTo(layer);
  line(data.river, '#66a1ac', 6);
  line(data.water, '#81b2bc', 1.5);
  line(data.trail, '#938874', 1.25, '4 5');
  line(data.street, '#faf8ef', 2);
  line(data.road, '#ada188', 5);
  line(data.road, '#fffaf1', 3);
  for (const [name, lat, lng] of labels) {
    const icon = L.divIcon({ className: 'town-label', html: name, iconSize: [126, 20], iconAnchor: name === 'Kalpa' ? [108, 10] : [63, -19] });
    L.marker([lat, lng], { icon, interactive: false, keyboard: false, zIndexOffset: -1500 }).addTo(layer);
  }
  return layer;
}

function resetView(map, items) {
  const bounds = items?.[0]?.bookingUrl ? items.map(item => item.coords) : overview;
  map.fitBounds(bounds, { padding: [42, 52], animate: false });
}

// Keep close pairs legible in the overview. At street scale the offsets vanish.
function separatePins(map, pins) {
  const points = pins.map(pin => map.latLngToLayerPoint(pin.getLatLng()));
  pins.forEach((pin, i) => {
    const pt = points[i];
    const near = points.find(p => p !== pt && pt.distanceTo(p) < 36);
    const shift = near ? pt.subtract(near).multiplyBy((36 / Math.max(pt.distanceTo(near), 1) - 1) / 2) : L.point(0, 0);
    pin.getElement().style.translate = shift.x + 'px ' + shift.y + 'px';
  });
}

export default function ReliefMap({ items, active, onChange, view }) {
  const canvas = useRef(null);
  const instance = useRef(null);
  const { data, error } = useContentData('/map/kalpa.json', null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const map = L.map(canvas.current, {
      scrollWheelZoom: false, maxBounds: extent, minZoom: 13, maxZoom: 17,
      zoomSnap: 0.25, preferCanvas: true, zoomAnimation: false, fadeAnimation: false,
      attributionControl: false, dragging: true, boxZoom: false,
    });
    instance.current = map;
    resetView(map);
    const attribution = L.control.attribution({ prefix: false }).addTo(map);
    attribution.addAttribution('<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a> · <a href="https://registry.opendata.aws/terrain-tiles/">Mapzen</a>');
    L.imageOverlay('/map/relief.jpg', extent, { className: 'land-relief' })
      .on('error', () => setFailed(true)).addTo(map);
    const observer = new ResizeObserver(() => map.invalidateSize({ pan: false }));
    observer.observe(canvas.current);
    return () => {
      observer.disconnect();
      map.remove();
      instance.current = null;
    };
  }, []);

  useEffect(() => {
    if (!data) return;
    const group = drawLand(instance.current, data);
    return () => group.remove();
  }, [data]);

  useEffect(() => {
    const map = instance.current;
    const group = L.layerGroup().addTo(map);
    const pins = items.map(({ title, id, coords }, i) => {
      const selected = id === active.id;
      const icon = L.divIcon({ html: '0' + (i + 1), className: 'atlas-pin' + (selected ? ' chosen' : ''), iconSize: [32, 32] });
      const pin = L.marker(coords, { icon, title, zIndexOffset: selected ? 900 : 0 })
        .on('click', () => onChange({ id })).addTo(group);
      const button = pin.getElement();
      button.setAttribute('aria-label', title);
      button.setAttribute('aria-pressed', String(selected));
      button.addEventListener('keydown', event => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        event.stopPropagation();
        onChange({ id });
        requestAnimationFrame(() => map.getContainer().querySelector('.chosen')?.focus({ preventScroll: true }));
      });
      return pin;
    });
    if (view.id === active.id) map.setView(active.coords, 16.75, { animate: false });
    else resetView(map, items);
    const layout = () => separatePins(map, pins);
    layout();
    map.on('zoomend', layout);
    return () => {
      map.off('zoomend', layout);
      group.remove();
    };
  }, [active, items, onChange, view]);

  return (
    <>
      <div ref={canvas} role="region" aria-label="Interactive map of Kalpa and nearby villages" className="valley-map"/>
      <button className="recenter" onClick={() => resetView(instance.current, items)}>Show all</button>
      {(error || failed) && <p className="map-error" role="status">Part of the map could not load. Use Google Maps for the selected place.</p>}
    </>
  );
}
