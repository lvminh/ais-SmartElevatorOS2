/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  ArrowUpDown, 
  LayoutDashboard, 
  Shield, 
  HelpCircle, 
  LogOut, 
  Bell, 
  Settings, 
  CheckCircle2, 
  AlertCircle,
  ArrowUp,
  ArrowDown,
  Navigation,
  BadgeInfo,
  Fingerprint,
  ScanFace,
  ChevronRight,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Screen = 'LOGIN' | 'SELECTION' | 'MONITORING' | 'TRANSIT';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('LOGIN');
  const [selectedFloor, setSelectedFloor] = useState<string | null>(null);
  const [isTransitActive, setIsTransitActive] = useState(false);

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {currentScreen === 'LOGIN' && (
          <LoginScreen onLogin={() => setCurrentScreen('SELECTION')} />
        )}
        {currentScreen !== 'LOGIN' && (
          <DashboardLayout 
            currentScreen={currentScreen} 
            setScreen={setCurrentScreen}
          >
            <AnimatePresence mode="wait">
              {currentScreen === 'SELECTION' && (
                <SelectionScreen 
                  onSelect={(floor) => {
                    setSelectedFloor(floor);
                    setCurrentScreen('TRANSIT');
                  }} 
                />
              )}
              {currentScreen === 'MONITORING' && (
                <MonitoringScreen />
              )}
              {currentScreen === 'TRANSIT' && (
                <TransitScreen 
                  targetFloor={selectedFloor || '12'} 
                  onDone={() => setCurrentScreen('SELECTION')} 
                />
              )}
            </AnimatePresence>
          </DashboardLayout>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- SHARED COMPONENTS ---

function DashboardLayout({ children, currentScreen, setScreen }: { children: React.ReactNode, currentScreen: Screen, setScreen: (s: Screen) => void }) {
  return (
    <div className="flex min-h-screen bg-[#f8f9ff]">
      {/* Top Bar */}
      <header className="fixed top-0 left-0 right-0 h-16 glass-panel z-50 flex items-center justify-between px-6 border-b border-outline-variant/50">
        <div className="flex items-center gap-4">
          <span className="font-display text-2xl font-bold tracking-tight text-primary">ElevatorOS v2.4</span>
          <div className="hidden md:block w-px h-6 bg-slate-200 mx-2" />
          <h1 className="hidden md:block font-display text-lg text-on-surface">
            {currentScreen === 'SELECTION' ? 'Bảng Điều khiển Cá nhân' : 
             currentScreen === 'MONITORING' ? 'Giám sát Hệ thống Thang máy' : 
             'Hành trình Chụp tầng'}
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] font-display font-bold text-primary tracking-widest">SYSTEM ACTIVE</span>
          </div>
          <button className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-slate-500">
            <Bell size={20} />
          </button>
          <button className="p-2 hover:bg-primary/10 rounded-lg transition-colors text-slate-500">
            <Settings size={20} />
          </button>
          <div className="w-10 h-10 rounded-full border border-slate-200 overflow-hidden ml-2 ring-2 ring-primary/20">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120&auto=format&fit=crop" alt="User" />
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className="w-64 fixed top-0 left-0 h-screen glass-panel pt-24 pb-8 flex flex-col border-r border-outline-variant/30 hidden lg:flex">
        <div className="px-6 mb-10">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2.5 h-2.5 rounded-full bg-primary active-glow" />
            <span className="font-display font-bold text-primary tracking-tight">Terminal 01</span>
          </div>
          <p className="text-[10px] uppercase font-display tracking-widest text-slate-400">North Wing Hub</p>
        </div>

        <nav className="flex-grow space-y-1">
          <SidebarItem 
            active={currentScreen === 'SELECTION' || currentScreen === 'TRANSIT'} 
            onClick={() => setScreen('SELECTION')}
            icon={<ArrowUpDown size={20} />} 
            label="Selection" 
          />
          <SidebarItem 
            active={currentScreen === 'MONITORING'} 
            onClick={() => setScreen('MONITORING')}
            icon={<LayoutDashboard size={20} />} 
            label="Monitoring" 
          />
          <SidebarItem icon={<Shield size={20} />} label="Security" />
          <SidebarItem icon={<ShieldAlert size={20} />} label="Emergency" />
        </nav>

        <div className="px-4 mt-auto">
          <button className="w-full py-4 bg-primary text-white font-display text-xs font-bold uppercase tracking-widest rounded transition-all hover:bg-primary-container active:scale-95 shadow-lg shadow-primary/20">
            Request Access
          </button>
          <div className="mt-8 space-y-2">
            <SidebarItem small icon={<HelpCircle size={16} />} label="Help" />
            <SidebarItem small onClick={() => setScreen('LOGIN')} icon={<LogOut size={16} />} label="Logout" />
          </div>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 lg:ml-64 pt-24 px-6 pb-24 overflow-y-auto">
        <div className="max-w-7xl mx-auto relative h-full">
          {/* Subtle grid indicators */}
          <div className="absolute -top-4 -left-4 text-slate-300 opacity-50"><Plus size={16} /></div>
          <div className="absolute -top-4 -right-4 text-slate-300 opacity-50"><Plus size={16} /></div>
          {children}
        </div>
      </main>
    </div>
  );
}

function SidebarItem({ icon, label, active = false, small = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, small?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-6 py-4 transition-all duration-300 border-r-4 ${
        active 
          ? 'bg-primary/5 text-primary border-primary' 
          : 'text-slate-500 border-transparent hover:bg-slate-100/50 hover:text-primary active:translate-x-1'
      } ${small ? 'py-2 px-6 opacity-70 hover:opacity-100' : ''}`}
    >
      <span className={active ? 'text-primary' : 'text-slate-400'}>{icon}</span>
      <span className={`font-display uppercase tracking-widest ${small ? 'text-[10px]' : 'text-xs font-bold'}`}>{label}</span>
      {active && (
        <motion.div 
          layoutId="sidebar-active"
          className="absolute left-0 w-1 h-8 bg-primary rounded-r-full"
        />
      )}
    </button>
  );
}

// --- SCREENS ---

function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [employeeId, setEmployeeId] = useState('');

  return (
    <div className="h-screen w-full bg-[#10131b] flex flex-col items-center justify-center p-10 overflow-hidden relative">
      {/* Background Graphic */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(#adc6ff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-primary/20 rounded-full rotate-45" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[440px] z-10"
      >
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/20 rounded-full border border-primary/30 mb-6 text-primary">
            <ArrowUpDown size={32} />
          </div>
          <h1 className="font-display text-4xl font-bold text-white tracking-tight mb-2">ElevatorOS v2.4</h1>
          <p className="text-slate-400 text-sm tracking-widest uppercase font-display border-t border-slate-800 pt-4 max-w-xs mx-auto">Vertex-X Corporate Security</p>
        </div>

        <div className="glass-panel !bg-[#1c2028]/60 p-10 rounded-xl border-white/10 shadow-2xl backdrop-blur-2xl">
          <h2 className="font-display text-2xl text-white mb-8">System Access</h2>
          
          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="space-y-2">
              <label className="text-[10px] font-display font-bold text-primary tracking-widest uppercase">Employee ID</label>
              <input 
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
                placeholder="ENTER UID"
                className="w-full bg-[#0b0e16]/50 border border-white/5 p-4 rounded text-white font-mono text-xs tracking-widest focus:ring-1 focus:ring-primary outline-none transition-all placeholder:opacity-30 uppercase"
                type="text" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-display font-bold text-primary tracking-widest uppercase">Secure Key</label>
              <input 
                placeholder="••••••••"
                className="w-full bg-[#0b0e16]/50 border border-white/5 p-4 rounded text-white font-mono text-xs focus:ring-1 focus:ring-primary outline-none transition-all placeholder:opacity-30"
                type="password" 
              />
            </div>

            <button 
              type="submit"
              className="w-full h-14 bg-primary text-white font-display text-xs font-bold uppercase tracking-widest rounded flex items-center justify-center gap-2 hover:bg-primary-container transition-all active:scale-95 shadow-xl shadow-primary/20"
            >
              Access System
              <ChevronRight size={16} />
            </button>
          </form>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/5" />
            <span className="text-[10px] font-display text-slate-500 uppercase tracking-widest">Alt Auth</span>
            <div className="flex-1 h-px bg-white/5" />
          </div>

          <div className="grid grid-cols-2 gap-4 mt-6">
            <button className="flex items-center justify-center gap-2 py-3 border border-white/10 text-white font-display uppercase tracking-widest text-[10px] rounded hover:bg-white/5">
              <Fingerprint size={16} /> Fingerprint
            </button>
            <button className="flex items-center justify-center gap-2 py-3 border border-white/10 text-white font-display uppercase tracking-widest text-[10px] rounded hover:bg-white/5">
              <ScanFace size={16} /> Face ID
            </button>
          </div>
        </div>

        <div className="mt-12 flex justify-between items-center text-slate-500">
           <div className="text-[10px] font-display uppercase tracking-widest">
            <span className="text-slate-600">ID: </span>VT-X-NODE-01
           </div>
           <div className="flex items-center gap-2 text-[10px] font-display uppercase tracking-widest">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Secure Node Active
           </div>
        </div>
      </motion.div>
    </div>
  );
}

function SelectionScreen({ onSelect }: { onSelect: (floor: string) => void }) {
  const floors = [
    { id: '05', label: 'Lobby & Services', type: 'Public Access' },
    { id: '12', label: 'Marketing', type: 'Your Floor', highlight: true },
    { id: '18', label: 'Research Dept', type: 'Restricted' },
    { id: '24', label: 'Executive Suites', type: 'Admin Only' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-10"
    >
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-display font-bold text-primary tracking-widest uppercase mb-2">Status: Authenticated</p>
          <h2 className="font-display text-5xl font-bold tracking-tight text-on-surface">Chào mừng, John Doe</h2>
          <p className="text-slate-500 font-display text-lg mt-2 font-medium">Hệ thống đã xác định các tầng được phép truy cập của bạn.</p>
        </div>

        <div className="glass-panel p-4 rounded-xl flex items-center gap-4 border-l-4 border-l-primary w-full md:w-auto shadow-sm">
          <div className="bg-primary/10 p-2 rounded-lg text-primary">
            <Bell className="animate-bounce" size={24} />
          </div>
          <div>
            <p className="text-[10px] font-display font-bold uppercase tracking-widest text-slate-400">Arrival Notification</p>
            <p className="font-display font-bold text-on-surface">Elevator 4 is arriving</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {floors.map((floor) => (
          <motion.button
            key={floor.id}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(floor.id)}
            className={`glass-panel p-10 rounded-xl relative overflow-hidden group flex flex-col items-center justify-center text-center transition-all ${
              floor.highlight ? 'ring-2 ring-primary bg-primary/5 shadow-lg' : 'hover:border-primary/50'
            }`}
          >
            {floor.highlight && (
              <div className="absolute top-4 right-4 text-primary">
                <CheckCircle2 size={20} />
              </div>
            )}
            <span className="text-[10px] font-display font-bold uppercase tracking-widest text-slate-400 group-hover:text-primary transition-colors">Level</span>
            <span className={`font-display text-[64px] font-bold leading-none my-2 ${floor.highlight ? 'text-primary' : 'text-on-surface group-hover:text-primary transition-colors'}`}>
              {floor.id}
            </span>
            <div className={`w-8 h-px my-4 ${floor.highlight ? 'bg-primary' : 'bg-slate-200'}`} />
            <span className={`font-display font-bold text-on-surface ${floor.highlight ? 'text-primary' : ''}`}>{floor.label}</span>
            <div className={`mt-4 px-3 py-1 rounded text-[10px] font-display font-bold uppercase tracking-tighter ${
              floor.highlight ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'
            }`}>
              {floor.type}
            </div>
          </motion.button>
        ))}
      </div>

      <div className="flex flex-col items-center text-center space-y-6 pt-10">
        <div className="space-y-1">
          <p className="text-[10px] font-display font-bold uppercase tracking-widest text-slate-400">Command Ready</p>
          <p className="font-display italic text-slate-500 text-sm">Select target environment to proceed</p>
        </div>
        
        <button 
          className="group relative px-16 py-6 bg-primary text-white rounded-full font-display font-bold text-2xl tracking-[0.2em] shadow-2xl shadow-primary/30 transition-all hover:scale-105 active:scale-95 flex items-center gap-4"
        >
          SELECT
          <ArrowUp className="transition-transform group-hover:translate-y-[-4px]" size={28} />
        </button>
      </div>
    </motion.div>
  );
}

function MonitoringScreen() {
  const units = [
    { id: 'UNIT-01', floor: '08', status: 'STATIONARY', speed: '0.0 m/s', load: '120 kg' },
    { id: 'UNIT-02', floor: '42', status: 'ASCENDING', speed: '4.2 m/s', dest: 'LPH', primary: true },
    { id: 'UNIT-03', floor: 'LL2', status: 'DESCENDING', speed: '2.8 m/s', arr: '12s' },
    { id: 'UNIT-04', floor: '15', status: 'ALERT', speed: '0.0 m/s', error: 'DOOR OBSTRUCTION', alert: true },
    { id: 'UNIT-05', floor: '01', status: 'SERVICE', speed: '0.0 m/s', msg: 'MAINTENANCE' },
    { id: 'UNIT-06', floor: '12', status: 'ASCENDING', speed: '3.5 m/s', wait: '08s' },
    { id: 'UNIT-07', floor: '24', status: 'IDLE', speed: '0.0 m/s', state: 'DOORS OPEN' },
    { id: 'UNIT-08', floor: '04', status: 'DESCENDING', speed: '1.5 m/s', zone: 'GARDEN' }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="space-y-8"
    >
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-tight text-on-surface">Real-time Live Monitoring</h2>
          <p className="text-slate-500 font-display mt-2">Active session for North Wing Vertical Transports</p>
        </div>
        <div className="flex gap-8 text-right font-display">
          <div>
             <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Uptime</p>
             <p className="text-primary font-bold">124d 04h 12m</p>
          </div>
          <div className="w-px h-10 bg-slate-200" />
          <div>
             <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Load Factor</p>
             <p className="text-primary font-bold">68.4%</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {units.map((u) => (
          <div key={u.id} className={`glass-panel p-6 rounded-lg relative overflow-hidden transition-all hover:border-primary/50 ${u.alert ? 'border-red-400 bg-red-50' : ''}`}>
             <div className="flex justify-between items-start mb-6">
                <div>
                   <p className="text-[8px] font-display font-bold text-slate-400 uppercase">Unit ID</p>
                   <p className={`font-display font-bold ${u.alert ? 'text-red-600' : 'text-primary'}`}>{u.id}</p>
                </div>
                <div className={`px-2 py-0.5 rounded text-[8px] font-display font-bold tracking-widest ${
                  u.alert ? 'bg-red-600 text-white animate-pulse' : 
                  u.primary ? 'bg-primary/10 text-primary border border-primary/20' : 
                  'bg-slate-100 text-slate-400'
                }`}>
                  {u.status}
                </div>
             </div>

             <div className="flex items-baseline gap-2 mb-4">
                <span className={`font-display text-4xl font-bold ${u.alert ? 'text-red-600' : u.primary ? 'text-primary font-bold' : 'text-on-surface'}`}>{u.floor}</span>
                <span className="text-[10px] font-display font-bold text-slate-400">FLOOR</span>
             </div>

             {u.alert ? (
               <div className="p-2 bg-red-100 text-red-600 rounded flex items-center gap-2 mb-4">
                  <AlertCircle size={12} />
                  <span className="text-[10px] font-bold font-display uppercase tracking-tighter">{u.error}</span>
               </div>
             ) : ( u.msg && (
               <div className="text-[10px] font-display font-bold text-slate-400 border-t border-slate-100 pt-4 text-center">
                  -- {u.msg} --
               </div>
             ))}

             {!u.msg && (
                <div className="grid grid-cols-2 border-t border-slate-100 pt-4 mt-2">
                   <div>
                      <p className="text-[8px] font-display font-bold text-slate-400 uppercase">Speed</p>
                      <p className="text-[10px] font-display font-bold text-on-surface">{u.speed}</p>
                   </div>
                   <div className="text-right">
                      {u.load && (
                        <>
                          <p className="text-[8px] font-display font-bold text-slate-400 uppercase">Load</p>
                          <p className="text-[10px] font-display font-bold text-on-surface">{u.load}</p>
                        </>
                      )}
                      {u.dest && (
                        <>
                          <p className="text-[8px] font-display font-bold text-slate-400 uppercase">Dest</p>
                          <p className="text-[10px] font-display font-bold text-primary">{u.dest}</p>
                        </>
                      )}
                      {u.arr && (
                        <>
                          <p className="text-[8px] font-display font-bold text-slate-400 uppercase">ETA</p>
                          <p className="text-[10px] font-display font-bold text-primary">{u.arr}</p>
                        </>
                      )}
                   </div>
                </div>
             )}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-xl space-y-6">
          <div className="flex justify-between items-center">
             <h3 className="font-display font-bold text-on-surface flex items-center gap-3">
                <Navigation className="text-primary" size={20} />
                Building Vertical Cross-section
             </h3>
             <div className="flex gap-4 text-[10px] font-display font-bold uppercase tracking-widest">
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-primary" /> Active</div>
                <div className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-red-600" /> Error</div>
             </div>
          </div>
          
          <div className="h-64 relative bg-slate-50 border border-slate-200 rounded p-6 flex gap-10 overflow-hidden">
             {[1,2,3,4,5,6].map(i => (
               <div key={i} className="flex-1 flex flex-col justify-between items-center border-x border-dashed border-slate-200 relative">
                  {(i === 1 || i === 4) && (
                    <motion.div 
                      key={`cab-${i}`}
                      animate={{ y: i === 1 ? [-100, 100, -100] : [50, -50, 50] }}
                      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                      className={`absolute w-4 h-6 ${i === 4 ? 'bg-red-600' : 'bg-primary'} rounded-sm flex items-center justify-center text-[6px] font-bold text-white`}
                    >
                      U{i}
                    </motion.div>
                  )}
               </div>
             ))}
             {/* Floor markers */}
             <div className="absolute inset-0 flex flex-col justify-between py-6 pointer-events-none opacity-20 px-4">
                {[...Array(10)].map((_, i) => <div key={i} className="w-full h-px bg-slate-400" />)}
             </div>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-xl flex flex-col gap-6">
           <h3 className="font-display font-bold text-on-surface uppercase tracking-widest text-xs">Peak Traffic Flow</h3>
           <div className="flex-grow flex items-end gap-1.5 h-48 px-2 border-b border-slate-100">
              {[40, 65, 95, 75, 50, 30, 85, 45, 60, 35].map((h, i) => (
                <div 
                  key={i} 
                  className={`flex-1 rounded-t-sm transition-all duration-500 hover:opacity-80 active:scale-95 ${h > 90 ? 'bg-primary' : 'bg-slate-200'}`} 
                  style={{ height: `${h}%` }} 
                />
              ))}
           </div>
           <div className="flex justify-between text-[10px] font-display font-bold text-slate-400">
              <span>08:00</span>
              <span>12:00</span>
              <span>18:00</span>
           </div>
           <div className="p-3 bg-primary/5 border border-primary/20 rounded">
              <p className="text-[10px] font-display font-bold text-primary mb-1 uppercase tracking-widest">Peak Detected</p>
              <p className="text-[11px] font-display text-slate-500 italic leading-tight">Zone 4 (Sky Lobby) currently at 94% capacity.</p>
           </div>
        </div>
      </div>
    </motion.div>
  );
}

function TransitScreen({ targetFloor, onDone }: { targetFloor: string, onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(timer);
          return 100;
        }
        return p + 1;
      });
    }, 100);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto space-y-12 py-10"
    >
      <div className="w-full glass-panel p-16 rounded-xl relative overflow-hidden border-2 border-primary/20">
        <div className="absolute top-4 right-4">
          <span className="text-[8px] font-display font-bold text-slate-300 tracking-[0.3em] uppercase">System.Transit // ACTIVE</span>
        </div>

        <div className="flex flex-col gap-8">
          <div className="space-y-4">
             <div className="flex items-center gap-4">
                <span className="text-[10px] font-display font-bold text-primary tracking-widest uppercase">Target Destination</span>
                <div className="flex-1 h-px bg-slate-200" />
             </div>
             
             <div className="flex items-center justify-between">
                <div>
                  <h1 className="font-display text-[56px] font-bold text-primary leading-none tracking-tight">Đang đến Tầng {targetFloor}</h1>
                  <p className="text-slate-500 font-display mt-2 italic text-lg font-medium opacity-80">Hành trình tối ưu hóa hiệu suất năng lượng.</p>
                </div>
                <div className="flex flex-col items-center border-l border-slate-100 pl-10 text-primary">
                  <ArrowUp size={64} className="animate-bounce" />
                  <span className="text-xs font-display font-bold tracking-widest uppercase">Ascending</span>
                </div>
             </div>
          </div>

          <div className="space-y-4 pt-10">
            <div className="flex justify-between items-center text-[10px] font-display font-bold text-slate-400 tracking-widest uppercase">
              <span>Estimated Arrival</span>
              <span className="text-primary text-4xl tabular-nums font-bold leading-none">{Math.max(0, 10 - Math.floor(progress/10))}s</span>
            </div>
            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner">
               <motion.div 
                className="h-full bg-primary shadow-[0_0_15px_rgba(0,62,199,0.5)]" 
                animate={{ width: `${progress}%` }} 
               />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
         <div className="glass-panel p-8 rounded-xl flex items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-primary/5 border border-primary/20 flex items-center justify-center text-primary">
               <BadgeInfo size={24} />
            </div>
            <div>
               <p className="text-[8px] font-display font-bold text-slate-400 uppercase tracking-widest mb-1">Cap_Load</p>
               <div className="flex items-baseline gap-1">
                 <span className="font-display text-2xl font-bold text-on-surface">320</span>
                 <span className="text-[10px] font-bold text-slate-400">KG</span>
               </div>
            </div>
         </div>
         <div className="glass-panel p-8 rounded-xl flex items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-primary/5 border border-primary/20 flex items-center justify-center text-primary">
               <Navigation size={24} />
            </div>
            <div>
               <p className="text-[8px] font-display font-bold text-slate-400 uppercase tracking-widest mb-1">Next_Stop</p>
               <div className="flex items-baseline gap-1">
                 <span className="font-display text-2xl font-bold text-on-surface">Level {targetFloor}</span>
               </div>
            </div>
         </div>
      </div>

      {progress >= 100 && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center gap-4 fixed inset-x-0 bottom-12 z-[100]"
        >
          <button 
            onClick={onDone}
            className="px-16 py-8 bg-primary text-white font-display font-bold text-3xl tracking-[0.2em] rounded-full shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-4 group"
          >
            EXIT TERMINAL
            <LogOut className="transition-transform group-hover:translate-x-2" size={32} />
          </button>
          <p className="text-[10px] font-display font-bold text-slate-400 uppercase tracking-[0.4em]">Floor Reached • Ready for Exit</p>
        </motion.div>
      )}

      {/* Background Visualizer */}
      <div className="fixed bottom-0 left-0 w-full h-1/2 opacity-20 pointer-events-none -z-10">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop" 
          alt="Building Cross Section" 
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f8f9ff] via-[#f8f9ff]/80 to-transparent" />
      </div>
    </motion.div>
  );
}
