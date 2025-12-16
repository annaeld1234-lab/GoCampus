import React, { useState } from 'react';
import { UserRole } from './types';
import { Header } from './components/Header';
import { DriverDashboard } from './components/DriverDashboard';
import { StudentDashboard } from './components/StudentDashboard';
import { Smartphone, GraduationCap, MapPin } from 'lucide-react';

const App: React.FC = () => {
  // Simple state to track which view to show: None (Landing), Driver, or Student
  const [currentRole, setCurrentRole] = useState<UserRole>(UserRole.NONE);

  const handleBackToHome = () => {
    setCurrentRole(UserRole.NONE);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header showBackButton={currentRole !== UserRole.NONE} onBack={handleBackToHome} />

      <main className="flex-1">
        {/* State 1: Landing Page - Select Role */}
        {currentRole === UserRole.NONE && (
          <div className="max-w-4xl mx-auto px-6 py-12 text-center">
            <div className="mb-10">
              <div className="w-20 h-20 bg-violet-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-10 h-10 text-violet-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Welcome to CampusConnect</h2>
              <p className="text-gray-600 max-w-lg mx-auto">
                Real-time college bus tracking made simple. Select your role to continue.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {/* Driver Card */}
              <button 
                onClick={() => setCurrentRole(UserRole.DRIVER)}
                className="group relative bg-white p-8 rounded-2xl shadow-sm border-2 border-transparent hover:border-violet-500 transition-all duration-300 text-left hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-violet-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-violet-600 transition-colors">
                  <Smartphone className="w-6 h-6 text-violet-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">I am a Driver</h3>
                <p className="text-gray-500 text-sm">
                  Update your bus location and schedule status.
                </p>
              </button>

              {/* Student Card */}
              <button 
                onClick={() => setCurrentRole(UserRole.STUDENT)}
                className="group relative bg-white p-8 rounded-2xl shadow-sm border-2 border-transparent hover:border-emerald-500 transition-all duration-300 text-left hover:shadow-lg"
              >
                <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                  <GraduationCap className="w-6 h-6 text-emerald-600 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">I am a Student</h3>
                <p className="text-gray-500 text-sm">
                  Track buses and check arrival times.
                </p>
              </button>
            </div>
            
            <div className="mt-12 text-sm text-gray-400">
              Version 1.3 (Public Access)
            </div>
          </div>
        )}

        {/* State 2: Dashboards */}
        {currentRole === UserRole.DRIVER && <DriverDashboard />}
        {currentRole === UserRole.STUDENT && <StudentDashboard />}
      </main>
    </div>
  );
};

export default App;
