// frontend/src/pages/ProfileSend.jsx
import React, { useEffect, useState } from 'react';
import { getPublicProfile, sendAnonymousTo } from '../api';

export default function ProfileSend(){
  const [username, setUsername] = useState('');
  const [profile, setProfile] = useState(null);
  const [text, setText] = useState('');
  const [status, setStatus] = useState({ sent: false, loading: false, flagged: false, error: null });

  useEffect(() => {
    const u = window.location.pathname.replace(/^\/+|\/+$/g, '');
    setUsername(u);
    if (!u) return;
    (async () => {
      try {
        const data = await getPublicProfile(u);
        setProfile(data);
      } catch (err) {
        setProfile(null);
      }
    })();
  }, []);

  const handleSend = async () => {
    if (!text.trim()) return alert('Type a message first.');
    setStatus({ ...status, loading: true, error: null });
    try {
      const res = await sendAnonymousTo(username, text.trim());
      setStatus({ sent: true, loading: false, flagged: !!res.flagged, error: null });
      setText('');
    } catch (err) {
      setStatus({ ...status, loading: false, error: err?.response?.data?.message || 'Network error' });
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-16">
      <div className="card">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-xl" style={{background: profile?.color || '#7c5cff'}} />
          <div>
            <h2 className="text-xl font-bold">{profile?.username || username || 'Anonymous box'}</h2>
            <p className="text-sm opacity-80">{profile?.bio || 'Ask anonymously — no sign-in required.'}</p>
          </div>
        </div>

        {!status.sent ? (
          <>
            <textarea value={text} onChange={e => setText(e.target.value)} rows={6}
              className="w-full p-4 rounded-lg bg-transparent border border-white/10" placeholder="Type your anonymous message..."/>
            <div className="flex gap-3 mt-4">
              <button className="btn btn-primary" onClick={handleSend} disabled={status.loading}>
                {status.loading ? 'Sending…' : 'Send anonymously'}
              </button>
              <button className="btn btn-ghost" onClick={() => { navigator.clipboard?.writeText(`${window.location.origin}/${username}`); alert('Profile link copied'); }}>
                Copy profile link
              </button>
            </div>
            {status.error && <div className="text-sm text-red-400 mt-3">{status.error}</div>}
          </>
        ) : (
          <div className="text-center py-6">
            <div className="mx-auto w-20 h-20 rounded-xl flex items-center justify-center text-3xl font-bold" style={{background:'linear-gradient(90deg,#00d4ff,#7c5cff)', color:'#021124'}}>✓</div>
            <h3 className="text-xl mt-4">Thanks — your question is anonymous</h3>
            {status.flagged && <p className="text-sm text-yellow-300 mt-2">Note: message contained flagged words</p>}
            <div className="mt-4 flex gap-3 justify-center">
              <button className="btn btn-ghost" onClick={() => setStatus({ sent: false, loading: false, flagged: false, error: null })}>Send another</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
