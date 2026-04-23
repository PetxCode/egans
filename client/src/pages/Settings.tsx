import React from 'react';
import { Card } from '../components/ui/Card';
import { Settings as SettingsIcon, Database, Mic2, Users, Bell } from 'lucide-react';

export const Settings = () => {
  const [activeTab, setActiveTab] = React.useState('general');
  const [isSheetsConnected, setIsSheetsConnected] = React.useState(false);
  const [sheetUrl, setSheetUrl] = React.useState('https://docs.google.com/spreadsheets/d/1-gvFn8ppTbPnL-zoJTRYSunWPl-eevFx4-2Ym006eDE/edit?gid=0#gid=0');
  const [isSyncing, setIsSyncing] = React.useState(false);
  
  const [fieldMappings, setFieldMappings] = React.useState([
    { db: 'Full Name', sheet: 'Column A (Name)' },
    { db: 'Phone Number', sheet: 'Column B (Phone)' },
    { db: 'Email Address', sheet: 'Column C (Email)' },
    { db: 'Member Status', sheet: 'Column D (Status)' },
    { db: 'Unit/Department', sheet: 'Column E (Unit)' },
  ]);

  const addFieldMapping = () => {
    setFieldMappings([...fieldMappings, { db: 'New Field', sheet: 'Select Column' }]);
  };

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const response = await fetch('http://localhost:5000/api/sheets/sync', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sheetUrl })
      });
      const data = await response.json();
      if (data.success) {
        alert(data.message); // Simple alert for mockup purposes
      } else {
        alert('Sync failed: ' + data.error);
      }
    } catch (err) {
      console.error(err);
      alert('Error connecting to backend sync service.');
    } finally {
      setIsSyncing(false);
    }
  };

  const TABS = [
    { id: 'general', label: 'General', icon: SettingsIcon },
    { id: 'sheets', label: 'Google Sheets Sync', icon: Database },
    { id: 'voice', label: 'Voice & AI', icon: Mic2 },
    { id: 'users', label: 'Users & Roles', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <>
            <div>
              <h2 className="text-xl font-semibold mb-1 text-[var(--text-color)]">General Settings</h2>
              <p className="text-sm text-[var(--text-muted)]">Manage your organization's basic information and platform preferences.</p>
            </div>

            <Card className="p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-4">Organization Profile</h3>
              <div className="space-y-4 max-w-xl">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-color)] mb-1.5">Church Name</label>
                  <input 
                    type="text" 
                    defaultValue="Antigravity Church"
                    className="w-full px-4 py-2 bg-[var(--surface-alt)] border border-[var(--border-color)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]/50 transition-all text-[var(--text-color)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-color)] mb-1.5">Lead Pastor's Name</label>
                  <input 
                    type="text" 
                    defaultValue="Pastor John Doe"
                    className="w-full px-4 py-2 bg-[var(--surface-alt)] border border-[var(--border-color)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]/50 transition-all text-[var(--text-color)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-color)] mb-1.5">Timezone</label>
                  <select className="w-full px-4 py-2 bg-[var(--surface-alt)] border border-[var(--border-color)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]/50 transition-all text-[var(--text-color)]">
                    <option value="Africa/Lagos">Africa/Lagos (WAT)</option>
                    <option value="UTC">UTC</option>
                  </select>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-4">API Keys & Integrations</h3>
              <div className="space-y-4 max-w-xl">
                <div>
                  <label className="block text-sm font-medium text-[var(--text-color)] mb-1.5 flex justify-between">
                    Gemini API Key
                    <span className="text-[10px] bg-[var(--color-success)]/10 text-[var(--color-success)] px-2 py-0.5 rounded-full">Connected</span>
                  </label>
                  <input 
                    type="password" 
                    defaultValue="••••••••••••••••••••••••••••••••••••"
                    className="w-full px-4 py-2 bg-[var(--surface-alt)] border border-[var(--border-color)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]/50 transition-all text-[var(--text-color)]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[var(--text-color)] mb-1.5 flex justify-between">
                    Africa's Talking API Key
                    <span className="text-[10px] bg-[var(--color-success)]/10 text-[var(--color-success)] px-2 py-0.5 rounded-full">Connected</span>
                  </label>
                  <input 
                    type="password" 
                    defaultValue="••••••••••••••••••••••••••••••••••••"
                    className="w-full px-4 py-2 bg-[var(--surface-alt)] border border-[var(--border-color)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]/50 transition-all text-[var(--text-color)]"
                  />
                </div>
              </div>
            </Card>

            <div className="flex justify-end pt-4">
              <button className="px-6 py-2.5 bg-[var(--accent-color)] text-white rounded-xl font-medium text-sm hover:opacity-90 transition-opacity shadow-[0_4px_14px_rgba(201,168,76,0.3)]">
                Save Changes
              </button>
            </div>
          </>
        );
      case 'sheets':
        return (
          <>
            <div>
              <h2 className="text-xl font-semibold mb-1 text-[var(--text-color)]">Google Sheets Sync</h2>
              <p className="text-sm text-[var(--text-muted)]">Configure bidirectional syncing with your church database.</p>
            </div>
            {!isSheetsConnected ? (
              <Card className="p-6 flex flex-col items-center justify-center py-12 text-center">
                <Database className="w-12 h-12 text-[var(--text-muted)] opacity-50 mb-4" />
                <h3 className="text-lg font-medium text-[var(--text-color)] mb-2">No Sheet Connected</h3>
                <p className="text-sm text-[var(--text-muted)] max-w-md mb-6">Connect your Google account to select a spreadsheet for syncing members and call logs.</p>
                <button 
                  onClick={() => setIsSheetsConnected(true)}
                  className="px-6 py-2.5 bg-[var(--surface-color)] border border-[var(--border-color)] text-[var(--text-color)] rounded-xl font-medium text-sm hover:bg-[var(--surface-alt)] transition-colors shadow-sm"
                >
                  Connect Google Account
                </button>
              </Card>
            ) : (
              <div className="space-y-6">
                <Card className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1">Connection Status</h3>
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-[var(--color-success)] animate-pulse" />
                        <span className="text-sm font-medium text-[var(--color-success)]">Live Sync Active</span>
                        <span className="text-xs text-[var(--text-muted)] ml-2 border-l border-[var(--border-color)] pl-2">Last synced: Just now</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsSheetsConnected(false)}
                      className="px-3 py-1.5 text-xs font-medium text-[var(--color-error)] hover:bg-[var(--color-error)]/10 rounded-lg transition-colors"
                    >
                      Disconnect
                    </button>
                  </div>
                  
                  <div className="space-y-4 max-w-xl">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-color)] mb-1.5">Connected Spreadsheet URL</label>
                      <input 
                        type="text" 
                        value={sheetUrl}
                        onChange={(e) => setSheetUrl(e.target.value)}
                        className="w-full px-4 py-2 bg-[var(--surface-alt)] border border-[var(--border-color)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]/50 transition-all text-[var(--text-color)]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-color)] mb-1.5">Sync Schedule</label>
                      <select className="w-full px-4 py-2 bg-[var(--surface-alt)] border border-[var(--border-color)] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-color)]/50 transition-all text-[var(--text-color)]">
                        <option value="manual">Manual Only</option>
                        <option value="15min">Every 15 minutes</option>
                        <option value="30min">Every 30 minutes</option>
                        <option value="1hour">Every 1 hour</option>
                      </select>
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">Field Mapping</h3>
                    <button className="text-xs font-medium text-[var(--accent-color)] hover:underline">Auto-Map Fields</button>
                  </div>
                  <p className="text-sm text-[var(--text-muted)] mb-4">Map your Google Sheet columns to the corresponding member fields.</p>
                  
                  <div className="space-y-3">
                    {fieldMappings.map((field, i) => (
                      <div key={i} className="flex items-center gap-4 p-3 bg-[var(--surface-alt)]/50 rounded-lg border border-[var(--border-color)]">
                        <div className="flex-1">
                          <input 
                            type="text" 
                            defaultValue={field.db} 
                            className="w-full bg-transparent border-none focus:outline-none text-sm font-medium text-[var(--text-color)]"
                          />
                        </div>
                        <div className="text-[var(--text-muted)]">← maps to →</div>
                        <div className="flex-1">
                          <select className="w-full px-3 py-1.5 bg-[var(--surface-color)] border border-[var(--border-color)] rounded-md text-sm text-[var(--text-color)]">
                            <option>{field.sheet}</option>
                            <option>Column A (Name)</option>
                            <option>Column B (Phone)</option>
                            <option>Column C (Email)</option>
                            <option>Column D (Status)</option>
                            <option>Column E (Unit)</option>
                            <option>Column F (Address)</option>
                            <option>Column G (DOB)</option>
                            <option>Ignore Field</option>
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-4 flex justify-between items-center">
                    <button 
                      onClick={addFieldMapping}
                      className="px-3 py-1.5 text-xs font-medium text-[var(--accent-color)] hover:bg-[var(--accent-color)]/10 rounded-lg transition-colors"
                    >
                      + Add Field Mapping
                    </button>
                    <button 
                      onClick={handleSync}
                      disabled={isSyncing}
                      className="px-4 py-2 bg-[var(--surface-color)] border border-[var(--border-color)] text-[var(--text-color)] rounded-xl font-medium text-sm hover:bg-[var(--surface-alt)] transition-colors shadow-sm disabled:opacity-50"
                    >
                      {isSyncing ? 'Syncing...' : 'Sync Now'}
                    </button>
                  </div>
                </Card>
              </div>
            )}
          </>
        );
      case 'voice':
        return (
          <>
            <div>
              <h2 className="text-xl font-semibold mb-1 text-[var(--text-color)]">Voice & AI</h2>
              <p className="text-sm text-[var(--text-muted)]">Manage voice profiles and AI behavior settings.</p>
            </div>
            <Card className="p-6">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)] mb-4">Active Voice Profiles</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-[var(--accent-color)] bg-[var(--accent-color)]/5 rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-[var(--text-color)]">Chiamaka</h4>
                    <span className="text-[10px] bg-[var(--color-success)]/10 text-[var(--color-success)] px-2 py-0.5 rounded-full">Default</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mb-3">Female • Nigerian-English • Warm & Friendly</p>
                  <button className="text-xs text-[var(--accent-color)] font-medium hover:underline">Test Voice</button>
                </div>
                <div className="border border-[var(--border-color)] bg-[var(--surface-color)] rounded-xl p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold text-[var(--text-color)]">Emmanuel</h4>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mb-3">Male • Nigerian-English • Authoritative</p>
                  <button className="text-xs text-[var(--accent-color)] font-medium hover:underline">Test Voice</button>
                </div>
              </div>
            </Card>
          </>
        );
      case 'users':
        return (
          <>
            <div>
              <h2 className="text-xl font-semibold mb-1 text-[var(--text-color)]">Users & Roles</h2>
              <p className="text-sm text-[var(--text-muted)]">Manage team access and permissions.</p>
            </div>
            <Card className="p-6">
               <p className="text-sm text-[var(--text-muted)]">User management coming soon.</p>
            </Card>
          </>
        );
      case 'notifications':
        return (
          <>
            <div>
              <h2 className="text-xl font-semibold mb-1 text-[var(--text-color)]">Notifications</h2>
              <p className="text-sm text-[var(--text-muted)]">Configure your alert preferences.</p>
            </div>
            <Card className="p-6">
               <p className="text-sm text-[var(--text-muted)]">Notification settings coming soon.</p>
            </Card>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
      
      {/* Settings Nav Sidebar */}
      <div className="w-full md:w-64 flex-shrink-0 space-y-1">
        {TABS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeTab === item.id 
                ? 'bg-[var(--surface-color)] text-[var(--accent-color)] shadow-sm border border-[var(--border-color)]' 
                : 'text-[var(--text-muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--text-color)]'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </div>

      {/* Settings Content Area */}
      <div className="flex-1 space-y-6">
        {renderContent()}
      </div>
    </div>
  );
};
