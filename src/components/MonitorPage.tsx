'use client';

import React, { useState } from 'react';
import Sidebar from '@/components/Sidebar';
import { Lightbulb, DoorOpen, Droplets, Thermometer, Plus, Minus, Wind, Flame } from 'lucide-react';

interface MonitorPageProps {
  onNavigate: (page: string) => void;
}

type TabId = 'NO.1' | 'NO.2' | 'NO.3' | 'NO.4' | 'NO.5' | 'NO.6';

export default function MonitorPage({ onNavigate }: MonitorPageProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabId>('NO.2');
  const [lightOn, setLightOn] = useState(false);
  const [doorOn, setDoorOn] = useState(true);
  const [dehumidifierOn, setDehumidifierOn] = useState(true);
  const [humidity, setHumidity] = useState(40);
  const [heaterOn, setHeaterOn] = useState(true);
  const [temperature, setTemperature] = useState(25);

  const tabs: TabId[] = ['NO.1', 'NO.2', 'NO.3', 'NO.4', 'NO.5', 'NO.6'];

  const chartData = [
    { day: 'Mon', temp: 300, wet: 200 },
    { day: 'Tu', temp: 350, wet: 280 },
    { day: 'Wed', temp: 340, wet: 320 },
    { day: 'Th', temp: 280, wet: 260 },
    { day: 'Fri', temp: 500, wet: 420 },
    { day: 'Sat', temp: 550, wet: 480 },
    { day: 'Sun', temp: 480, wet: 400 },
  ];

  const equipmentData = [
    { date: '03.24', temp: 45, wet: 50, door: 25 },
    { date: '03.25', temp: 50, wet: 55, door: 30 },
    { date: '03.26', temp: 55, wet: 52, door: 28 },
    { date: '03.27', temp: 52, wet: 58, door: 35 },
    { date: '03.31', temp: 60, wet: 62, door: 38 },
  ];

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
        <Sidebar 
          activeItem="monitor" 
          onItemClick={(item) => { 
            onNavigate(item); 
            setSidebarOpen(false); 
          }} 
        />
      </aside>
      
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-30 lg:hidden animate-fade-in" 
          onClick={() => setSidebarOpen(false)}
        />
      )}
      
      {/* Main Content */}
      <main className="flex-1 lg:ml-3 xl:ml-4 flex flex-col min-h-0 mt-14 sm:mt-16 lg:mt-0 overflow-hidden">
        {/* Tab Navigation */}
        <div className="glass-card p-3 mb-3 flex items-center justify-between">
          <div className="flex gap-2 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all whitespace-nowrap ${
                  activeTab === tab
                    ? 'bg-[#00b4b4] text-white shadow-lg'
                    : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button className="ml-4 w-10 h-10 bg-white rounded-lg shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors flex-shrink-0">
            <Plus className="w-5 h-5 text-[#00b4b4]" />
          </button>
        </div>

        {/* Control Panels and Content */}
        <div className="flex-1 overflow-y-auto pb-4">
          {/* Control Panels Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
            {/* Light Control */}
            <div className="glass-card p-4 flex items-center justify-center">
              <button
                onClick={() => setLightOn(!lightOn)}
                className={`flex items-center gap-3 px-6 py-3 rounded-full font-semibold transition-all ${
                  lightOn
                    ? 'bg-[#00b4b4] text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                <Lightbulb className="w-5 h-5" />
                <span>{lightOn ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            {/* Door Control */}
            <div className="glass-card p-4 flex flex-col items-center justify-center">
              <div className="text-xs text-gray-500 uppercase mb-2">Door</div>
              <button
                onClick={() => setDoorOn(!doorOn)}
                className={`flex items-center gap-3 px-6 py-3 rounded-full font-semibold transition-all ${
                  doorOn
                    ? 'bg-[#00b4b4] text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                <DoorOpen className="w-5 h-5" />
                <span>{doorOn ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            {/* Dehumidifier Control */}
            <div className="glass-card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-500 uppercase">Dehumidifier</span>
                <button
                  onClick={() => setDehumidifierOn(!dehumidifierOn)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    dehumidifierOn ? 'bg-[#00b4b4] text-white' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {dehumidifierOn ? 'ON' : 'OFF'}
                </button>
              </div>
              <div className="flex items-center justify-center gap-4">
                <Droplets className="w-6 h-6 text-[#00b4b4]" />
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-gray-800">{humidity}</span>
                  <span className="text-lg text-gray-500">%</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 mt-3">
                <button
                  onClick={() => setHumidity(Math.max(0, humidity - 5))}
                  className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setHumidity(Math.min(100, humidity + 5))}
                  className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Heater Control */}
            <div className="glass-card p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-gray-500 uppercase">Heater</span>
                <div className="flex gap-2">
                  <button className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                    <Wind className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                    <Thermometer className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center">
                    <Flame className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setHeaterOn(!heaterOn)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      heaterOn ? 'bg-[#00b4b4] text-white' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {heaterOn ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-center gap-4">
                <Thermometer className="w-6 h-6 text-[#00b4b4]" />
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-bold text-gray-800">{temperature}</span>
                  <span className="text-lg text-gray-500">°C</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 mt-3">
                <button
                  onClick={() => setTemperature(Math.max(0, temperature - 1))}
                  className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setTemperature(Math.min(50, temperature + 1))}
                  className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-300 transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Charts and Status Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
            {/* Monitoring Chart */}
            <div className="glass-card p-4 lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <span className="font-semibold text-gray-700">MONITORING</span>
                </div>
                <div className="flex gap-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-300"></div>
                    <span>Temp</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-teal-300"></div>
                    <span>Wet</span>
                  </div>
                </div>
              </div>
              <div className="relative h-64">
                <svg className="w-full h-full" viewBox="0 0 700 250">
                  {/* Grid lines */}
                  {[0, 100, 200, 300, 400, 500, 600].map((y) => (
                    <line key={y} x1="50" y1={250 - y/3} x2="650" y2={250 - y/3} stroke="#e0e0e0" strokeWidth="1" />
                  ))}
                  
                  {/* Temperature curve */}
                  <path
                    d={`M 50,${250 - chartData[0].temp/3} ${chartData.map((d, i) => `L ${50 + i * 100},${250 - d.temp/3}`).join(' ')}`}
                    fill="rgba(255, 150, 150, 0.2)"
                    stroke="rgba(255, 100, 100, 0.8)"
                    strokeWidth="3"
                  />
                  
                  {/* Humidity curve */}
                  <path
                    d={`M 50,${250 - chartData[0].wet/3} ${chartData.map((d, i) => `L ${50 + i * 100},${250 - d.wet/3}`).join(' ')}`}
                    fill="rgba(150, 220, 220, 0.2)"
                    stroke="rgba(100, 200, 200, 0.8)"
                    strokeWidth="3"
                  />
                  
                  {/* Data point for Wednesday */}
                  <circle cx="250" cy={250 - chartData[2].temp/3} r="6" fill="#00b4b4" />
                  
                  {/* Day labels */}
                  {chartData.map((d, i) => (
                    <text key={i} x={50 + i * 100} y="245" textAnchor="middle" fontSize="12" fill="#666">
                      {d.day}
                    </text>
                  ))}
                  
                  {/* Y-axis labels */}
                  {[0, 100, 200, 300, 400, 500, 600].map((y) => (
                    <text key={y} x="35" y={255 - y/3} textAnchor="end" fontSize="12" fill="#666">
                      {y}
                    </text>
                  ))}
                </svg>
              </div>
            </div>

            {/* Early Warning */}
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 mb-4">
                <span className="font-semibold text-gray-700">EARLY WARNING</span>
              </div>
              <div className="flex items-center justify-center mb-6">
                <div className="relative w-48 h-48">
                  <svg viewBox="0 0 200 200" className="w-full h-full transform -rotate-90">
                    {/* Background circle */}
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#e0e0e0" strokeWidth="20" />
                    {/* Cyan segment */}
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#5dd3d3" strokeWidth="20"
                      strokeDasharray="251 502" strokeDashoffset="0" />
                    {/* Orange segment */}
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#ff9966" strokeWidth="20"
                      strokeDasharray="126 502" strokeDashoffset="-251" />
                    {/* Blue segment */}
                    <circle cx="100" cy="100" r="80" fill="none" stroke="#6699ff" strokeWidth="20"
                      strokeDasharray="125 502" strokeDashoffset="-377" />
                  </svg>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                    <div className="text-xs text-white bg-gray-800 px-2 py-1 rounded">29°C</div>
                  </div>
                  <div className="absolute top-8 right-8 text-xs text-gray-700 bg-blue-100 px-2 py-1 rounded">83%</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center">
                  <div className="w-full bg-orange-400 text-white text-xs py-2 rounded-lg font-semibold mb-1">OPEN</div>
                  <div className="flex items-center justify-center gap-1 text-xs text-orange-500">
                    <Thermometer className="w-3 h-3" />
                    <span className="font-semibold">ON</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="w-full bg-blue-400 text-white text-xs py-2 rounded-lg font-semibold mb-1">DRY</div>
                  <div className="flex items-center justify-center gap-1 text-xs text-blue-500">
                    <Droplets className="w-3 h-3" />
                    <span className="font-semibold">10%</span>
                  </div>
                </div>
                <div className="text-center">
                  <div className="w-full bg-red-400 text-white text-xs py-2 rounded-lg font-semibold mb-1">HOT</div>
                  <div className="flex items-center justify-center gap-1 text-xs text-red-500">
                    <Flame className="w-3 h-3" />
                    <span className="font-semibold">40°C</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Equipment Chart and All Items */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mt-3">
            {/* Equipment Chart */}
            <div className="glass-card p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-yellow-100 rounded flex items-center justify-center">
                    <span className="text-yellow-600 text-xs">⚠</span>
                  </div>
                  <span className="font-semibold text-gray-700">EQUIPMENT</span>
                </div>
                <div className="flex gap-3 text-xs">
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-300"></div>
                    <span>Temp</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-teal-300"></div>
                    <span>Wet</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full bg-gray-800"></div>
                    <span>Door</span>
                  </div>
                </div>
              </div>
              <div className="flex items-end justify-around h-32 gap-2">
                {equipmentData.map((item, i) => (
                  <div key={i} className="flex flex-col items-center gap-1 flex-1">
                    <div className="w-full flex flex-col items-center gap-0.5">
                      <div className="w-4 bg-teal-400 rounded-t" style={{ height: `${item.wet}px` }}></div>
                      <div className="w-4 bg-red-300 rounded" style={{ height: `${item.temp}px` }}></div>
                      <div className="w-4 bg-gray-800 rounded-b" style={{ height: `${item.door}px` }}></div>
                    </div>
                    <span className="text-xs text-gray-600">{item.date}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment Status */}
            <div className="glass-card p-4 lg:col-span-2">
              <div className="flex items-center justify-between mb-3">
                <span className="font-semibold text-gray-700">ALL</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
                      <span className="text-xs">📊</span>
                    </div>
                    <span className="font-semibold text-sm">NO.1</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-semibold">63%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Thermometer className="w-4 h-4 text-orange-500" />
                      <span className="text-sm font-semibold">26°C</span>
                    </div>
                    <span className="px-3 py-1 bg-orange-400 text-white text-xs rounded-lg font-semibold">OPEN</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center">
                      <span className="text-xs">📊</span>
                    </div>
                    <span className="font-semibold text-sm">NO.2</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span className="text-sm font-semibold">43%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Thermometer className="w-4 h-4 text-orange-500" />
                      <span className="text-sm font-semibold">28°C</span>
                    </div>
                    <span className="px-3 py-1 bg-teal-500 text-white text-xs rounded-lg font-semibold">NORMAL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
