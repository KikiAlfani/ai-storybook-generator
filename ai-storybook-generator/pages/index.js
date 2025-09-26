
import { useState } from 'react';
import { useRouter } from 'next/router';

const CHAR_OPTIONS = [
  { key: 'Kucing', icon: '🐱' },
  { key: 'Anjing', icon: '🐶' },
  { key: 'Kelinci', icon: '🐰' },
  { key: 'Burung', icon: '🐦' },
  { key: 'Robot', icon: '🤖' },
  { key: 'Peri', icon: '🧚' },
];

const THEMES = ['Petualangan Hutan', 'Petualangan Laut', 'Petualangan Luar Angkasa', 'Petualangan Kota'];

export default function Home() {
  const r = useRouter();
  const [form, setForm] = useState({
    child_name: '',
    father_name: '',
    mother_name: '',
    theme: THEMES[0],
    characters: []
  });
  const [error, setError] = useState('');

  const toggleChar = (c) => {
    setForm(prev => ({
      ...prev,
      characters: prev.characters.includes(c) ? prev.characters.filter(x=>x!==c) : [...prev.characters, c]
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.child_name || !form.father_name || !form.mother_name) {
      setError('Nama anak, ayah, dan ibu wajib diisi.');
      return;
    }
    // Pass via query (URL) to preview
    const payload = encodeURIComponent(JSON.stringify(form));
    r.push(`/preview?data=${payload}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="gradient-brand text-white">
        <div className="max-w-5xl mx-auto px-6 py-12">
          <h1 className="text-4xl md:text-5xl font-extrabold font-display leading-tight">AI Storybook Generator</h1>
          <p className="mt-3 text-white/90 max-w-2xl">Buat buku cerita anak yang dipersonalisasi secara otomatis. Cukup isi form, pratinjau cerita, dan unduh PDF-nya.</p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={submit} className="card">
            <h2 className="text-2xl font-bold mb-4">Data Anak</h2>
            <label className="label">Nama Anak*</label>
            <input className="input" value={form.child_name} onChange={e=>setForm({...form, child_name: e.target.value})} placeholder="Contoh: Aksa" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <label className="label">Nama Ayah*</label>
                <input className="input" value={form.father_name} onChange={e=>setForm({...form, father_name: e.target.value})} placeholder="Contoh: Budi" />
              </div>
              <div>
                <label className="label">Nama Ibu*</label>
                <input className="input" value={form.mother_name} onChange={e=>setForm({...form, mother_name: e.target.value})} placeholder="Contoh: Sari" />
              </div>
            </div>

            <label className="label mt-4">Tema Cerita</label>
            <select className="input" value={form.theme} onChange={e=>setForm({...form, theme: e.target.value})}>
              {THEMES.map(t=> <option key={t}>{t}</option>)}
            </select>

            <label className="label mt-4">Karakter Tambahan</label>
            <div className="grid grid-cols-3 gap-3">
              {CHAR_OPTIONS.map(c => (
                <button type="button" key={c.key} onClick={()=>toggleChar(c.key)} className={`btn ${form.characters.includes(c.key) ? 'btn-primary' : 'btn-secondary'}`}>
                  <span className="text-xl">{c.icon}</span>
                  <span className="ml-2">{c.key}</span>
                </button>
              ))}
            </div>

            {error && <p className="mt-4 text-rose-600">{error}</p>}

            <div className="mt-6 flex gap-3">
              <button className="btn btn-primary">Buat Pratinjau</button>
              <button type="reset" onClick={()=>{setForm({child_name:'',father_name:'',mother_name:'',theme:THEMES[0],characters:[]}); setError('')}} className="btn btn-secondary">Reset</button>
            </div>
          </form>

          <div className="card">
            <h2 className="text-2xl font-bold mb-4">Fitur</h2>
            <ul className="space-y-3 text-gray-700">
              <li>• Form sederhana dengan validasi.</li>
              <li>• Generator cerita 6–7 halaman dengan sisipan nama & tema.</li>
              <li>• Pratinjau cerita yang rapi dan nyaman dibaca.</li>
              <li>• Unduh sebagai PDF satu klik.</li>
              <li>• Opsional: aktifkan API OpenAI via <code>.env</code>.</li>
            </ul>
            <div className="mt-6 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-fuchsia-50 border border-blue-100">
              <p className="font-medium">Tips branding:</p>
              <p className="text-sm text-gray-700 mt-1">Ubah warna gradien di <code>styles/globals.css</code> untuk menyesuaikan identitas visual.</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-10 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} AI Storybook Generator
      </footer>
    </div>
  )
}
