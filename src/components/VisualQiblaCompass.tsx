import React, { useState, useEffect, useRef } from 'react';
import { Compass, Navigation, MapPin, RefreshCw, Smartphone, CheckCircle, AlertTriangle, ChevronDown, Check, Volume2, Shield } from 'lucide-react';

interface VisualQiblaCompassProps {
  className?: string;
  standalone?: boolean;
}

interface PresetCity {
  name: string;
  country: string;
  lat: number;
  lng: number;
}

const PRESET_CITIES: PresetCity[] = [
  { name: 'Makkah', country: 'Saudi Arabia', lat: 21.4225, lng: 39.8262 },
  { name: 'Madinah', country: 'Saudi Arabia', lat: 24.5247, lng: 39.5692 },
  { name: 'Islamabad', country: 'Pakistan', lat: 33.6844, lng: 73.0479 },
  { name: 'Karachi', country: 'Pakistan', lat: 24.8607, lng: 67.0011 },
  { name: 'Lahore', country: 'Pakistan', lat: 31.5204, lng: 74.3587 },
  { name: 'Dhaka', country: 'Bangladesh', lat: 23.8103, lng: 90.4125 },
  { name: 'Delhi', country: 'India', lat: 28.6139, lng: 77.2090 },
  { name: 'Mumbai', country: 'India', lat: 19.0760, lng: 72.8777 },
  { name: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lng: 55.2708 },
  { name: 'Riyadh', country: 'Saudi Arabia', lat: 24.7136, lng: 46.6753 },
  { name: 'Cairo', country: 'Egypt', lat: 30.0444, lng: 31.2357 },
  { name: 'Istanbul', country: 'Turkey', lat: 41.0082, lng: 28.9784 },
  { name: 'Jakarta', country: 'Indonesia', lat: -6.2088, lng: 106.8456 },
  { name: 'Kuala Lumpur', country: 'Malaysia', lat: 3.1390, lng: 101.6869 },
  { name: 'London', country: 'United Kingdom', lat: 51.5074, lng: -0.1278 },
  { name: 'New York', country: 'United States', lat: 40.7128, lng: -74.0060 },
  { name: 'Chicago', country: 'United States', lat: 41.8781, lng: -87.6298 },
  { name: 'Toronto', country: 'Canada', lat: 43.6532, lng: -79.3832 },
  { name: 'Paris', country: 'France', lat: 48.8566, lng: 2.3522 },
  { name: 'Berlin', country: 'Germany', lat: 52.5200, lng: 13.4050 },
  { name: 'Sydney', country: 'Australia', lat: -33.8688, lng: 151.2093 }
];

// Exact Holy Kaaba Sanctuary Coordinates
const KAABA_LAT = 21.422487;
const KAABA_LNG = 39.826206;

