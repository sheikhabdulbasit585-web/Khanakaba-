import React, { useState, useEffect } from 'react';
import { MapPin, Navigation, Compass, CheckCircle, AlertTriangle, RefreshCw } from 'lucide-react';

export const LiveLocationTracker: React.FC = () => {
  const [permissionStatus, setPermissionStatus] = useState<PermissionState | 'prompt' | 'unsupported'>('prompt');
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [locationName, setLocationName] = useState<string>('Detecting location...');
  const [qiblaBearing, setQiblaBearing] = useState<number>(293); // Default Makkah bearing from Riyadh/general
  const [distance, setDistance] = useState<number>(0);
  const [isTracking, setIsTracking] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const KAABA_LAT = 21.4225;
  const KAABA_LNG = 39.8262;

  const calculateQiblaAndDistance = (lat: number, lng: number) => {
    // Qibla bearing formula
    const phi1 = (lat * Math.PI) / 180;
    const phi2 = (KAABA_LAT * Math.PI) / 180;
    const deltaLambda = ((KAABA_LNG - lng) * Math.PI) / 180;

    const y = Math.sin(deltaLambda) * Math.cos(phi2);
    const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);
    let theta = Math.atan2(y, x);
    theta = (theta * 180) / Math.PI;
    const bearing = Math.round((theta + 360) % 360);
    setQiblaBearing(bearing);

    // Haversine distance
    const R = 6371;
    const dLat = (KAABA_LAT - lat) * (Math.PI / 180);
    const dLon = (KAABA_LNG - lng) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat * (Math.PI / 180)) * Math.cos(KAABA_LAT * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    setDistance(Math.round(R * c));
  };

  const requestLiveLocation = () => {
    if (!navigator.geolocation) {
      setPermissionStatus('unsupported');
      setErrorMsg('Geolocation is not supported by your browser.');
      return;
    }

    setIsTracking(true);
    setErrorMsg(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setCoords({ lat, lng });
        setPermissionStatus('granted');
        calculateQiblaAndDistance(lat, lng);
        setLocationName(`Lat: ${lat.toFixed(4)}°, Lng: ${lng.toFixed(4)}°`);
        setIsTracking(false);
      },
      (error) => {
        setIsTracking(false);
        setPermissionStatus('denied');
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setErrorMsg('Location permission was denied. Please enable location access in your browser settings.');
            break;
          case error.POSITION_UNAVAILABLE:
            setErrorMsg('Location information is currently unavailable.');
            break;
          case error.TIMEOUT:
            setErrorMsg('Location request timed out.');
            break;
          default:
            setErrorMsg('An unknown error occurred while acquiring live location.');
            break;
        }
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  };

  useEffect(() => {
    // Check permission status if Permissions API is available
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' as PermissionName }).then((result) => {
        setPermissionStatus(result.state);
        if (result.state === 'granted') {
          requestLiveLocation();
        }
        result.onchange = () => {
          setPermissionStatus(result.state);
        };
      }).catch(() => {
        // Fallback
      });
    }
  }, []);

  return (
    <div className="bg-white border border-emerald-200 rounded-3xl p-6 shadow-xl space-y-6">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-3 rounded-2xl bg-emerald-600 text-white shadow-md">
            <MapPin className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">Mobile & Browser GPS</span>
            <h3 className="text-xl font-extrabold text-slate-900">Live Location & Qibla Orientation</h3>
          </div>
        </div>

        <button
          onClick={requestLiveLocation}
          disabled={isTracking}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 flex items-center space-x-2 transition"
        >
          {isTracking ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
          <span>{isTracking ? 'Acquiring GPS...' : 'Enable Live Location'}</span>
        </button>
      </div>

      {errorMsg && (
        <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl flex items-center space-x-3 text-xs text-rose-800">
          <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {permissionStatus === 'granted' && coords ? (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-1">
            <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Live Coordinates</span>
            <p className="text-sm font-bold text-slate-900 truncate">{locationName}</p>
            <p className="text-[10px] text-emerald-700 font-medium flex items-center space-x-1">
              <CheckCircle className="w-3 h-3 text-emerald-600" />
              <span>Permission Granted</span>
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-1">
            <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Qibla Bearing</span>
            <p className="text-lg font-extrabold text-emerald-700">{qiblaBearing}° <span className="text-xs font-normal text-slate-600">from North</span></p>
            <p className="text-[10px] text-slate-500">Direction to Holy Kaaba</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-2xl space-y-1">
            <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold">Distance to Kaaba</span>
            <p className="text-lg font-extrabold text-amber-600">{distance.toLocaleString()} km</p>
            <p className="text-[10px] text-slate-500">Great-circle distance</p>
          </div>
        </div>
      ) : (
        <div className="bg-slate-50 border border-slate-200 p-6 rounded-2xl text-center space-y-3">
          <Compass className="w-8 h-8 text-emerald-600 mx-auto animate-pulse" />
          <h4 className="text-sm font-bold text-slate-900">Live Location Permission Not Active</h4>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Click the <strong className="text-emerald-700">"Enable Live Location"</strong> button above and allow browser location access when prompted to automatically calibrate Qibla direction and prayer timings for your exact mobile or desktop location.
          </p>
        </div>
      )}
    </div>
  );
};
