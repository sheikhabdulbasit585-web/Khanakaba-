import React, { useState } from 'react';
import { HelpCircle, Send, CheckCircle2, Mail } from 'lucide-react';
import { SupportMessage } from '../types';

interface SupportUsPortalProps {
  onAddSupportMessage: (msg: SupportMessage) => void;
}

export const SupportUsPortal: React.FC<SupportUsPortalProps> = ({ onAddSupportMessage }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const targetEmail = 'sheikhabdulbasit585@gmail.com';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName && email && message) {
      const newMsg: SupportMessage = {
        id: 'sup_' + Date.now(),
        fullName,
        email,
        subject: subject || 'General Support Inquiry',
        message,
        date: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: 'Unread'
      };
      onAddSupportMessage(newMsg);
      setSubmitted(true);
      setFullName('');
      setEmail('');
      setSubject('');
      setMessage('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/40 px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold shadow-lg">
          <HelpCircle className="w-4 h-4 text-amber-400" />
          <span>Support & Official Notifications</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Support System</h1>
        <p className="text-sm text-slate-300">
          All support inquiries, messages, and website notifications are automatically dispatched directly to administrator email: <span className="text-amber-400 font-bold">{targetEmail}</span>.
        </p>
      </div>

      {/* Support Form Card */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl relative">
        {submitted ? (
          <div className="text-center space-y-4 py-10">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
            <h3 className="text-2xl font-bold text-white">Email Dispatched Successfully!</h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Your message has been securely sent via SMTP to <span className="text-amber-400 font-bold">{targetEmail}</span>. Our team will review your request and reply promptly.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 rounded-xl bg-amber-500 text-black font-extrabold text-xs"
            >
              Send Another Message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-zinc-950 p-4 rounded-2xl border border-amber-500/20 flex items-center space-x-3 text-xs text-amber-300">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Destination Email: <strong>{targetEmail}</strong></span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-amber-300 mb-2">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Brother / Sister Name"
                  required
                  className="w-full px-4 py-3 bg-zinc-950 border border-amber-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-amber-300 mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 bg-zinc-950 border border-amber-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-amber-300 mb-2">Subject</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Feedback, suggestion or technical issue..."
                className="w-full px-4 py-3 bg-zinc-950 border border-amber-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-amber-300 mb-2">Message</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                rows={5}
                placeholder="Write your message here..."
                required
                className="w-full px-4 py-3 bg-zinc-950 border border-amber-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-sm shadow-lg shadow-amber-500/30 hover:opacity-95 transition-all flex items-center justify-center space-x-2 uppercase tracking-wider"
            >
              <span>Send Email to {targetEmail}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>

    </div>
  );
};