export const VisualQiblaCompass: React.FC<VisualQiblaCompassProps> = ({ className = '', standalone = false }) => {
  const [userLat, setUserLat] = useState<number | null>(null);
  const [userLng, setUserLng] = useState<number | null>(null);
  const [cityName, setCityName] = useState<string>('Detecting location...');
  const [qiblaBearing, setQiblaBearing] = useState<number>(0);
  const [distanceKm, setDistanceKm] = useState<number>(0);
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [gpsLoading, setGpsLoading] = useState<boolean>(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [isCalibrated, setIsCalibrated] = useState<boolean>(false);
  const [hapticEnabled, setHapticEnabled] = useState<boolean>(true);
  const [showCityPicker, setShowCityPicker] = useState<boolean>(false);
  const [isAligned, setIsAligned] = useState<boolean>(false);
  const watchIdRef = useRef<number | null>(null);

  // Haversine Geodesic Distance
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth's mean radius in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  };

  // Forward Azimuth (Bearing) to Kaaba
  const calculateQiblaBearing = (lat: number, lng: number) => {
    const phi1 = (lat * Math.PI) / 180;
    const phi2 = (KAABA_LAT * Math.PI) / 180;
    const deltaLambda = ((KAABA_LNG - lng) * Math.PI) / 180;

    const y = Math.sin(deltaLambda) * Math.cos(phi2);
    const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);
    let theta = Math.atan2(y, x);
    theta = (theta * 180) / Math.PI;
    const bearing = (theta + 360) % 360;

    const roundedBearing = Math.round(bearing);
    setQiblaBearing(roundedBearing);
    setDistanceKm(calculateDistance(lat, lng, KAABA_LAT, KAABA_LNG));
    return roundedBearing;
  };

  // Cardinal direction label
  const getCardinalDirection = (deg: number) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    const index = Math.round(deg / 22.5) % 16;
    return directions[index];
  };

  // Acquire Geolocation
  const acquireLocation = () => {
    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported by your browser. Please select your city below.');
      fallbackToCity(PRESET_CITIES[2]); // Default Islamabad
      return;
    }

    setGpsLoading(true);
    setGpsError(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        setUserLat(latitude);
        setUserLng(longitude);
        calculateQiblaBearing(latitude, longitude);
        setCityName(`GPS: ${latitude.toFixed(3)}°, ${longitude.toFixed(3)}° (±${Math.round(accuracy)}m)`);
        setGpsLoading(false);
        setIsCalibrated(true);

        // Try reverse geocoding via free public API for friendly name
        fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10`)
          .then(res => res.json())
          .then(data => {
            if (data && data.address) {
              const city = data.address.city || data.address.town || data.address.state || data.address.country;
              const country = data.address.country;
              if (city) {
                setCityName(`${city}, ${country || ''}`);
              }
            }
          })
          .catch(() => {});
      },
      (err) => {
        setGpsLoading(false);
        let msg = 'Could not access GPS.';
        if (err.code === err.PERMISSION_DENIED) {
          msg = 'Location permission denied. Selected city fallback.';
        } else if (err.code === err.TIMEOUT) {
          msg = 'GPS request timed out. Selected city fallback.';
        }
        setGpsError(msg);
        fallbackToCity(PRESET_CITIES[2]);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const fallbackToCity = (city: PresetCity) => {
    setUserLat(city.lat);
    setUserLng(city.lng);
    calculateQiblaBearing(city.lat, city.lng);
    setCityName(`${city.name}, ${city.country}`);
    setIsCalibrated(true);
  };

  // Request Compass Sensor Orientation (iOS 13+ & Android)
  const enableDeviceOrientation = async () => {
    const orientationEvent = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };

    if (orientationEvent && typeof orientationEvent.requestPermission === 'function') {
      try {
        const response = await orientationEvent.requestPermission();
        if (response === 'granted') {
          attachOrientationListener();
        } else {
          setGpsError('Compass sensor permission denied.');
        }
      } catch (e) {
        setGpsError('Compass sensor initialization failed.');
      }
    } else {
      attachOrientationListener();
    }
  };

  const attachOrientationListener = () => {
    const handleOrientation = (e: DeviceOrientationEvent) => {
      let heading: number | null = null;
      const webkitHeading = (e as unknown as { webkitCompassHeading?: number }).webkitCompassHeading;
      if (typeof webkitHeading === 'number' && !isNaN(webkitHeading)) {
        heading = webkitHeading;
      } else if (e.alpha !== null && e.alpha !== undefined) {
        heading = 360 - e.alpha;
      }

      if (heading !== null) {
        const rounded = Math.round(heading);
        setDeviceHeading(rounded);

        // Check alignment with Kaaba (within ±3 degrees)
        const diff = Math.abs((qiblaBearing - rounded + 360) % 360);
        const aligned = diff <= 3 || diff >= 357;
        setIsAligned(aligned);

        if (aligned && hapticEnabled && navigator.vibrate) {
          navigator.vibrate(80);
        }
      }
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
  };

  useEffect(() => {
    acquireLocation();
    enableDeviceOrientation();

    return () => {
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
    };
  }, []);

  // Needle and Dial Rotations
  // If deviceHeading is available, dial rotates by -deviceHeading, Kaaba needle points to qiblaBearing
  const compassDialRotation = deviceHeading !== null ? -deviceHeading : 0;
  const needleRotation = deviceHeading !== null ? (qiblaBearing - deviceHeading + 360) % 360 : qiblaBearing;

  return (
    <div className={`bg-[#0d0d0d] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-white space-y-6 ${className}`}>
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-800">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 bg-neutral-900 border border-neutral-700 px-3 py-1 rounded-full text-xs font-bold text-white">
            <Compass className="w-3.5 h-3.5 text-white animate-spin" />
            <span className="uppercase tracking-widest text-[10px]">VISUAL GPS QIBLA COMPASS</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black uppercase tracking-wider text-white">
            Kaaba Direction Finder
          </h2>
          <p className="text-xs text-neutral-400">
            Real-time geolocation & sensor calculation towards the Holy Kaaba in Makkah (21.4225° N, 39.8262° E).
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={acquireLocation}
            disabled={gpsLoading}
            className="px-3.5 py-2 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-white text-xs font-bold uppercase tracking-wider text-white flex items-center space-x-2 transition-all cursor-pointer"
            title="Refresh GPS Coordinates"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-white ${gpsLoading ? 'animate-spin' : ''}`} />
            <span>{gpsLoading ? 'Locating...' : 'Refresh GPS'}</span>
          </button>

          <button
            onClick={() => setHapticEnabled(!hapticEnabled)}
            className={`px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider border transition-all flex items-center space-x-1.5 cursor-pointer ${
              hapticEnabled 
                ? 'bg-white text-black border-white' 
                : 'bg-neutral-900 text-neutral-400 border-neutral-800'
            }`}
            title="Toggle alignment vibration"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Vibration: {hapticEnabled ? 'ON' : 'OFF'}</span>
          </button>

          <div className="relative">
            <button
              onClick={() => setShowCityPicker(!showCityPicker)}
              className="px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-white text-xs font-bold uppercase tracking-wider text-neutral-300 flex items-center space-x-1.5 transition-all cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-white" />
              <span>Select City</span>
              <ChevronDown className="w-3 h-3" />
            </button>

            {showCityPicker && (
              <div className="absolute right-0 mt-2 w-64 bg-black border border-neutral-700 rounded-2xl shadow-2xl p-2 z-50 max-h-64 overflow-y-auto">
                <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 px-3 py-1 border-b border-neutral-800">
                  Select Your City:
                </p>
                {PRESET_CITIES.map((city) => (
                  <button
                    key={city.name}
                    onClick={() => {
                      fallbackToCity(city);
                      setShowCityPicker(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl text-xs hover:bg-neutral-900 text-neutral-200 hover:text-white flex items-center justify-between transition-colors"
                  >
                    <span>{city.name}, {city.country}</span>
                    {cityName.includes(city.name) && <Check className="w-3.5 h-3.5 text-white" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Alignment Banner Notification */}
      {isAligned && (
        <div className="p-4 rounded-2xl bg-white text-black font-black flex items-center justify-between gap-3 shadow-2xl animate-pulse">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest font-black">PERFECTLY ALIGNED WITH THE KAABA!</p>
              <p className="text-[11px] font-bold font-arabic">أنت الآن في اتجاه القبلة المباركة تماماً</p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-black text-white uppercase tracking-wider">
            FACING KAABA (0°)
          </span>
        </div>
      )}

      {/* Main Visual Compass Graphic & Metric Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Visual Dial (Left 7 Cols) */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center p-4">
          <div className="relative w-72 h-72 sm:w-88 sm:h-88 max-w-full flex items-center justify-center select-none">
            
            {/* Outer Static Frame Ring */}
            <div className="absolute inset-0 rounded-full border-4 border-neutral-800 bg-[#000000] shadow-2xl flex items-center justify-center">
              {/* Outer Minute/Degree Ticks */}
              <div className="absolute inset-2 rounded-full border border-neutral-800/80"></div>
            </div>

            {/* Rotating Compass Dial Body */}
            <div 
              className="absolute inset-4 rounded-full transition-transform duration-300 ease-out flex items-center justify-center"
              style={{ transform: `rotate(${compassDialRotation}deg)` }}
            >
              {/* Degree Markings & Sub-ticks */}
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                <div
                  key={deg}
                  className="absolute w-full h-full flex flex-col items-center justify-start pt-1"
                  style={{ transform: `rotate(${deg}deg)` }}
                >
                  <span className={`text-[10px] font-mono tracking-widest ${
                    deg === 0 ? 'text-white font-black text-xs' : 'text-neutral-500 font-bold'
                  }`}>
                    {deg === 0 ? 'N' : deg === 90 ? 'E' : deg === 180 ? 'S' : deg === 270 ? 'W' : deg}
                  </span>
                  <div className={`w-[1px] ${deg % 90 === 0 ? 'h-3 bg-white' : 'h-1.5 bg-neutral-700'}`}></div>
                </div>
              ))}

              {/* Kaaba Direction Marker on Dial Rim */}
              <div 
                className="absolute w-full h-full flex flex-col items-center justify-start pointer-events-none"
                style={{ transform: `rotate(${qiblaBearing}deg)` }}
              >
                <div className="w-7 h-7 rounded-lg bg-white text-black flex items-center justify-center font-black text-[10px] shadow-2xl border border-black transform -translate-y-2 animate-bounce">
                  كعبة
                </div>
              </div>

              {/* Inner Compass Center Rose */}
              <div className="w-24 h-24 rounded-full border border-neutral-800 bg-[#0d0d0d] flex items-center justify-center shadow-inner">
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
                  QIBLA
                </span>
              </div>
            </div>

            {/* Rotating Qibla Needle Pointer */}
            <div 
              className="absolute inset-0 flex items-center justify-center pointer-events-none transition-transform duration-300 ease-out z-20"
              style={{ transform: `rotate(${needleRotation}deg)` }}
            >
              {/* Top Needle pointing directly to Qibla */}
              <div className="relative w-8 h-36 sm:h-44 flex flex-col items-center">
                {/* Needle Arrowhead */}
                <div className="w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-b-[28px] border-b-white filter drop-shadow-[0_0_8px_rgba(255,255,255,0.7)]"></div>
                <div className="w-2 flex-1 bg-white rounded-b-full"></div>
                {/* Center Pivot Point */}
                <div className="w-5 h-5 rounded-full bg-white border-4 border-black z-30 shadow-lg"></div>
                {/* Opposite tail (South) */}
                <div className="w-1.5 h-16 bg-neutral-700 border-dashed rounded-t-full"></div>
                <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[16px] border-t-neutral-700"></div>
              </div>
            </div>

            {/* Current Top Pointer fixed reference */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
              <div className="w-3 h-3 bg-white rotate-45 transform -translate-y-1.5 shadow-md"></div>
            </div>

          </div>

          <p className="text-[11px] text-neutral-400 text-center mt-3 max-w-sm">
            Hold your device flat. Rotate until the white arrow points straight up towards the Kaaba glyph.
          </p>
        </div>

        {/* Metrics & Info Card (Right 5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          
          {/* Main Bearing Card */}
          <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-5 space-y-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400 block">
              CALCULATED QIBLA ANGLE (AZIMUTH)
            </span>
            <div className="flex items-baseline space-x-3">
              <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                {qiblaBearing}°
              </span>
              <span className="text-lg font-black uppercase text-neutral-300">
                {getCardinalDirection(qiblaBearing)}
              </span>
            </div>
            <p className="text-xs text-neutral-400">
              Clockwise angle from True Geographic North towards the Holy Kaaba.
            </p>
          </div>

          {/* Device Live Orientation Status */}
          <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-widest text-neutral-400">
                CURRENT DEVICE COMPASS HEADING
              </span>
              <span className={`w-2 h-2 rounded-full ${deviceHeading !== null ? 'bg-white' : 'bg-neutral-600'}`} />
            </div>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-black text-white">
                {deviceHeading !== null ? `${deviceHeading}°` : 'Flat / Manual Mode'}
              </span>
              {deviceHeading !== null && (
                <span className="text-xs font-bold text-neutral-400 uppercase">
                  ({getCardinalDirection(deviceHeading)})
                </span>
              )}
            </div>
            <p className="text-[11px] text-neutral-400">
              {deviceHeading !== null 
                ? 'Device orientation sensor actively tracking your rotation.' 
                : 'Click "Refresh GPS" or allow compass sensors on mobile for live rotation.'}
            </p>
          </div>

          {/* Distance to Kaaba & Location Details */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-4">
              <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400 block mb-1">
                DISTANCE TO KAABA
              </span>
              <p className="text-lg sm:text-xl font-black text-white">
                {distanceKm.toLocaleString()} km
              </p>
              <p className="text-[10px] text-neutral-500 font-mono">
                ≈ {Math.round(distanceKm * 0.621371).toLocaleString()} miles
              </p>
            </div>

            <div className="bg-[#141414] border border-neutral-800 rounded-2xl p-4">
              <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400 block mb-1">
                ACTIVE LOCATION
              </span>
              <p className="text-xs font-black text-white truncate" title={cityName}>
                {cityName}
              </p>
              <p className="text-[10px] text-neutral-500 mt-1 font-mono">
                {userLat ? `${userLat.toFixed(2)}°N, ${userLng ? userLng.toFixed(2) : 0}°E` : 'Pending GPS'}
              </p>
            </div>
          </div>

          {/* Quick Notice */}
          <div className="p-3.5 rounded-xl bg-black border border-neutral-800 text-[11px] text-neutral-400 flex items-start space-x-2.5">
            <Shield className="w-4 h-4 text-white shrink-0 mt-0.5" />
            <span>
              All calculations use the Great-Circle Haversine & Forward Azimuth geodesic formulas to the Holy Kaaba in Makkah.
            </span>
          </div>

        </div>

      </div>

    </div>
  );
};
