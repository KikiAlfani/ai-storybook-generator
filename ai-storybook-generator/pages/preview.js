
import { useEffect, useMemo, useRef, useState } from 'react';
import StoryPage from '@/components/StoryPage';
import jsPDF from 'jspdf';

export default function Preview() {
  const [data, setData] = useState(null);
  const [pages, setPages] = useState([]);
  const [loading, setLoading] = useState(false);
  const docRef = useRef(null);

  useEffect(() => {
    const url = new URL(window.location.href);
    const raw = url.searchParams.get('data');
    try {
      const form = JSON.parse(decodeURIComponent(raw));
      setData(form);
      generate(form);
    } catch (e) {
      // ignore
    }
  }, []);

  const generate = async (form) => {
    setLoading(true);
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const json = await res.json();
    setPages(json.pages || []);
    setLoading(false);
  };

  const downloadPDF = () => {
    if (!pages.length) return;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const margin = 40;
    const width = doc.internal.pageSize.getWidth() - margin*2;
    const title = `Cerita ${data.child_name}`;
    doc.setFont('Times', 'Bold');
    doc.setFontSize(20);
    doc.text(title, margin, 60);
    doc.setFont('Times', 'Normal');
    doc.setFontSize(12);

    pages.forEach((p, idx) => {
      const yStart = idx === 0 ? 90 : 60;
      if (idx !== 0) doc.addPage();
      const header = `Halaman ${idx + 1}`;
      doc.setFont('Times', 'Bold');
      doc.text(header, margin, yStart);
      doc.setFont('Times', 'Normal');
      const lines = doc.splitTextToSize(p, width);
      doc.text(lines, margin, yStart + 24, { lineHeightFactor: 1.6 });
    });
    doc.save(`${title}.pdf`);
  };

  if (!data) {
    return <div className="min-h-screen flex items-center justify-center">Data tidak ditemukan.</div>
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="gradient-brand text-white">
        <div className="max-w-5xl mx-auto px-6 py-10">
          <h1 className="text-3xl md:text-4xl font-extrabold">Pratinjau Cerita</h1>
          <p className="text-white/90 mt-2">Tema: <b>{data.theme}</b> · Karakter: {(data.characters||[]).join(', ') || '-'}</p>
          <div className="mt-4 flex gap-3">
            <a href="/" className="btn btn-secondary">← Ubah Data</a>
            <button onClick={downloadPDF} className="btn btn-primary">⬇ Unduh PDF</button>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10" ref={docRef}>
        {loading && <p>Menghasilkan cerita...</p>}
        {!loading && pages.map((p, i) => <StoryPage key={i} index={i} text={p} />)}
      </main>
    </div>
  )
}
