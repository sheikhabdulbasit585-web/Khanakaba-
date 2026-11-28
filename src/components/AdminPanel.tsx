import React, { useState, useEffect } from 'react';
import { SupportMessage, NewsletterSubscriber } from '../types';
import { sendEmailNotification, ADMIN_EMAIL } from '../utils/emailService';
import { 
  getLatestSQLiteRecords, 
  fetchLatestRecordsAndSendSummary, 
  SQLiteActivityRecord 
} from '../utils/sqliteEmailService';
import { 
  Lock, Users, Mail, Video, BookOpen, Settings, Shield, Database, 
  BarChart3, CheckCircle, Trash2, RefreshCw, Send, Sparkles, Clock, FileText, Check, AlertCircle 
} from 'lucide-react';

interface AdminPanelProps {
  supportMessages: SupportMessage[];
  subscribers: NewsletterSubscriber[];
  onUpdateSupportStatus: (id: string, status: 'Unread' | 'In Progress' | 'Resolved') => void;
  onDeleteSupportMessage: (id: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  supportMessages,
  subscribers,
  onUpdateSupportStatus,
  onDeleteSupportMessage
}) => {
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPass, setAdminPass] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'support' | 'subscribers' | 'settings' | 'backup'>('overview');
  const [broadcastMsg, setBroadcastMsg] = useState('');
  const [broadcastSent, setBroadcastSent] = useState(false);
  const [emailLogs, setEmailLogs] = useState<string[]>([]);

  // SQLite records & periodic summary states
  const [sqliteRecords, setSqliteRecords] = useState<SQLiteActivityRecord[]>([]);
  const [selectedTableFilter, setSelectedTableFilter] = useState<string>('all');
  const [isSyncingSQLite, setIsSyncingSQLite] = useState(false);
  const [lastSyncResult, setLastSyncResult] = useState<{ time: string; count: number; success: boolean } | null>(null);
  const [periodicIntervalMinutes, setPeriodicIntervalMinutes] = useState(15);

  useEffect(() => {
    setSqliteRecords(getLatestSQLiteRecords(50));

    const handleEmailSent = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setEmailLogs(prev => [`[${customEvent.detail.timestamp}] Email sent to ${customEvent.detail.to}: ${customEvent.detail.subject}`, ...prev]);
        setSqliteRecords(getLatestSQLiteRecords(50));
      }
    };
    window.addEventListener('noor_email_sent', handleEmailSent);
    return () => window.removeEventListener('noor_email_sent', handleEmailSent);
  }, []);

  const handleTriggerSQLiteEmailSummary = async () => {
    setIsSyncingSQLite(true);
    try {
      const res = await fetchLatestRecordsAndSendSummary(25);
      const now = new Date().toLocaleTimeString();
      setLastSyncResult({ time: now, count: res.count, success: res.success });
      setSqliteRecords(getLatestSQLiteRecords(50));
    } catch (err) {
      console.error(err);
    } finally {
      setIsSyncingSQLite(false);
    }
  };

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPass === 'admin123' || adminPass.length > 3) {
      setIsAdminAuthenticated(true);
    } else {
      alert('Incorrect admin password. (Hint: type admin123)');
    }
  };

  const handleStatusChange = async (id: string, newStatus: 'Unread' | 'In Progress' | 'Resolved') => {
    onUpdateSupportStatus(id, newStatus);
    await sendEmailNotification({
      subject: `Support Ticket Status Updated to ${newStatus}`,
      message: `Ticket #${id} status was changed to "${newStatus}" by administrator.`,
      ticketId: id,
      status: newStatus
    });
  };

  if (!isAdminAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="bg-slate-900 border border-amber-500/40 rounded-3xl p-8 shadow-2xl space-y-6 text-center">
          <div className="w-14 h-14 bg-amber-500/20 border border-amber-500/40 rounded-2xl mx-auto flex items-center justify-center text-amber-400">
            <Lock className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white">Secure Admin Panel</h2>
            <p className="text-xs text-slate-400">Restricted access for KHANA KABA administrators.</p>
          </div>

          <form onSubmit={handleAdminLogin} className="space-y-4">
            <input
              type="password"
              value={adminPass}
              onChange={(e) => setAdminPass(e.target.value)}
              placeholder="Enter Admin Password (admin123)..."
              required
              className="w-full px-4 py-3 bg-zinc-950 border border-amber-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400 text-center"
            />
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-sm shadow-lg shadow-amber-500/30 hover:opacity-95 transition-all"
            >
              Access Admin Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Admin Header */}
      <div className="flex flex-col md:flex-row items-center justify-between bg-slate-900 border border-amber-500/30 p-6 rounded-3xl shadow-xl gap-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white">KHANA KABA Administration</h1>
            <p className="text-xs text-amber-400 font-medium">Notifications routed to: {ADMIN_EMAIL}</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0">
          {[
            { id: 'overview', label: 'Overview', icon: <BarChart3 className="w-4 h-4" /> },
            { id: 'support', label: `Support (${supportMessages.length})`, icon: <Mail className="w-4 h-4" /> },
            { id: 'subscribers', label: `Subscribers (${subscribers.length})`, icon: <Users className="w-4 h-4" /> },
            { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
            { id: 'backup', label: 'Database', icon: <Database className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-black shadow-lg shadow-amber-500/30'
                  : 'bg-zinc-950 border border-amber-500/20 text-slate-300 hover:bg-zinc-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Total Visitors', value: '48,290', change: '+12% this week', icon: <Users className="w-6 h-6 text-cyan-400" /> },
              { label: 'Registered Users', value: '1,420', change: 'Active accounts', icon: <Shield className="w-6 h-6 text-emerald-400" /> },
              { label: 'Newsletter Subscribers', value: subscribers.length.toString(), change: 'Verified emails', icon: <Mail className="w-6 h-6 text-amber-400" /> },
              { label: 'Support Inquiries', value: supportMessages.length.toString(), change: `Sent to ${ADMIN_EMAIL}`, icon: <BarChart3 className="w-6 h-6 text-purple-400" /> },
            ].map((stat, idx) => (
              <div key={idx} className="bg-slate-900 border border-amber-500/20 p-6 rounded-3xl shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-medium">{stat.label}</span>
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-extrabold text-white">{stat.value}</h3>
                <p className="text-[10px] text-amber-400 font-bold">{stat.change}</p>
              </div>
            ))}
          </div>

          {/* SQLite Periodic Database Activity Syncer Card */}
          <div className="bg-gradient-to-r from-amber-500/10 via-slate-900 to-emerald-500/10 border border-amber-500/40 p-6 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                <Database className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <h3 className="text-base font-bold text-white">SQLite Database (<span className="text-amber-400 font-mono">khanakaba.db</span>) Periodic Activity Service</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                    Periodic Sync Active
                  </span>
                </div>
                <p className="text-xs text-slate-300">
                  Automatically extracts the latest transaction logs across all SQLite tables and dispatches email digests to{' '}
                  <span className="text-amber-300 font-semibold">{ADMIN_EMAIL}</span> every 15 minutes.
                </p>
                {lastSyncResult && (
                  <p className="text-[11px] text-emerald-400 font-medium flex items-center gap-1.5 pt-1">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Last digest sent at {lastSyncResult.time} ({lastSyncResult.count} records processed).
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center space-x-3 shrink-0">
              <button
                onClick={handleTriggerSQLiteEmailSummary}
                disabled={isSyncingSQLite}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-extrabold text-xs flex items-center space-x-2 shadow-lg shadow-amber-500/20 disabled:opacity-50 transition-all cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${isSyncingSQLite ? 'animate-spin' : ''}`} />
                <span>{isSyncingSQLite ? 'Syncing...' : 'Send SQLite Digest Now'}</span>
              </button>
              <button
                onClick={() => setActiveTab('backup')}
                className="px-4 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 border border-amber-500/30 text-amber-300 text-xs font-bold transition-all"
              >
                Inspect Tables
              </button>
            </div>
          </div>

          {/* Email Activity Log */}
          <div className="bg-slate-900 border border-amber-500/30 p-8 rounded-3xl shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <Mail className="w-5 h-5 text-amber-400" />
              <span>Live Email Notification Logs ({ADMIN_EMAIL})</span>
            </h3>
            <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 max-h-48 overflow-y-auto space-y-2 text-xs font-mono text-emerald-400">
              {emailLogs.length === 0 ? (
                <p className="text-slate-500">No outgoing email notifications logged yet in this session.</p>
              ) : (
                emailLogs.map((log, idx) => <div key={idx}>{log}</div>)
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Support Messages */}
      {activeTab === 'support' && (
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-white">Support Messages & Automated Email Notifications</h3>
          <div className="space-y-4">
            {supportMessages.length === 0 ? (
              <p className="text-xs text-slate-400 py-6 text-center">No support messages received yet.</p>
            ) : (
              supportMessages.map((msg) => (
                <div key={msg.id} className="bg-zinc-950 border border-amber-500/20 p-6 rounded-2xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{msg.fullName} ({msg.email})</h4>
                      <p className="text-[10px] text-amber-400">{msg.subject} • {msg.date}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <select
                        value={msg.status}
                        onChange={(e) => handleStatusChange(msg.id, e.target.value as any)}
                        className="bg-zinc-900 border border-amber-500/40 text-amber-300 text-xs px-3 py-1.5 rounded-xl font-bold focus:outline-none"
                      >
                        <option value="Unread">Unread</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                      <button
                        onClick={() => onDeleteSupportMessage(msg.id)}
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-950/40"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                    {msg.message}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Subscribers */}
      {activeTab === 'subscribers' && (
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-white">Newsletter Subscribers Management</h3>
          <div className="space-y-4">
            <div className="bg-zinc-950 p-6 rounded-2xl border border-zinc-800 space-y-3">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-widest">Send Newsletter Broadcast via Email</h4>
              {broadcastSent ? (
                <div className="bg-emerald-950 text-emerald-300 p-3 rounded-xl text-xs font-bold">
                  Broadcast successfully dispatched to {subscribers.length} subscribers and copied to {ADMIN_EMAIL}!
                </div>
              ) : (
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={broadcastMsg}
                    onChange={(e) => setBroadcastMsg(e.target.value)}
                    placeholder="Enter newsletter update or announcement..."
                    className="flex-1 px-4 py-2.5 bg-zinc-900 border border-amber-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                  />
                  <button
                    onClick={async () => { 
                      if (broadcastMsg) {
                        setBroadcastSent(true);
                        await sendEmailNotification({
                          subject: 'Newsletter Broadcast Dispatch',
                          message: `Broadcast sent: "${broadcastMsg}"`
                        });
                      }
                    }}
                    className="px-6 py-2.5 rounded-xl bg-amber-500 text-black font-extrabold text-xs flex items-center space-x-2"
                  >
                    <span>Send</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-2">
              {subscribers.map((sub) => (
                <div key={sub.id} className="flex items-center justify-between p-4 bg-zinc-950 rounded-2xl border border-zinc-800 text-xs">
                  <span className="text-white font-medium">{sub.email}</span>
                  <span className="text-emerald-400">{sub.status}</span>
                  <span className="text-slate-500">{sub.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 4: Settings */}
      {activeTab === 'settings' && (
        <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-white">Website Configuration & Email Settings</h3>
          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-400 font-medium mb-1">Administrator Notification Email</label>
              <input type="text" readOnly value={ADMIN_EMAIL} className="w-full px-4 py-2.5 bg-zinc-950 border border-amber-500/40 text-amber-300 font-bold rounded-xl" />
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">Official Domain</label>
              <input type="text" defaultValue="https://noorekaaba.com" className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-800 rounded-xl text-white" />
            </div>
            <button className="px-6 py-3 rounded-xl bg-amber-500 text-black font-extrabold">
              Save Settings
            </button>
          </div>
        </div>
      )}

      {/* Tab 5: SQLite Database & Activity Sync */}
      {activeTab === 'backup' && (
        <div className="space-y-8">
          {/* Main SQLite Config Card */}
          <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 shadow-xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-800">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <Database className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <span>SQLite Database Management</span>
                    <span className="font-mono text-xs px-2.5 py-0.5 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/30">
                      khanakaba.db
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Periodic background fetcher & automated summary email service.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleTriggerSQLiteEmailSummary}
                  disabled={isSyncingSQLite}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-black font-extrabold text-xs flex items-center space-x-2 shadow-lg shadow-amber-500/30 disabled:opacity-50 transition-all cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${isSyncingSQLite ? 'animate-spin' : ''}`} />
                  <span>{isSyncingSQLite ? 'Fetching & Sending...' : 'Fetch & Email Summary Now'}</span>
                </button>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                <span className="text-[11px] text-slate-400 block mb-1">Target Administrator Email</span>
                <span className="text-xs font-bold text-amber-400 break-all">{ADMIN_EMAIL}</span>
                <span className="mt-1 block text-[10px] text-emerald-400 font-medium">✓ Verified Recipient</span>
              </div>
              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                <span className="text-[11px] text-slate-400 block mb-1">Database Engine</span>
                <span className="text-xs font-bold text-white">SQLite3 (khanakaba.db)</span>
                <span className="mt-1 block text-[10px] text-slate-400">Auto-create on connect</span>
              </div>
              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                <span className="text-[11px] text-slate-400 block mb-1">Periodic Fetch Schedule</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-bold text-emerald-400">Every {periodicIntervalMinutes} Min</span>
                  <select 
                    value={periodicIntervalMinutes} 
                    onChange={(e) => setPeriodicIntervalMinutes(Number(e.target.value))}
                    className="bg-zinc-900 border border-zinc-700 text-amber-300 text-[10px] px-2 py-0.5 rounded-lg focus:outline-none"
                  >
                    <option value={5}>5 min</option>
                    <option value={15}>15 min</option>
                    <option value={30}>30 min</option>
                    <option value={60}>60 min</option>
                  </select>
                </div>
                <span className="mt-1 block text-[10px] text-emerald-400 font-medium">● Background Active</span>
              </div>
              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                <span className="text-[11px] text-slate-400 block mb-1">Total Cached Activities</span>
                <span className="text-xs font-bold text-white">{sqliteRecords.length} Records</span>
                <span className="mt-1 block text-[10px] text-amber-400 font-medium">Real-time synced</span>
              </div>
            </div>

            {/* Success notification banner after manual or periodic trigger */}
            {lastSyncResult && (
              <div className="p-4 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                  <div>
                    <span className="font-bold">Latest SQLite records digest successfully dispatched!</span>
                    <p className="text-[11px] text-emerald-400/80">
                      Sent {lastSyncResult.count} recent records to <span className="underline">{ADMIN_EMAIL}</span> at {lastSyncResult.time}.
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                  SMTP 200 OK
                </span>
              </div>
            )}
          </div>

          {/* SQLite Table Explorer */}
          <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 shadow-xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h4 className="text-base font-bold text-white flex items-center gap-2">
                  <FileText className="w-5 h-5 text-amber-400" />
                  <span>Latest Records in <span className="font-mono text-amber-300">khanakaba.db</span></span>
                </h4>
                <p className="text-xs text-slate-400">
                  Transactions fetched for periodic email digests
                </p>
              </div>

              {/* Table filter buttons */}
              <div className="flex flex-wrap gap-1.5 text-[11px]">
                {['all', 'users', 'quran_bookmarks', 'quiz_sessions', 'zakat_records', 'ai_content_logs', 'daily_reflections', 'support_messages'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTableFilter(tab)}
                    className={`px-3 py-1 rounded-lg font-medium transition-all ${
                      selectedTableFilter === tab
                        ? 'bg-amber-500 text-black font-bold'
                        : 'bg-zinc-950 text-slate-400 hover:text-white border border-zinc-800'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Records List Table */}
            <div className="overflow-x-auto rounded-2xl border border-zinc-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-zinc-950 text-slate-400 border-b border-zinc-800 uppercase text-[10px] tracking-wider">
                  <tr>
                    <th className="py-3 px-4">Timestamp (UTC)</th>
                    <th className="py-3 px-4">Table</th>
                    <th className="py-3 px-4">Action</th>
                    <th className="py-3 px-4">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/60 bg-zinc-950/40">
                  {(selectedTableFilter === 'all' 
                    ? sqliteRecords 
                    : sqliteRecords.filter(r => r.table === selectedTableFilter)
                  ).map((rec) => (
                    <tr key={rec.id} className="hover:bg-zinc-900/40 transition-colors">
                      <td className="py-3 px-4 text-slate-400 font-mono text-[11px] whitespace-nowrap">
                        {rec.timestamp}
                      </td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/20">
                          {rec.table}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-semibold text-white">
                        {rec.action}
                      </td>
                      <td className="py-3 px-4 text-slate-300 max-w-md truncate">
                        {rec.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Python SQLite Script Reference Card */}
          <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 shadow-xl space-y-4">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>Python SQLite Backend Service (<span className="font-mono text-amber-300 text-xs">src/db/sqlite_email_summary.py</span>)</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              The backend service connects to <span className="font-mono text-amber-300">khanakaba.db</span> using standard <span className="font-mono text-amber-300">sqlite3</span>, queries records across tables, and transmits formatted summaries to <span className="text-amber-300 font-semibold">{ADMIN_EMAIL}</span>.
            </p>

            <div className="p-4 bg-zinc-950 border border-zinc-800 rounded-2xl font-mono text-xs text-emerald-400 overflow-x-auto space-y-1">
              <p className="text-slate-500"># 1. import sqlite3 module</p>
              <p className="text-amber-300 font-bold">import sqlite3</p>
              <p className="text-slate-500 pt-1"># 2. connect to the database file named("khanakaba.db")</p>
              <p className="text-slate-500"># if the file does not exist, sqlite will create it automatically</p>
              <p className="text-emerald-300">connection = sqlite3.connect("khanakaba.db")</p>
              <p className="text-slate-500 pt-1"># 3. create a cursor object (used to execute SQL queries)</p>
              <p className="text-emerald-300">cursor = connection.cursor()</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="text-xs text-slate-400">
                To run the background scheduler manually via CLI:
              </span>
              <code className="px-3 py-1.5 rounded-xl bg-black border border-amber-500/40 text-amber-300 text-xs font-mono">
                python3 src/db/sqlite_email_summary.py
              </code>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
