import React, { useState, useEffect } from 'react';
import { Compass, Navigation, MapPin, RefreshCw, Smartphone, AlertCircle, CheckCircle } from 'lucide-react';

export const QiblaCompassTool: React.FC = () => {
  const [lat, setLat] = useState<number | null>(null);
  const [lng, setLng] = useState<number | null>(null);
  const [locationName, setLocationName] = useState<string>('Makkah (Default)');
  const [qiblaBearing, setQiblaBearing] = useState<number>(0);
  const [distanceToKaaba, setDistanceToKaaba] = useState<number>(0);
  const [deviceHeading, setDeviceHeading] = useState<number | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('Click below to get accurate GPS location and Qibla bearing.');
  const [isLocating, setIsLocating] = useState<boolean>(false);
  const [sensorActive, setSensorActive] = useState<boolean>(false);

  // Kaaba Coordinates
  const KAABA_LAT = 21.4225;
  const KAABA_LNG = 39.8262;

  // Haversine distance formula (in km)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
  };

  // Calculate Qibla bearing
  const calculateQibla = (latitude: number, longitude: number) => {
    const phi1 = (latitude * Math.PI) / 180;
    const phi2 = (KAABA_LAT * Math.PI) / 180;
    const deltaLambda = ((KAABA_LNG - longitude) * Math.PI) / 180;

    const y = Math.sin(deltaLambda) * Math.cos(phi2);
    const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);
    let theta = Math.atan2(y, x);
    theta = (theta * 180) / Math.PI;
    const bearing = (theta + 360) % 360;

    setQiblaBearing(Math.round(bearing));
    const dist = calculateDistance(latitude, longitude, KAABA_LAT, KAABA_LNG);
    setDistanceToKaaba(dist);
  };

  // Get GPS Location via Geolocation API
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setStatusMessage('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setStatusMessage('Acquiring high-accuracy GPS coordinates...');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const currentLat = position.coords.latitude;
        const currentLng = position.coords.longitude;
        setLat(currentLat);
        setLng(currentLng);
        calculateQibla(currentLat, currentLng);
        setLocationName(`Lat: ${currentLat.toFixed(4)}°, Lng: ${currentLng.toFixed(4)}°`);
        setStatusMessage('Location acquired successfully! Qibla bearing calculated.');
        setIsLocating(false);
      },
      (error) => {
        setIsLocating(false);
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setStatusMessage('Location permission denied. Using default Makkah coordinates.');
            break;
          case error.POSITION_UNAVAILABLE:
            setStatusMessage('Location information unavailable. Using default Makkah coordinates.');
            break;
          case error.TIMEOUT:
            setStatusMessage('Location request timed out. Using default Makkah coordinates.');
            break;
          default:
            setStatusMessage('An unknown error occurred locating position.');
            break;
        }
        // Fallback to Makkah
        setLat(KAABA_LAT);
        setLng(KAABA_LNG);
        calculateQibla(KAABA_LAT, KAABA_LNG);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  // Request Device Orientation (Compass heading for mobile)
  const handleEnableCompass = async () => {
    // Check if DeviceOrientationEvent exists and needs permission (iOS 13+)
    const orientationEvent = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<'granted' | 'denied'>;
    };

    if (orientationEvent && typeof orientationEvent.requestPermission === 'function') {
      try {
        const response = await orientationEvent.requestPermission();
        if (response === 'granted') {
          setupOrientationListener();
          setSensorActive(true);
        } else {
          setStatusMessage('Compass permission denied by user.');
        }
      } catch {
        setStatusMessage('Error requesting compass permission.');
      }
    } else {
      // Non-iOS or older browsers
      setupOrientationListener();
      setSensorActive(true);
    }
  };

  const setupOrientationListener = () => {
    const handleOrientation = (event: DeviceOrientationEvent) => {
      // alpha is compass heading on mobile devices (iOS / Android)
      const alpha = (event as unknown as { alpha?: number }).alpha;
      const absolute = (event as unknown as { absolute?: boolean }).absolute;

      if (alpha !== null && alpha !== undefined) {
        // If absolute is true or iOSwebkitCompassHeading
        const webkitHeading = (event as unknown as { webkitCompassHeading?: number }).webkitCompassHeading;
        const heading = webkitHeading !== undefined ? webkitHeading : (360 - alpha);
        setDeviceHeading(Math.round(heading));
        setStatusMessage(absolute ? 'Live compass active (Absolute).' : 'Live compass active.');
      }
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
  };

  useEffect(() => {
    // Initial default calc
    setLat(KAABA_LAT);
    setLng(KAABA_LNG);
    calculateQibla(KAABA_LAT, KAABA_LNG);
  }, []);

  // Relative rotation for compass needle
  // If we have deviceHeading, rotate relative to phone heading; otherwise point north to qiblaBearing
  const needleRotation = deviceHeading !== null ? (qiblaBearing - deviceHeading + 360) % 360 : qiblaBearing;

  return (
    <div className="bg-white border border-emerald-100 rounded-3xl p-6 sm:p-8 shadow-xl space-y-8">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold border border-emerald-200">
            <Compass className="w-4 h-4 text-emerald-600 animate-spin" />
            <span>Precise Qibla Direction Finder</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Live Qibla Compass & GPS Locator</h2>
          <p className="text-sm text-slate-600">
            Determine the exact direction of the Holy Kaaba from your current location for daily Salat.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={handleGetLocation}
            disabled={isLocating}
            className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 flex items-center space-x-2 transition"
          >
            {isLocating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
            <span>{isLocating ? 'Detecting GPS...' : 'Detect My GPS Location'}</span>
          </button>

          {!sensorActive && (
            <button
              onClick={handleEnableCompass}
              className="px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-md flex items-center space-x-2 transition"
            >
              <Smartphone className="w-4 h-4" />
              <span>Enable Phone Compass</span>
            </button>
          )}
        </div>
      </div>

      {/* Status bar */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center space-x-3 text-xs text-slate-700">
        <AlertCircle className="w-5 h-5 text-emerald-600 shrink-0" />
        <div>
          <span className="font-semibold text-slate-900">Status: </span>
          <span>{statusMessage}</span>
        </div>
      </div>

      {/* Compass and Details Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        
        {/* Visual Compass Dial */}
        <div className="flex flex-col items-center justify-center space-y-4 bg-slate-900 p-8 rounded-3xl shadow-inner border border-amber-500/30">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-slate-950 border-4 border-amber-500/60 shadow-2xl flex items-center justify-center">
            
            {/* Cardinal points */}
            <span className="absolute top-3 text-xs font-bold text-amber-400">N (0°)</span>
            <span className="absolute bottom-3 text-xs font-bold text-slate-400">S (180°)</span>
            <span className="absolute left-3 text-xs font-bold text-slate-400">W (270°)</span>
            <span className="absolute right-3 text-xs font-bold text-slate-400">E (90°)</span>

            {/* Degree ticks ring */}
            <div className="absolute inset-4 rounded-full border border-dashed border-zinc-700 pointer-events-none"></div>

            {/* Rotating Qibla Direction Needle */}
            <div
              className="absolute w-2 h-44 transition-transform duration-500 ease-out flex flex-col items-center pointer-events-none"
              style={{ transform: `rotate(${needleRotation}deg)` }}
            >
              {/* Kaaba indicator head */}
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-white shadow-xl flex items-center justify-center -top-3 absolute">
                <span className="text-[10px]">🕋</span>
              </div>
              <div className="w-1.5 h-36 bg-gradient-to-t from-emerald-600 via-emerald-400 to-amber-400 rounded-full"></div>
            </div>

            {/* Center Hub */}
            <div className="absolute z-10 w-20 h-20 rounded-full bg-slate-900 border-2 border-amber-400 flex flex-col items-center justify-center shadow-lg">
              <span className="text-xl font-extrabold text-amber-300">{qiblaBearing}°</span>
              <span className="text-[9px] text-slate-300 uppercase tracking-widest">Qibla</span>
            </div>
          </div>

          <div className="text-center space-y-1">
            <p className="text-xs text-amber-300 font-semibold">
              {deviceHeading !== null ? `Phone Heading: ${deviceHeading}°` : 'Align phone towards the needle indicator'}
            </p>
            <p className="text-[11px] text-slate-400">
              Kaaba Direction: <strong className="text-white">{qiblaBearing}°</strong> from North
            </p>
          </div>
        </div>

        {/* Location & Calculation Stats */}
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-1">
              <span className="text-xs text-slate-500">Target Destination</span>
              <h4 className="text-base font-bold text-slate-900">Al-Masjid an-Nabawi / Kaaba</h4>
              <p className="text-xs text-emerald-700 font-medium">Makkah Al-Mukarramah, KSA</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-1">
              <span className="text-xs text-slate-500">Distance to Kaaba</span>
              <h4 className="text-base font-bold text-slate-900">{distanceToKaaba.toLocaleString()} km</h4>
              <p className="text-xs text-emerald-700 font-medium">Great-circle distance</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-1">
              <span className="text-xs text-slate-500">GPS Coordinates</span>
              <h4 className="text-sm font-bold text-slate-900 truncate">{locationName}</h4>
              <p className="text-xs text-emerald-700 font-medium">High Precision Geolocation</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl space-y-1">
              <span className="text-xs text-slate-500">Compass Sensor</span>
              <h4 className="text-sm font-bold text-slate-900">{sensorActive ? 'Active & Calibrated' : 'Stationary Bearing'}</h4>
              <p className="text-xs text-emerald-700 font-medium">Device Orientation API</p>
            </div>
          </div>

          <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-2xl space-y-2">
            <div className="flex items-center space-x-2 text-emerald-900 font-bold text-sm">
              <CheckCircle className="w-4 h-4 text-emerald-600" />
              <span>How to orient for Salat:</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">
              Hold your mobile phone flat in your palm. Rotate your body until the golden Kaaba needle points straight towards the top of your screen (0°). You are now facing directly towards the Qibla for your prayers.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
