import React, { useState, useEffect } from 'react';
import { Bus } from '../types';
import { getBuses, updateBusLocation } from '../services/storageService';
import { MapPin, Navigation, Clock, CheckCircle, AlertCircle, User } from 'lucide-react';

export const DriverDashboard: React.FC = () => {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [selectedBusId, setSelectedBusId] = useState<string>('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [lastUpdateStatus, setLastUpdateStatus] = useState<{success: boolean, msg: string} | null>(null);

  useEffect(() => {
    setBuses(getBuses());
  }, []);

  const handleUpdateLocation = () => {
    if (!selectedBusId) return;

    setIsUpdating(true);
    setLastUpdateStatus(null);

    if (!navigator.geolocation) {
      setLastUpdateStatus({ success: false, msg: "Geolocation is not supported by your browser." });
      setIsUpdating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        const timestamp = Date.now();
        
        updateBusLocation(selectedBusId, { latitude, longitude, timestamp });
        
        // Simulating a network delay for better UX feel
        setTimeout(() => {
          setIsUpdating(false);
          setLastUpdateStatus({ success: true, msg: `Location updated at ${new Date(timestamp).toLocaleTimeString()}` });
          // Refresh local bus state
          setBuses(getBuses());
        }, 800);
      },
      (error) => {
        setIsUpdating(false);
        let errorMsg = "Unable to retrieve location.";
        if (error.code === error.PERMISSION_DENIED) errorMsg = "Location permission denied.";
        setLastUpdateStatus({ success: false, msg: errorMsg });
      }
    );
  };

  const selectedBus = buses.find(b => b.id === selectedBusId);

  return (
    <div className="max-w-md mx-auto p-6 space-y-6">
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <Navigation className="w-5 h-5 text-violet-600" />
          Driver Control Panel
        </h2>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Select Your Bus</label>
            <select 
              value={selectedBusId}
              onChange={(e) => {
                setSelectedBusId(e.target.value);
                setLastUpdateStatus(null);
              }}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none transition-all bg-gray-50"
            >
              <option value="" disabled>-- Choose Bus Route --</option>
              {buses.map(bus => (
                <option key={bus.id} value={bus.id}>
                  {bus.name} ({bus.route})
                </option>
              ))}
            </select>
          </div>

          {selectedBus && (
             <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-3 border border-gray-200">
                <div className="bg-gray-200 p-2 rounded-full">
                  <User className="w-4 h-4 text-gray-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Welcome, Driver</p>
                  <p className="text-sm font-bold text-gray-800">{selectedBus.driver.name}</p>
                </div>
             </div>
          )}

          {selectedBusId && (
            <div className="pt-4">
              <button
                onClick={handleUpdateLocation}
                disabled={isUpdating}
                className={`
                  w-full py-4 px-6 rounded-xl font-bold text-lg shadow-lg transform transition-all active:scale-95
                  flex items-center justify-center gap-3
                  ${isUpdating 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-green-600 hover:bg-green-700 text-white shadow-green-200'
                  }
                `}
              >
                {isUpdating ? (
                  <span className="animate-pulse">Acquiring Satellites...</span>
                ) : (
                  <>
                    <MapPin className="w-6 h-6" />
                    UPDATE CURRENT LOCATION
                  </>
                )}
              </button>
              <p className="text-center text-xs text-gray-500 mt-3">
                Click this button to edit/update location to current spot.
              </p>
            </div>
          )}
        </div>
      </div>

      {lastUpdateStatus && (
        <div className={`p-4 rounded-lg flex items-start gap-3 ${lastUpdateStatus.success ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
          {lastUpdateStatus.success ? <CheckCircle className="w-5 h-5 mt-0.5" /> : <AlertCircle className="w-5 h-5 mt-0.5" />}
          <div>
            <h3 className="font-semibold">{lastUpdateStatus.success ? "Success" : "Error"}</h3>
            <p className="text-sm">{lastUpdateStatus.msg}</p>
          </div>
        </div>
      )}

      {selectedBus?.lastLocation && (
        <div className="bg-violet-50 p-4 rounded-lg border border-violet-100">
          <h3 className="text-sm font-semibold text-violet-800 mb-2 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Last System Record
          </h3>
          <p className="text-sm text-violet-700">
            Lat: {selectedBus.lastLocation.latitude.toFixed(6)}<br/>
            Lng: {selectedBus.lastLocation.longitude.toFixed(6)}<br/>
            Time: {new Date(selectedBus.lastLocation.timestamp).toLocaleTimeString()}
          </p>
        </div>
      )}
    </div>
  );
};
