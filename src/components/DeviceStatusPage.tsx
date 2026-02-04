'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { Wifi, WifiOff, Download } from 'lucide-react';

interface DeviceStatusPageProps {
  onNavigate: (page: string) => void;
}

interface Device {
  no: number;
  name: string;
  power: number;
  isOnline: boolean;
}

export default function DeviceStatusPage({ onNavigate }: DeviceStatusPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Mock device data
  const [devices] = useState<Device[]>([
    { no: 1, name: 'fewfyz', power: 12, isOnline: true },
    { no: 2, name: 'friendfriend', power: 0, isOnline: false },
  ]);

  // Calculate statistics
  const totalDevices = devices.length;
  const onlineDevices = devices.filter(d => d.isOnline).length;
  const offlineDevices = devices.filter(d => !d.isOnline).length;

  return (
    <div className="h-screen w-full bg-gradient-to-br from-[#e8f4f4] to-[#d4ebeb] p-2 sm:p-3 lg:p-4 xl:p-5 flex flex-col lg:flex-row overflow-hidden">
      {/* Mobile Menu Button */}
      <button 
        className="lg:hidden fixed top-3 left-3 z-50 bg-white/80 backdrop-blur-xl text-gray-800 p-2.5 sm:p-3 rounded-xl sm:rounded-2xl shadow-lg 
          border border-white/20 transition-all duration-200 active:scale-95"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        aria-label={sidebarOpen ? 'Close menu' : 'Open menu'}
      >
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={sidebarOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>

      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:relative z-40 transition-transform duration-300 ease-out`}>
        <Sidebar activeItem="device-status" onItemClick={(item) => { onNavigate(item); setSidebarOpen(false); }} />
      </aside>
      
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-30 lg:hidden animate-fade-in" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Main Content */}
      <main className="flex-1 lg:ml-3 xl:ml-4 flex flex-col min-h-0 mt-14 sm:mt-16 lg:mt-0">
        {/* Header with Status Cards */}
        <div className="glass-card p-4 sm:p-5 lg:p-6 mb-3 sm:mb-4 lg:mb-5 animate-fade-in">
          <div className="flex flex-wrap gap-4 sm:gap-6 lg:gap-8 justify-center items-center">
            {/* Device Count */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-indigo-100 rounded-xl flex items-center justify-center mb-2">
                <Download className="w-6 h-6 sm:w-7 sm:h-7 text-indigo-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-gray-800 tabular-nums">{totalDevices}</div>
              <button className="mt-1 px-3 py-1 bg-indigo-500 text-white text-xs sm:text-sm rounded-lg font-medium hover:bg-indigo-600 transition-colors">
                Device
              </button>
            </div>

            {/* Online Devices */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-green-100 rounded-xl flex items-center justify-center mb-2">
                <Wifi className="w-6 h-6 sm:w-7 sm:h-7 text-green-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-green-600 tabular-nums">{onlineDevices}</div>
              <button className="mt-1 px-3 py-1 bg-green-500 text-white text-xs sm:text-sm rounded-lg font-medium hover:bg-green-600 transition-colors">
                On-line
              </button>
            </div>

            {/* Offline Devices */}
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-red-100 rounded-xl flex items-center justify-center mb-2">
                <WifiOff className="w-6 h-6 sm:w-7 sm:h-7 text-red-600" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-red-600 tabular-nums">{offlineDevices}</div>
              <button className="mt-1 px-3 py-1 bg-red-500 text-white text-xs sm:text-sm rounded-lg font-medium hover:bg-red-600 transition-colors">
                Off-line
              </button>
            </div>
          </div>
        </div>

        {/* Device Status Table */}
        <div className="flex-1 overflow-hidden flex flex-col">
          <div className="glass-card p-4 sm:p-5 lg:p-6 flex-1 flex flex-col overflow-hidden animate-fade-in" style={{ animationDelay: '100ms' }}>
            {/* Status Indicator */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm sm:text-base font-semibold text-gray-700">Status:</span>
              <input 
                type="text" 
                value="Online" 
                readOnly
                className="px-3 py-1 border border-gray-300 rounded-lg text-sm font-medium text-gray-800 bg-white"
              />
            </div>

            {/* Table Container */}
            <div className="flex-1 overflow-auto border-2 border-gray-800 rounded-lg">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-800">
                    <th className="px-4 py-3 text-left text-sm sm:text-base font-bold text-gray-800 border-r border-gray-800">No.</th>
                    <th className="px-4 py-3 text-left text-sm sm:text-base font-bold text-gray-800 border-r border-gray-800">Name</th>
                    <th className="px-4 py-3 text-left text-sm sm:text-base font-bold text-gray-800 border-r border-gray-800">Power</th>
                    <th className="px-4 py-3 text-center text-sm sm:text-base font-bold text-gray-800 border-r border-gray-800">Operate</th>
                    <th className="px-4 py-3 text-center text-sm sm:text-base font-bold text-gray-800">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {devices.map((device, index) => (
                    <tr 
                      key={device.no} 
                      className={`border-b border-gray-800 hover:bg-gray-50 transition-colors ${
                        index === devices.length - 1 ? 'border-b-0' : ''
                      }`}
                    >
                      <td className="px-4 py-4 text-sm sm:text-base text-gray-800 border-r border-gray-800">{device.no}</td>
                      <td className="px-4 py-4 text-sm sm:text-base text-gray-800 border-r border-gray-800">{device.name}</td>
                      <td className="px-4 py-4 text-sm sm:text-base text-gray-800 border-r border-gray-800 tabular-nums">{device.power}</td>
                      <td className="px-4 py-4 text-center border-r border-gray-800">
                        <button 
                          className="inline-flex items-center justify-center w-8 h-8 bg-gray-800 hover:bg-gray-700 rounded-full transition-colors"
                          aria-label="Operate device"
                        >
                          <div className="w-0 h-0 border-l-[6px] border-l-white border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent ml-0.5"></div>
                        </button>
                        <div className="text-xs text-gray-600 mt-1">Using</div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <div className="flex flex-col items-center gap-1">
                          {device.isOnline ? (
                            <>
                              <Wifi className="w-6 h-6 text-green-500" />
                              <span className="text-sm font-semibold text-green-600">Online</span>
                            </>
                          ) : (
                            <>
                              <WifiOff className="w-6 h-6 text-red-500" />
                              <span className="text-sm font-semibold text-red-600">Offline</span>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {/* Empty rows for consistent table appearance */}
                  {[...Array(Math.max(0, 5 - devices.length))].map((_, index) => (
                    <tr key={`empty-${index}`} className="border-b border-gray-800">
                      <td className="px-4 py-4 border-r border-gray-800">&nbsp;</td>
                      <td className="px-4 py-4 border-r border-gray-800">&nbsp;</td>
                      <td className="px-4 py-4 border-r border-gray-800">&nbsp;</td>
                      <td className="px-4 py-4 border-r border-gray-800">&nbsp;</td>
                      <td className="px-4 py-4">&nbsp;</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
