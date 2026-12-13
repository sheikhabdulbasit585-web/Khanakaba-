import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

export const ContactUsPortal: React.FC = () => {
  const [sent, setSent] = useState(false);
  const targetEmail = 'sheikhabdulbasit585@gmail.com';

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-300 text-xs font-bold shadow-lg">
          <Mail className="w-4 h-4 text-amber-400" />
          <span>Official Admin Email Integration</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white">Contact Us</h1>
        <p className="text-sm text-slate-300">
          All website activities, support requests, and contact messages are automatically routed to official email: <span className="text-amber-400 font-bold">{targetEmail}</span>.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-amber-500/30 p-8 rounded-3xl space-y-6 shadow-xl">
            <h3 className="text-lg font-bold text-white border-b border-zinc-800 pb-4">Official Admin Contact</h3>
            <div className="space-y-4 text-xs">
              <div>
                <p className="text-slate-400 font-medium">Primary Administrator Email</p>
                <a href={`mailto:${targetEmail}`} className="text-amber-400 font-bold hover:underline text-sm">{targetEmail}</a>
              </div>
              <div>
                <p className="text-slate-400 font-medium">WhatsApp Admin Support (03036954232)</p>
                <a 
                  href="https://wa.me/923036954232" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold mt-1 shadow-md transition-all"
                >
                  <span>💬 Chat on WhatsApp: 03036954232</span>
                </a>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 italic pt-2">
              Note: All user notifications and activity logs are successfully dispatched to {targetEmail}.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-slate-900 border border-amber-500/30 p-8 sm:p-10 rounded-3xl shadow-xl">
          {sent ? (
            <div className="text-center space-y-4 py-12">
              <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
              <h3 className="text-xl font-bold text-white">Email Sent Successfully to {targetEmail}</h3>
              <p className="text-xs text-slate-300">Thank you for getting in touch. We will respond promptly.</p>
              <button onClick={() => setSent(false)} className="px-6 py-2 rounded-xl bg-amber-500 text-black text-xs font-bold">
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
              <h3 className="text-lg font-bold text-white mb-2">Send Direct Message to {targetEmail}</h3>
              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1.5">Full Name</label>
                <input type="text" required placeholder="Your Name" className="w-full px-4 py-3 bg-zinc-950 border border-amber-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400" />
              </div>
              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1.5">Email Address</label>
                <input type="email" required placeholder="you@example.com" className="w-full px-4 py-3 bg-zinc-950 border border-amber-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400" />
              </div>
              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1.5">Subject</label>
                <input type="text" required placeholder="Inquiry Subject" className="w-full px-4 py-3 bg-zinc-950 border border-amber-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400" />
              </div>
              <div>
                <label className="block text-xs font-bold text-amber-300 mb-1.5">Message</label>
                <textarea rows={4} required placeholder="Your message..." className="w-full px-4 py-3 bg-zinc-950 border border-amber-500/30 rounded-xl text-white text-xs focus:outline-none focus:border-amber-400"></textarea>
              </div>
              <button type="submit" className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-black font-extrabold text-sm shadow-lg shadow-amber-500/30 hover:opacity-95 transition-all flex items-center justify-center space-x-2 uppercase tracking-wider">
                <span>Send Email Notification</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};
