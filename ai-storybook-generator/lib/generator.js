
export async function generateStoryFallback({ child_name, father_name, mother_name, theme, characters }) {
  // Simple template-based "AI" with slight randomness
  const chars = (characters || []).length ? characters.join(', ') : 'teman-teman kecil';
  const pages = [];
  const arc = [
    'Pendahuluan',
    'Masalah Muncul',
    'Awal Petualangan',
    'Tantangan',
    'Puncak Petualangan',
    'Penyelesaian',
    'Pelajaran Moral'
  ];

  const ideas = {
    'Petualangan Hutan': [
      `Di sebuah pagi cerah, ${child_name} bersama ${chars} bersiap menjelajah hutan belakang rumah. ${father_name} dan ${mother_name} berpesan agar selalu hati-hati dan saling menjaga.`,
      `Tiba-tiba mereka mendengar suara ranting patah. Seekor anak rusa tersesat! ${child_name} bingung, apakah harus kembali atau menolong?`,
      `Mereka sepakat menolong. ${child_name} memimpin, ${chars} mengumpulkan petunjuk: jejak kaki, daun terinjak, dan aliran sungai kecil.`,
      `Hujan rintik turun. Jalan licin, tapi mereka tetap sabar dan saling menyemangati. ${child_name} mengingat pesan ${father_name} tentang kompas dan arah mata angin.`,
      `Akhirnya terdengar suara induk rusa dari kejauhan. Dengan perlahan, mereka mengantar anak rusa menuju padang ilalang tempat keluarganya menunggu.`,
      `Anak rusa kembali pada ibunya. ${child_name} belajar bahwa keberanian adalah juga tentang berhati-hati dan bekerja sama.`,
      `Setibanya di rumah, ${mother_name} tersenyum bangga. Pelajarannya: jika kita kompak dan peduli, masalah besar jadi terasa kecil.`
    ],
    'Petualangan Laut': [
      `${child_name} bermimpi menjadi penjelajah samudra. Bersama ${chars}, ia membuat perahu kecil dari kayu yang dibantu oleh ${father_name}.`,
      `Saat mencoba perahu di teluk, angin berubah kencang. Ombak membawa mereka menjauh dari dermaga!`,
      `Mereka menenangkan diri. ${child_name} membagi tugas: ada yang dayung, ada yang memantau awan, ada yang menjaga peta buatan ${mother_name}.`,
      `Kompas menunjuk arah barat, tapi arus menentang. ${child_name} mengingat teknik mendayung bergantian agar tidak cepat lelah.`,
      `Di tengah perjuangan, mereka melihat mercusuar. Harapan tumbuh, semangat kembali.`,
      `Perahu berhasil merapat. Penjaga mercusuar memuji kerja sama mereka.`,
      `Pelajarannya: berani bukan melawan alam, tapi menghormatinya dan saling menguatkan.`
    ],
    'Petualangan Luar Angkasa': [
      `${child_name} dan ${chars} membuat roket karton. ${father_name} membantu merakit, ${mother_name} menyiapkan bekal.`,
      `Dalam imajinasi mereka, roket melesat! Planet pertama gelap dan sepi, lampu roket berkedip.`,
      `Panel tenaga surya hampir habis. Mereka berdiskusi, mencari sudut terbaik agar panel kena matahari.`,
      `Dengan sabar menunggu, listrik kembali. Mereka menolong robot kecil yang kehabisan daya.`,
      `Robot menunjukkan peta bintang menuju stasiun perbaikan. Semua bekerja bersama.`,
      `Roket mendarat mulus. Mereka mengucapkan terima kasih pada robot.`,
      `Moralnya: pengetahuan kecil yang dibagi bersama bisa menyelamatkan hari.`
    ],
    'Petualangan Kota': [
      `Akan ada festival kota! ${child_name} dan ${chars} ingin ikut lomba gerak jalan. ${mother_name} menyiapkan minum, ${father_name} melatih pemanasan.`,
      `Di rute lomba, salah satu teman hampir menyerah. Matahari terik, langkah melambat.`,
      `Mereka kompak menyesuaikan ritme, saling menyemangati dengan yel-yel buatan ${child_name}.`,
      `Di tanjakan terakhir, mereka bergantian membawa tas air.`,
      `Sorak-sorai penonton memberi tenaga baru. Mereka menuntaskan rute dengan senyum.`,
      `Panitia memuji kekompakan mereka, bukan hanya kecepatan.`,
      `Pelajarannya: bersama, kita bisa lebih jauh—bukan paling cepat, tapi paling kompak.`
    ]
  };

  const picked = ideas[theme] || ideas['Petualangan Hutan'];
  for (let i = 0; i < picked.length; i++) {
    pages.push(picked[i]);
  }
  return pages;
}

export async function generateStory({ child_name, father_name, mother_name, theme, characters }) {
  // If OPENAI_API_KEY provided, try calling OpenAI; fallback otherwise
  if (process.env.OPENAI_API_KEY) {
    try {
      const prompt = `Buat cerita anak 6-7 paragraf berbahasa Indonesia. Struktur: Pendahuluan → Masalah → Awal Petualangan → Tantangan → Puncak → Penyelesaian → Pelajaran. Sisipkan nama: anak=${child_name}, ayah=${father_name}, ibu=${mother_name}, tema=${theme}, karakter tambahan=${(characters||[]).join(', ')}. Tiap paragraf maksimal 80 kata.`;

      // Lazy import to avoid bundling issues if not used
      const { default: fetch } = await import('node-fetch');
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.7
        })
      });
      const data = await res.json();
      const txt = data?.choices?.[0]?.message?.content || '';
      const pages = txt.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean);
      if (pages.length >= 6) return pages.slice(0, 7);
    } catch (e) {
      // fall through
    }
  }
  return generateStoryFallback({ child_name, father_name, mother_name, theme, characters });
}
