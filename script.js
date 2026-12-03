// DATA KISI-KISI & SOAL KIMIA KELAS XI (PAS GANJIL 2026/2027)
const KIMIA_SUMMARY = {
  title: "Ringkasan Kilat Kimia Kelas XI (PAS Ganjil)",
  sections: [
    {
      category: "1. Ikatan Kimia",
      points: [
        "**Ikatan ion**: serah terima elektron antara **logam** (golongan IA, IIA) dan **nonlogam** (VIIA, VIA). Logam menjadi kation (+), nonlogam menjadi anion (−). Contoh: Mg (2 8 2) + Cl (2 8 7) → MgCl₂.",
        "**Ikatan kovalen**: pemakaian bersama pasangan elektron antara **nonlogam dengan nonlogam**. Aturan oktet: 8 elektron valensi (duplet untuk H).",
        "**Kovalen koordinasi**: pasangan elektron ikatan berasal dari **satu atom saja** (atom donor yang punya PEB). Atom penerima harus kekurangan elektron / punya orbital kosong.",
        "  • Contoh: NH₄⁺ (NH₃ + H⁺), H₃O⁺ (H₂O + H⁺), SO₃, NH₃BF₃.",
        "**Sifat senyawa ion**: titik leleh & titik didih **tinggi**, padatan tidak menghantarkan listrik, **lelehan/larutan menghantarkan**, rapuh.",
        "**Sifat senyawa kovalen**: titik leleh & titik didih **rendah**, umumnya tidak menghantarkan listrik (kecuali yang terionisasi dalam air, mis. HCl).",
        "**Konfigurasi elektron ion**: kation melepas elektron, jumlah elektron = Z − muatan. Anion menerima elektron, jumlah elektron = Z + muatan. Contoh: ion X²⁻ dengan 18 elektron → Z = 16."
      ]
    },
    {
      category: "2. Persamaan Reaksi & Konsep Mol",
      points: [
        "**Menyetarakan reaksi**: jumlah tiap atom di kiri = di kanan. Mulai dari atom yang muncul paling sedikit, atom O/H terakhir. **Koefisien = perbandingan mol = perbandingan volume gas** (suhu & tekanan sama).",
        "**Konsep mol**: 1 mol = 6,02 × 10²³ partikel.",
        "  • mol = massa / Mr  •  mol = partikel / 6,02×10²³",
        "  • Volume gas **STP (0 °C, 1 atm)**: V = mol × 22,4 L.  **RTP (25 °C, 1 atm)**: V = mol × 24 L.",
        "**Hukum Avogadro**: pada P dan T sama, volume gas sebanding dengan jumlah molekulnya. V₁/V₂ = n₁/n₂.",
        "**Mr senyawa hidrat**: Mr garam anhidrat + x · Mr H₂O (Mr H₂O = 18). Contoh: CuSO₄·5H₂O = 159,5 + 90 = 249,5.",
        "**Menentukan x (air kristal)**: hitung mol garam anhidrat sisa pemanasan dan mol air yang hilang (selisih massa), lalu x = mol air / mol garam."
      ]
    },
    {
      category: "3. Stoikiometri & Pereaksi Pembatas",
      points: [
        "**Langkah umum**: (1) setarakan reaksi, (2) ubah data zat yang diketahui menjadi mol, (3) bandingkan dengan **koefisien**, (4) ubah mol zat yang ditanya menjadi massa / volume.",
        "**Menentukan Ar logam**: dari mol H₂ dan perbandingan koefisien, cari mol logam, lalu Ar = massa / mol.",
        "**Pereaksi pembatas** = pereaksi yang **habis lebih dulu**. Cara: bagi mol tiap pereaksi dengan koefisiennya; **hasil bagi terkecil** adalah pereaksi pembatas.",
        "  • Jumlah produk dan sisa pereaksi **selalu dihitung dari pereaksi pembatas**."
      ]
    },
    {
      category: "4. Termokimia",
      points: [
        "**Eksoterm**: sistem **melepas** kalor ke lingkungan, suhu lingkungan naik, ΔH < 0 (negatif). Contoh: pembakaran, respirasi, netralisasi, pelarutan NaOH.",
        "**Endoterm**: sistem **menyerap** kalor dari lingkungan, suhu lingkungan turun, ΔH > 0 (positif). Contoh: fotosintesis, pelarutan KNO₃ / NH₄NO₃, penguraian CaCO₃, cold pack.",
        "**Diagram tingkat energi**: produk lebih tinggi dari pereaksi → endoterm. Produk lebih rendah → eksoterm. ΔH = H produk − H pereaksi.",
        "**Persamaan termokimia**: ΔH berlaku sesuai koefisien reaksi (per mol seperti yang tertulis). Jika koefisien dikali n, ΔH dikali n. Jika reaksi dibalik, tanda ΔH dibalik.",
        "**Hukum Hess**: ΔH reaksi hanya bergantung pada keadaan awal dan akhir. Jumlahkan persamaan yang diketahui (balik / kalikan bila perlu) sampai menjadi reaksi target.",
        "**Energi ikatan**: ΔH = Σ energi ikatan **pereaksi** (diputus) − Σ energi ikatan **produk** (dibentuk).",
        "**Entalpi pembentukan standar (ΔHf°)**: ΔH reaksi = Σ ΔHf° produk − Σ ΔHf° pereaksi (dikali koefisien).",
        "**Kalor reaksi**: q = mol × |ΔH| (per mol zat yang diketahui, sesuaikan dengan koefisien persamaan termokimia)."
      ]
    },
    {
      category: "5. Laju Reaksi",
      points: [
        "**Laju reaksi** = perubahan konsentrasi pereaksi (berkurang) atau produk (bertambah) per satuan waktu. v = −Δ[pereaksi]/Δt = +Δ[produk]/Δt. Satuan: M/s.",
        "  • Perbandingan laju tiap zat = perbandingan koefisiennya.",
        "**Faktor yang mempercepat reaksi**: konsentrasi lebih besar, suhu lebih tinggi, luas permukaan lebih besar (serbuk > keping), dan katalis.",
        "  • Pada data percobaan, bandingkan dua percobaan yang **hanya berbeda satu variabel**.",
        "**Katalis**: mempercepat reaksi dengan **menurunkan energi aktivasi** (Ea), tidak ikut habis bereaksi, dan **tidak mengubah ΔH**.",
        "**Persamaan laju**: v = k[A]ˣ[B]ʸ. Orde ditentukan dari **data eksperimen**, bukan dari koefisien.",
        "  • Jika [A] naik 2× dan laju naik 4× → orde 2. Naik 2× dan laju naik 2× → orde 1. Laju tetap → orde 0.",
        "  • Orde total = x + y."
      ]
    },
    {
      category: "6. Kesetimbangan Kimia",
      points: [
        "**Kesetimbangan dinamis**: laju reaksi maju = laju reaksi balik; konsentrasi zat tetap (bukan berhenti bereaksi).",
        "**Asas Le Chatelier**: jika kesetimbangan diganggu, sistem bergeser untuk **mengurangi gangguan**.",
        "  • [Zat] ditambah → geser ke sisi lawan. Suhu naik → geser ke arah endoterm.",
        "  • Tekanan naik (volume turun) → geser ke sisi dengan **jumlah mol gas lebih kecil**. Jika jumlah mol gas sama, tidak bergeser.",
        "  • **Katalis tidak menggeser kesetimbangan**, hanya mempercepat tercapainya kesetimbangan.",
        "**Tetapan kesetimbangan (Kc)** = [produk] pangkat koefisien / [pereaksi] pangkat koefisien. Gunakan **konsentrasi (M = mol/volume)**. Zat padat dan cairan murni tidak dimasukkan."
      ]
    }
  ]
};

const KIMIA_QUESTIONS = [
  {
    id: 1, category: "Ikatan Kimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan rumus senyawa dan jenis ikatan dari nomor atom dua unsur",
    stimulus: "Unsur X memiliki nomor atom 12 dan unsur Y memiliki nomor atom 17.",
    question: "Rumus senyawa dan jenis ikatan yang terbentuk antara X dan Y adalah...",
    options: [
      { key: "A", text: "XY, ikatan ion" },
      { key: "B", text: "XY₂, ikatan ion" },
      { key: "C", text: "X₂Y, ikatan kovalen" },
      { key: "D", text: "XY₂, ikatan kovalen" }
    ],
    answer: "B",
    explanation: "X (Z = 12) = 2 8 2, melepas 2 elektron menjadi X²⁺ (logam). Y (Z = 17) = 2 8 7, menerima 1 elektron menjadi Y⁻ (nonlogam). Agar netral dibutuhkan 1 X²⁺ dan 2 Y⁻ → XY₂. Ikatan antara logam dan nonlogam adalah ikatan ion."
  },
  {
    id: 2, category: "Ikatan Kimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan ikatan kovalen koordinasi dari struktur Lewis",
    stimulus: "Struktur Lewis H₂O memperlihatkan atom O memiliki 2 pasang elektron bebas (PEB), sedangkan ion H⁺ tidak memiliki elektron sama sekali (orbital kosong).",
    question: "Berdasarkan struktur Lewis tersebut, spesi yang mengandung ikatan kovalen koordinasi adalah...",
    options: [
      { key: "A", text: "CH₄" },
      { key: "B", text: "H₃O⁺" },
      { key: "C", text: "HCl" },
      { key: "D", text: "H₂O" }
    ],
    answer: "B",
    explanation: "Pada H₃O⁺, satu PEB milik atom O dipakai bersama dengan H⁺ yang tidak punya elektron. Pasangan elektron ikatan berasal dari satu atom (O) saja, sehingga terbentuk ikatan kovalen koordinasi."
  },
  {
    id: 3, category: "Ikatan Kimia", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan jenis ikatan dari tabel titik leleh dan daya hantar listrik",
    stimulus: "Data sifat dua senyawa:\n\n| Senyawa | Titik leleh | Daya hantar padatan | Daya hantar lelehan |\n| :--- | :---: | :---: | :---: |\n| P | 801 °C | Tidak menghantar | Menghantar |\n| Q | −114 °C | Tidak menghantar | Tidak menghantar |",
    question: "Jenis ikatan yang terdapat pada senyawa P dan Q berturut-turut adalah...",
    options: [
      { key: "A", text: "Kovalen dan ion" },
      { key: "B", text: "Ion dan ion" },
      { key: "C", text: "Ion dan kovalen" },
      { key: "D", text: "Kovalen dan kovalen" }
    ],
    answer: "C",
    explanation: "P: titik leleh tinggi, lelehannya menghantarkan listrik (ada ion bebas) → senyawa ion. Q: titik leleh sangat rendah dan lelehannya tidak menghantarkan listrik (tidak ada ion) → senyawa kovalen."
  },
  {
    id: 4, category: "Ikatan Kimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan nomor atom unsur dari konfigurasi elektron ion",
    stimulus: "Ion X²⁻ memiliki konfigurasi elektron 2 8 8.",
    question: "Nomor atom unsur X adalah...",
    options: [
      { key: "A", text: "14" },
      { key: "B", text: "16" },
      { key: "C", text: "18" },
      { key: "D", text: "20" }
    ],
    answer: "B",
    explanation: "Konfigurasi 2 8 8 = 18 elektron. Ion X²⁻ telah menerima 2 elektron, sehingga atom netral X memiliki 18 − 2 = 16 elektron. Nomor atom = jumlah proton = 16."
  },
  {
    id: 5, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan perbandingan koefisien pada reaksi pembakaran etanol",
    stimulus: "Etanol (C₂H₅OH) dibakar sempurna dengan gas oksigen menghasilkan gas karbon dioksida dan uap air.",
    question: "Perbandingan koefisien C₂H₅OH : O₂ : CO₂ : H₂O pada persamaan reaksi setara adalah...",
    options: [
      { key: "A", text: "1 : 2 : 2 : 3" },
      { key: "B", text: "1 : 3 : 2 : 3" },
      { key: "C", text: "2 : 3 : 4 : 6" },
      { key: "D", text: "1 : 3 : 3 : 2" }
    ],
    answer: "B",
    explanation: "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. C: 2 = 2, H: 6 = 6, O: 1 + 6 = 4 + 3 = 7. Perbandingan koefisien = 1 : 3 : 2 : 3."
  },
  {
    id: 6, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan koefisien zat hasil reaksi pada penyetaraan reaksi",
    stimulus: "Persamaan reaksi (belum setara):\nAl + H₂SO₄ → Al₂(SO₄)₃ + H₂",
    question: "Setelah disetarakan, koefisien reaksi H₂ adalah...",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" }
    ],
    answer: "C",
    explanation: "Reaksi setara: 2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂. Al₂(SO₄)₃ butuh 3 SO₄, maka H₂SO₄ = 3, sehingga H = 6 dan H₂ = 3."
  },
  {
    id: 7, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan jumlah atom gas lain pada kondisi yang sama (Hukum Avogadro)",
    stimulus: "Pada suhu dan tekanan tertentu, 4 L gas CH₄ mengandung 3,01 × 10²² molekul.",
    question: "Pada suhu dan tekanan yang sama, jumlah atom dalam 6 L gas NH₃ adalah...",
    options: [
      { key: "A", text: "4,515 × 10²² atom" },
      { key: "B", text: "9,03 × 10²² atom" },
      { key: "C", text: "1,806 × 10²³ atom" },
      { key: "D", text: "2,709 × 10²³ atom" }
    ],
    answer: "C",
    explanation: "Volume sebanding dengan jumlah molekul: molekul NH₃ = 6/4 × 3,01 × 10²² = 4,515 × 10²². Setiap molekul NH₃ terdiri dari 4 atom (1 N + 3 H), jadi jumlah atom = 4 × 4,515 × 10²² = 1,806 × 10²³ atom."
  },
  {
    id: 8, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menghitung Mr garam hidrat",
    stimulus: "Garam terusi memiliki rumus kimia CuSO₄·5H₂O. (Ar H = 1; O = 16; S = 32; Cu = 63,5)",
    question: "Massa molekul relatif (Mr) garam tersebut adalah...",
    options: [
      { key: "A", text: "159,5" },
      { key: "B", text: "177,5" },
      { key: "C", text: "249,5" },
      { key: "D", text: "339,5" }
    ],
    answer: "C",
    explanation: "Mr CuSO₄ = 63,5 + 32 + 4(16) = 159,5. Mr 5H₂O = 5 × 18 = 90. Mr CuSO₄·5H₂O = 159,5 + 90 = 249,5."
  },
  {
    id: 9, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menghitung volume gas CO₂ dari massa es kering",
    stimulus: "Es kering adalah CO₂ padat yang menyublim menjadi gas CO₂. Sebanyak 66 gram es kering menyublim seluruhnya. (Ar C = 12; O = 16)",
    question: "Volume gas CO₂ yang dihasilkan pada keadaan standar (STP) adalah...",
    options: [
      { key: "A", text: "22,4 L" },
      { key: "B", text: "33,6 L" },
      { key: "C", text: "44,8 L" },
      { key: "D", text: "67,2 L" }
    ],
    answer: "B",
    explanation: "Mr CO₂ = 44. mol = 66/44 = 1,5 mol. Volume STP = 1,5 × 22,4 = 33,6 L."
  },
  {
    id: 10, category: "Persamaan Reaksi & Mol", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan Mr gas dari data massa dan volume gas pembanding",
    stimulus: "Pada suhu dan tekanan yang sama:\n• 2 L gas X memiliki massa 14 gram\n• 1 L gas O₂ memiliki massa 4 gram\n(Ar O = 16)",
    question: "Massa molekul relatif (Mr) gas X adalah...",
    options: [
      { key: "A", text: "14" },
      { key: "B", text: "28" },
      { key: "C", text: "56" },
      { key: "D", text: "112" }
    ],
    answer: "C",
    explanation: "Pada P dan T sama, perbandingan mol = perbandingan volume. mol O₂ = 4/32 = 0,125 mol (1 L), maka 2 L gas X = 0,25 mol. Mr X = 14 / 0,25 = 56."
  },
  {
    id: 11, category: "Persamaan Reaksi & Mol", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan nilai x pada rumus senyawa hidrat dari data pemanasan",
    stimulus: "Sebanyak 24,6 gram kristal MgSO₄·xH₂O dipanaskan hingga semua air kristalnya menguap. Massa padatan MgSO₄ yang tersisa adalah 12 gram. (Ar H = 1; O = 16; Mg = 24; S = 32)",
    question: "Nilai x pada rumus hidrat tersebut adalah...",
    options: [
      { key: "A", text: "3" },
      { key: "B", text: "5" },
      { key: "C", text: "7" },
      { key: "D", text: "10" }
    ],
    answer: "C",
    explanation: "Mr MgSO₄ = 120, mol = 12/120 = 0,1 mol. Massa air = 24,6 − 12 = 12,6 g, mol air = 12,6/18 = 0,7 mol. x = 0,7 / 0,1 = 7."
  },
  {
    id: 12, category: "Stoikiometri", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menghitung massa pereaksi dari massa produk",
    stimulus: "Logam magnesium dibakar menurut persamaan reaksi:\n2Mg + O₂ → 2MgO\n(Ar Mg = 24; O = 16)",
    question: "Massa magnesium yang diperlukan untuk menghasilkan 20 gram MgO adalah...",
    options: [
      { key: "A", text: "6 gram" },
      { key: "B", text: "12 gram" },
      { key: "C", text: "24 gram" },
      { key: "D", text: "40 gram" }
    ],
    answer: "B",
    explanation: "Mr MgO = 40, mol MgO = 20/40 = 0,5 mol. Perbandingan koefisien Mg : MgO = 2 : 2, maka mol Mg = 0,5 mol. Massa Mg = 0,5 × 24 = 12 gram."
  },
  {
    id: 13, category: "Stoikiometri", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan volume gas NH₃ dari persamaan reaksi",
    stimulus: "Amonia dibuat dengan proses Haber:\nN₂(g) + 3H₂(g) → 2NH₃(g)\nSebanyak 14 gram gas N₂ direaksikan dengan gas H₂ berlebih. (Ar N = 14)",
    question: "Volume gas NH₃ yang terbentuk pada keadaan standar (STP) adalah...",
    options: [
      { key: "A", text: "11,2 L" },
      { key: "B", text: "22,4 L" },
      { key: "C", text: "33,6 L" },
      { key: "D", text: "44,8 L" }
    ],
    answer: "B",
    explanation: "mol N₂ = 14/28 = 0,5 mol. Perbandingan N₂ : NH₃ = 1 : 2, maka mol NH₃ = 1 mol. Volume STP = 1 × 22,4 = 22,4 L."
  },
  {
    id: 14, category: "Stoikiometri", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan Ar logam dari massa logam dan mol gas hidrogen",
    stimulus: "Sebanyak 6,5 gram logam L (bervalensi 2) bereaksi dengan larutan HCl berlebih:\nL + 2HCl → LCl₂ + H₂\nGas H₂ yang dihasilkan sebanyak 0,1 mol.",
    question: "Massa atom relatif (Ar) logam L adalah...",
    options: [
      { key: "A", text: "32,5" },
      { key: "B", text: "65" },
      { key: "C", text: "130" },
      { key: "D", text: "6,5" }
    ],
    answer: "B",
    explanation: "Perbandingan koefisien L : H₂ = 1 : 1, maka mol L = 0,1 mol. Ar L = massa / mol = 6,5 / 0,1 = 65."
  },
  {
    id: 15, category: "Stoikiometri", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan pereaksi pembatas dan zat sisa dari jumlah mol pereaksi",
    stimulus: "Sebanyak 2 mol gas N₂ direaksikan dengan 3 mol gas H₂ menurut reaksi:\nN₂(g) + 3H₂(g) → 2NH₃(g)",
    question: "Pereaksi pembatas dan zat yang tersisa setelah reaksi adalah...",
    options: [
      { key: "A", text: "N₂ sebagai pembatas, sisa H₂ 3 mol" },
      { key: "B", text: "H₂ sebagai pembatas, sisa N₂ 1 mol" },
      { key: "C", text: "H₂ sebagai pembatas, sisa N₂ 0,5 mol" },
      { key: "D", text: "Keduanya habis bereaksi" }
    ],
    answer: "B",
    explanation: "Bagi mol dengan koefisien: N₂ = 2/1 = 2 dan H₂ = 3/3 = 1. Hasil bagi terkecil adalah H₂, jadi H₂ pereaksi pembatas. 3 mol H₂ bereaksi dengan 1 mol N₂, sehingga N₂ tersisa 2 − 1 = 1 mol."
  },
  {
    id: 16, category: "Stoikiometri", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan massa CO₂ yang terbentuk pada pembakaran metana dengan pereaksi pembatas",
    stimulus: "Sebanyak 16 gram CH₄ dibakar dengan 48 gram O₂:\nCH₄ + 2O₂ → CO₂ + 2H₂O\n(Ar H = 1; C = 12; O = 16)",
    question: "Massa CO₂ yang terbentuk adalah...",
    options: [
      { key: "A", text: "22 gram" },
      { key: "B", text: "33 gram" },
      { key: "C", text: "44 gram" },
      { key: "D", text: "66 gram" }
    ],
    answer: "B",
    explanation: "mol CH₄ = 16/16 = 1 mol; mol O₂ = 48/32 = 1,5 mol. Perbandingan: CH₄ = 1/1 = 1, O₂ = 1,5/2 = 0,75. O₂ adalah pereaksi pembatas. mol CO₂ = ½ × 1,5 = 0,75 mol. Massa CO₂ = 0,75 × 44 = 33 gram."
  },
  {
    id: 17, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan jenis reaksi dari perubahan suhu saat KNO₃ dilarutkan",
    stimulus: "Sebanyak 1 sendok KNO₃ dilarutkan dalam gelas berisi air bersuhu 28 °C. Setelah diaduk, termometer menunjukkan suhu air turun menjadi 22 °C.",
    question: "Peristiwa tersebut merupakan reaksi...",
    options: [
      { key: "A", text: "Eksoterm, kalor berpindah dari sistem ke lingkungan" },
      { key: "B", text: "Eksoterm, kalor berpindah dari lingkungan ke sistem" },
      { key: "C", text: "Endoterm, kalor berpindah dari lingkungan ke sistem" },
      { key: "D", text: "Endoterm, kalor berpindah dari sistem ke lingkungan" }
    ],
    answer: "C",
    explanation: "Suhu lingkungan (air) turun karena sistem (KNO₃ yang melarut) menyerap kalor dari lingkungan. Ini ciri reaksi endoterm dengan ΔH positif."
  },
  {
    id: 18, category: "Termokimia", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan jenis reaksi dan tanda ΔH dari diagram tingkat energi",
    stimulus: "Diagram tingkat energi suatu reaksi menunjukkan:\n\n| Keadaan | Entalpi (kJ) |\n| :--- | :---: |\n| Pereaksi | −200 |\n| Produk | −120 |",
    question: "Jenis reaksi dan perubahan entalpi (ΔH) reaksi tersebut adalah...",
    options: [
      { key: "A", text: "Eksoterm, ΔH = −80 kJ" },
      { key: "B", text: "Eksoterm, ΔH = +80 kJ" },
      { key: "C", text: "Endoterm, ΔH = +80 kJ" },
      { key: "D", text: "Endoterm, ΔH = −80 kJ" }
    ],
    answer: "C",
    explanation: "ΔH = H produk − H pereaksi = (−120) − (−200) = +80 kJ. Produk berada pada tingkat energi lebih tinggi dari pereaksi, sehingga reaksi menyerap kalor (endoterm) dan ΔH bertanda positif."
  },
  {
    id: 19, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Mengidentifikasi peristiwa endoterm dari fenomena yang disajikan",
    stimulus: "Perhatikan beberapa peristiwa berikut dalam kehidupan sehari-hari.",
    question: "Peristiwa yang termasuk reaksi endoterm adalah...",
    options: [
      { key: "A", text: "Pembakaran kertas" },
      { key: "B", text: "Fotosintesis pada daun" },
      { key: "C", text: "Respirasi pada sel" },
      { key: "D", text: "Pembentukan embun pada pagi hari" }
    ],
    answer: "B",
    explanation: "Fotosintesis membutuhkan energi cahaya matahari (menyerap energi) sehingga tergolong endoterm. Pembakaran dan respirasi melepas kalor (eksoterm), begitu pula pengembunan yang melepas kalor."
  },
  {
    id: 20, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menafsirkan makna perubahan entalpi pada persamaan termokimia",
    stimulus: "Persamaan termokimia pembakaran benzena:\nC₆H₆(l) + 15/2 O₂(g) → 6CO₂(g) + 3H₂O(l)    ΔH = −3.267 kJ",
    question: "Makna dari perubahan entalpi reaksi tersebut adalah...",
    options: [
      { key: "A", text: "Pembakaran 1 mol benzena melepaskan kalor 3.267 kJ" },
      { key: "B", text: "Pembakaran 1 mol benzena menyerap kalor 3.267 kJ" },
      { key: "C", text: "Pembentukan 1 mol CO₂ melepaskan kalor 3.267 kJ" },
      { key: "D", text: "Pembakaran 78 gram benzena menyerap kalor 3.267 kJ" }
    ],
    answer: "A",
    explanation: "ΔH negatif berarti reaksi eksoterm (melepas kalor). Koefisien benzena = 1, sehingga pembakaran 1 mol C₆H₆ melepaskan kalor sebesar 3.267 kJ."
  },
  {
    id: 21, category: "Termokimia", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menghitung ΔH reaksi target menggunakan Hukum Hess",
    stimulus: "Diketahui:\n(1) C(s) + O₂(g) → CO₂(g)    ΔH = −394 kJ\n(2) H₂(g) + ½O₂(g) → H₂O(l)    ΔH = −286 kJ\n(3) CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)    ΔH = −890 kJ",
    question: "Perubahan entalpi untuk reaksi C(s) + 2H₂(g) → CH₄(g) adalah...",
    options: [
      { key: "A", text: "−76 kJ" },
      { key: "B", text: "+76 kJ" },
      { key: "C", text: "−1.856 kJ" },
      { key: "D", text: "+1.856 kJ" }
    ],
    answer: "A",
    explanation: "Reaksi (1) tetap: −394. Reaksi (2) dikali 2: −572. Reaksi (3) dibalik: +890. Jumlah: −394 − 572 + 890 = −76 kJ."
  },
  {
    id: 22, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menghitung ΔH berdasarkan data energi ikatan",
    stimulus: "Data energi ikatan rata-rata:\n\n| Ikatan | Energi (kJ/mol) |\n| :--- | :---: |\n| H–H | 436 |\n| Cl–Cl | 243 |\n| H–Cl | 432 |\n\nReaksi: H₂(g) + Cl₂(g) → 2HCl(g)",
    question: "Perubahan entalpi reaksi tersebut adalah...",
    options: [
      { key: "A", text: "+185 kJ" },
      { key: "B", text: "−185 kJ" },
      { key: "C", text: "−679 kJ" },
      { key: "D", text: "−864 kJ" }
    ],
    answer: "B",
    explanation: "ΔH = Σ energi ikatan pereaksi − Σ energi ikatan produk = (436 + 243) − (2 × 432) = 679 − 864 = −185 kJ."
  },
  {
    id: 23, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menghitung entalpi pembakaran metana dari data entalpi pembentukan standar",
    stimulus: "Data ΔHf° (kJ/mol): CH₄(g) = −75; CO₂(g) = −394; H₂O(l) = −286.\nReaksi pembakaran: CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)",
    question: "Entalpi pembakaran metana adalah...",
    options: [
      { key: "A", text: "−1.041 kJ/mol" },
      { key: "B", text: "−891 kJ/mol" },
      { key: "C", text: "−605 kJ/mol" },
      { key: "D", text: "+891 kJ/mol" }
    ],
    answer: "B",
    explanation: "ΔH = Σ ΔHf° produk − Σ ΔHf° pereaksi = [(−394) + 2(−286)] − [(−75) + 0] = −966 + 75 = −891 kJ/mol. (ΔHf° O₂ = 0 karena unsur bebas.)"
  },
  {
    id: 24, category: "Termokimia", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menghitung kalor yang dilepaskan pada penguraian NO berdasarkan persamaan termokimia",
    stimulus: "Persamaan termokimia penguraian gas NO:\n2NO(g) → N₂(g) + O₂(g)    ΔH = −180 kJ\n(Ar N = 14; O = 16)",
    question: "Kalor yang dilepaskan pada penguraian 30 gram NO adalah...",
    options: [
      { key: "A", text: "45 kJ" },
      { key: "B", text: "90 kJ" },
      { key: "C", text: "180 kJ" },
      { key: "D", text: "360 kJ" }
    ],
    answer: "B",
    explanation: "Mr NO = 30, mol NO = 30/30 = 1 mol. ΔH = −180 kJ untuk 2 mol NO, maka untuk 1 mol NO kalor yang dilepaskan = 180/2 = 90 kJ."
  },
  {
    id: 25, category: "Termokimia", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Mengidentifikasi reaksi endoterm dalam kehidupan sehari-hari",
    stimulus: "Beberapa contoh peristiwa dalam industri dan rumah tangga.",
    question: "Peristiwa yang termasuk reaksi endoterm adalah...",
    options: [
      { key: "A", text: "Pembakaran minyak tanah pada kompor" },
      { key: "B", text: "Penguraian batu kapur (CaCO₃) menjadi kapur tohor (CaO) pada pembuatan semen" },
      { key: "C", text: "Reaksi kapur tohor dengan air pada pemadaman kapur" },
      { key: "D", text: "Pembakaran gas alam pada pembangkit listrik" }
    ],
    answer: "B",
    explanation: "Penguraian CaCO₃ membutuhkan pemanasan terus-menerus (menyerap kalor) sehingga bersifat endoterm. Pembakaran bahan bakar dan reaksi CaO dengan air melepas kalor (eksoterm)."
  },
  {
    id: 26, category: "Laju Reaksi", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan percobaan dengan laju paling cepat dari data reaksi FeS dengan HCl",
    stimulus: "Data percobaan reaksi 2 gram FeS dengan larutan HCl:\n\n| Percobaan | Bentuk FeS | [HCl] | Suhu |\n| :---: | :--- | :---: | :---: |\n| 1 | Keping | 1 M | 25 °C |\n| 2 | Serbuk | 1 M | 25 °C |\n| 3 | Keping | 2 M | 40 °C |\n| 4 | Serbuk | 2 M | 40 °C |",
    question: "Reaksi yang berlangsung paling cepat terjadi pada percobaan nomor...",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "2" },
      { key: "C", text: "3" },
      { key: "D", text: "4" }
    ],
    answer: "D",
    explanation: "Percobaan 4 memiliki luas permukaan terbesar (serbuk), konsentrasi tertinggi (2 M), dan suhu tertinggi (40 °C). Ketiga faktor tersebut sama-sama mempercepat reaksi."
  },
  {
    id: 27, category: "Laju Reaksi", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan faktor yang memengaruhi laju dari data percobaan CaCO₃ dengan HCl",
    stimulus: "Reaksi CaCO₃ dengan larutan HCl 0,1 M pada suhu 25 °C:\n\n| Percobaan | Bentuk CaCO₃ (1 g) | Waktu gas terbentuk |\n| :---: | :--- | :---: |\n| 1 | Keping | 120 detik |\n| 2 | Serbuk | 40 detik |",
    question: "Faktor yang memengaruhi laju reaksi berdasarkan data percobaan 1 dan 2 adalah...",
    options: [
      { key: "A", text: "Konsentrasi HCl" },
      { key: "B", text: "Suhu reaksi" },
      { key: "C", text: "Luas permukaan bidang sentuh" },
      { key: "D", text: "Penambahan katalis" }
    ],
    answer: "C",
    explanation: "Kedua percobaan hanya berbeda pada bentuk CaCO₃ (keping vs serbuk). Serbuk memiliki luas permukaan lebih besar sehingga tumbukan lebih banyak dan reaksi lebih cepat."
  },
  {
    id: 28, category: "Laju Reaksi", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan hubungan katalis dengan energi aktivasi",
    stimulus: "Dalam industri, katalis banyak digunakan untuk mempercepat reaksi, misalnya V₂O₅ pada pembuatan asam sulfat.",
    question: "Pernyataan yang benar tentang peran katalis adalah...",
    options: [
      { key: "A", text: "Menaikkan energi aktivasi dan mengubah ΔH reaksi" },
      { key: "B", text: "Menurunkan energi aktivasi tanpa mengubah ΔH reaksi" },
      { key: "C", text: "Menurunkan energi aktivasi dan menjadi produk reaksi" },
      { key: "D", text: "Menaikkan suhu reaksi sehingga tumbukan lebih banyak" }
    ],
    answer: "B",
    explanation: "Katalis menyediakan jalur reaksi dengan energi aktivasi lebih rendah sehingga reaksi lebih cepat. Katalis tidak ikut habis bereaksi dan tidak mengubah ΔH."
  },
  {
    id: 29, category: "Laju Reaksi", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan pengertian laju pembentukan produk",
    stimulus: "Pada reaksi:\nN₂(g) + 3H₂(g) → 2NH₃(g)",
    question: "Laju pembentukan NH₃ didefinisikan sebagai...",
    options: [
      { key: "A", text: "Berkurangnya konsentrasi NH₃ per satuan waktu" },
      { key: "B", text: "Bertambahnya konsentrasi NH₃ per satuan waktu" },
      { key: "C", text: "Berkurangnya konsentrasi N₂ per satuan waktu" },
      { key: "D", text: "Bertambahnya jumlah mol H₂ per satuan waktu" }
    ],
    answer: "B",
    explanation: "Laju reaksi dapat dinyatakan sebagai pengurangan konsentrasi pereaksi atau pertambahan konsentrasi produk per satuan waktu. NH₃ adalah produk, maka laju pembentukannya = bertambahnya [NH₃] per satuan waktu."
  },
  {
    id: 30, category: "Laju Reaksi", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan persamaan laju reaksi dari tabel konsentrasi dan laju",
    stimulus: "Data percobaan reaksi A + B → C:\n\n| Percobaan | [A] (M) | [B] (M) | Laju (M/s) |\n| :---: | :---: | :---: | :---: |\n| 1 | 0,1 | 0,1 | 2 |\n| 2 | 0,2 | 0,1 | 8 |\n| 3 | 0,1 | 0,2 | 4 |",
    question: "Persamaan laju reaksi tersebut adalah...",
    options: [
      { key: "A", text: "v = k[A][B]" },
      { key: "B", text: "v = k[A]²[B]" },
      { key: "C", text: "v = k[A][B]²" },
      { key: "D", text: "v = k[A]²[B]²" }
    ],
    answer: "B",
    explanation: "Percobaan 1 dan 2 ([B] tetap): [A] naik 2×, laju naik 4× = 2², maka orde A = 2. Percobaan 1 dan 3 ([A] tetap): [B] naik 2×, laju naik 2× = 2¹, maka orde B = 1. Jadi v = k[A]²[B]."
  },
  {
    id: 31, category: "Laju Reaksi", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan orde reaksi dan persamaan laju dari data H₂ dan NO",
    stimulus: "Data percobaan reaksi antara gas H₂ dan NO:\n\n| Percobaan | [H₂] (M) | [NO] (M) | Laju (M/s) |\n| :---: | :---: | :---: | :---: |\n| 1 | 0,1 | 0,1 | 3 |\n| 2 | 0,2 | 0,1 | 6 |\n| 3 | 0,1 | 0,3 | 27 |",
    question: "Persamaan laju reaksi tersebut adalah...",
    options: [
      { key: "A", text: "v = k[H₂][NO]" },
      { key: "B", text: "v = k[H₂]²[NO]" },
      { key: "C", text: "v = k[H₂][NO]²" },
      { key: "D", text: "v = k[H₂]²[NO]²" }
    ],
    answer: "C",
    explanation: "Percobaan 1 dan 2: [H₂] naik 2×, laju naik 2× → orde H₂ = 1. Percobaan 1 dan 3: [NO] naik 3×, laju naik 9× = 3² → orde NO = 2. Jadi v = k[H₂][NO]²."
  },
  {
    id: 32, category: "Laju Reaksi", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menentukan hubungan laju antar zat berdasarkan persamaan reaksi",
    stimulus: "Pada reaksi pembentukan SO₃:\n2SO₂(g) + O₂(g) → 2SO₃(g)",
    question: "Pernyataan yang tepat mengenai laju reaksi tersebut adalah...",
    options: [
      { key: "A", text: "Laju berkurangnya SO₂ sama dengan laju berkurangnya O₂" },
      { key: "B", text: "Laju berkurangnya SO₂ sama dengan laju bertambahnya SO₃" },
      { key: "C", text: "Laju berkurangnya O₂ sama dengan laju bertambahnya SO₃" },
      { key: "D", text: "Laju bertambahnya SO₃ setengah kali laju berkurangnya SO₂" }
    ],
    answer: "B",
    explanation: "Perbandingan laju zat = perbandingan koefisien. SO₂ : O₂ : SO₃ = 2 : 1 : 2. Koefisien SO₂ dan SO₃ sama, sehingga laju berkurangnya SO₂ sama dengan laju bertambahnya SO₃. O₂ berkurang setengah kali lebih lambat."
  },
  {
    id: 33, category: "Kesetimbangan", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Mudah",
    indikator: "Menentukan faktor yang tidak memengaruhi posisi kesetimbangan",
    stimulus: "Perhatikan faktor-faktor yang dapat diubah pada sistem kesetimbangan kimia.",
    question: "Faktor yang TIDAK menggeser posisi kesetimbangan adalah...",
    options: [
      { key: "A", text: "Perubahan konsentrasi zat" },
      { key: "B", text: "Perubahan suhu" },
      { key: "C", text: "Penambahan katalis" },
      { key: "D", text: "Perubahan volume (pada reaksi dengan jumlah mol gas berbeda)" }
    ],
    answer: "C",
    explanation: "Katalis mempercepat reaksi maju dan reaksi balik sama besar sehingga hanya mempercepat tercapainya kesetimbangan, tanpa menggeser posisinya."
  },
  {
    id: 34, category: "Kesetimbangan", type: "PG", level: "C3 (Menerapkan)", kategori_kisi: "Sedang",
    indikator: "Menghitung nilai Kc dari data mol dan volume pada keadaan setimbang",
    stimulus: "Pada reaksi N₂O₄(g) ⇌ 2NO₂(g), dalam bejana 2 liter pada kesetimbangan terdapat 0,2 mol N₂O₄ dan 0,4 mol NO₂.",
    question: "Nilai tetapan kesetimbangan (Kc) reaksi tersebut adalah...",
    options: [
      { key: "A", text: "0,2" },
      { key: "B", text: "0,4" },
      { key: "C", text: "0,8" },
      { key: "D", text: "2,5" }
    ],
    answer: "B",
    explanation: "[N₂O₄] = 0,2/2 = 0,1 M dan [NO₂] = 0,4/2 = 0,2 M. Kc = [NO₂]² / [N₂O₄] = (0,2)² / 0,1 = 0,04 / 0,1 = 0,4."
  },
  {
    id: 35, category: "Kesetimbangan", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan keadaan kesetimbangan setelah tekanan diperbesar dari gambaran partikel",
    stimulus: "Sistem kesetimbangan: 2NO₂(g) ⇌ N₂O₄(g)\nPada keadaan setimbang awal, gambaran partikel dalam wadah:\n\n| Partikel | Jumlah |\n| :--- | :---: |\n| NO₂ | 4 |\n| N₂O₄ | 3 |\n\nKemudian tekanan sistem diperbesar dengan memperkecil volume, dan sistem mencapai kesetimbangan baru.",
    question: "Gambaran partikel yang paling mungkin pada kesetimbangan baru adalah...",
    options: [
      { key: "A", text: "NO₂ = 4 dan N₂O₄ = 3 (tidak berubah)" },
      { key: "B", text: "NO₂ = 2 dan N₂O₄ = 4" },
      { key: "C", text: "NO₂ = 6 dan N₂O₄ = 2" },
      { key: "D", text: "NO₂ = 0 dan N₂O₄ = 5" }
    ],
    answer: "B",
    explanation: "Tekanan diperbesar → kesetimbangan bergeser ke sisi dengan jumlah mol gas lebih sedikit, yaitu ke kanan (1 mol N₂O₄ vs 2 mol NO₂). Setiap 2 NO₂ berubah menjadi 1 N₂O₄: NO₂ berkurang menjadi 2 dan N₂O₄ bertambah menjadi 4. Pilihan D tidak mungkin karena kesetimbangan masih mengandung kedua zat."
  }
];

// DATA KISI-KISI & SOAL AKIDAH AKHLAK KELAS XI (PAS GANJIL 2026/2027)
const AQIDAH_SUMMARY = {
  title: "Ringkasan Kilat Akidah Akhlak Kelas XI (PAS Ganjil)",
  sections: [
    {
      category: "1. Sejarah Ilmu Kalam & Peristiwa Tahkim",
      points: [
        "**Ilmu Kalam** = ilmu yang membahas akidah/ketuhanan dengan dalil naqli (Al-Qur'an & hadis) dan dalil aqli (akal). Awalnya muncul dari **konflik politik**, lalu berkembang menjadi perbedaan teologi.",
        "**Rangkaian peristiwa**: wafatnya Nabi → empat Khulafaur Rasyidin → terbunuhnya **Utsman bin Affan** → **Perang Jamal** → **Perang Shiffin** (Ali bin Abi Thalib vs Muawiyah bin Abi Sufyan) → **Tahkim (arbitrase)**.",
        "**Tahkim**: perundingan damai setelah pasukan Muawiyah mengangkat mushaf di ujung tombak. Wakil Ali: **Abu Musa al-Asy'ari**. Wakil Muawiyah: **Amr bin Ash**.",
        "**Akibat tahkim**: sebagian pengikut Ali menolak arbitrase dengan slogan *\"La hukma illa lillah\"* (tidak ada hukum selain hukum Allah), lalu keluar dari barisan Ali. Mereka disebut **Khawarij** (kharaja = keluar).",
        "  • Pertanyaan kunci yang diperdebatkan: **bagaimana status pelaku dosa besar?** Dari sinilah lahir Khawarij, Murji'ah, Mu'tazilah, dan seterusnya."
      ]
    },
    {
      category: "2. Aliran Ilmu Kalam: Khawarij, Murji'ah, Jabariyah, Qadariyah, Mu'tazilah",
      points: [
        "**Khawarij**: menolak tahkim; pelaku **dosa besar dianggap kafir**; menganggap pemimpin yang menerima tahkim sudah kafir. Tokoh: **Abdullah bin Wahab ar-Rasibi**. Pecahan: Azariqah, Najdat, Sufriyah, Ibadiyah.",
        "**Murji'ah** (arja'a = menunda): pelaku dosa besar **tetap mukmin**; hukumannya **ditunda dan diserahkan kepada Allah** di akhirat. Kelemahan: bisa menyepelekan amal.",
        "**Jabariyah** (jabr = terpaksa): manusia **tidak punya kehendak dan daya**; semua perbuatan ditentukan Allah. Tokoh: **Jahm bin Shafwan**. Dampak: sikap pasrah (fatalis) dan malas berusaha.",
        "**Qadariyah** (qudrah = kuasa): manusia **bebas menentukan** dan bertanggung jawab atas perbuatannya. Tokoh: **Ma'bad al-Juhani**, **Ghailan ad-Dimasyqi**.",
        "**Perbandingan cepat**: Jabariyah = manusia seperti wayang (tanpa pilihan). Qadariyah = manusia penentu nasib (bebas penuh). Ahlussunnah = **ikhtiar + tawakal + takdir Allah**.",
        "**Mu'tazilah** (i'tazala = memisahkan diri): pendiri **Washil bin Atha'**, murid Hasan al-Basri. Mengutamakan akal. Tokoh lain: Abu Hudzail al-Allaf, an-Nazzham, al-Jubba'i.",
        "  • **Al-Ushul al-Khamsah (5 prinsip)**: **At-Tauhid** (keesaan), **Al-'Adl** (keadilan), **Al-Wa'd wal Wa'id** (janji dan ancaman), **Al-Manzilah bain al-Manzilatain**, **Amar ma'ruf nahi munkar**.",
        "  • **Al-Manzilah bain al-Manzilatain**: pelaku dosa besar **bukan mukmin dan bukan kafir**, melainkan **fasik** (posisi di antara keduanya)."
      ]
    },
    {
      category: "3. Ahlussunnah wal Jama'ah: Asy'ariyah & Maturidiyah",
      points: [
        "**Asy'ariyah**: pendiri **Abu al-Hasan al-Asy'ari** (Basrah, 260–324 H), dulu murid Mu'tazilah lalu keluar. Mengambil jalan tengah antara akal dan dalil naqli, dengan **wahyu sebagai rujukan utama**. Konsep **kasb**: Allah pencipta perbuatan, manusia berusaha (memperoleh) perbuatan itu.",
        "**Maturidiyah**: pendiri **Abu Manshur al-Maturidi** (Samarkand, w. 333 H). Memberi **porsi lebih besar pada akal** dan kebebasan memilih manusia, tetapi tetap tunduk pada wahyu.",
        "**Persamaan**: sama-sama Ahlussunnah wal Jama'ah, menolak ekstrem Mu'tazilah (akal di atas wahyu) dan ekstrem Jabariyah/Qadariyah. Bersikap **moderat (tawassuth)**: dalil naqli sebagai pedoman utama, akal sebagai alat memahami.",
        "**Syiah**: berarti \"pengikut/pendukung\" Ali. Pokok ajaran khas: **imamah**, yaitu kepemimpinan umat harus dipegang oleh imam dari **keturunan Ali (ahlul bait)** yang ditunjuk berdasarkan nash/wasiat, dan imamah termasuk pokok ajaran. Cabang: Itsna 'Asyariyah (12 imam), Ismailiyah, Zaidiyah."
      ]
    },
    {
      category: "4. Tasawuf: Syariat, Tarikat, Hakikat, Ma'rifat",
      points: [
        "**Syariat**: aturan lahir yang ditetapkan Allah dan Rasul-Nya (salat, puasa, zakat, haji, hukum halal-haram). Contoh: salat dengan syarat, rukun, dan waktunya.",
        "**Tarikat** (thariqah = jalan): **metode pembinaan spiritual** untuk mendekatkan diri kepada Allah melalui zikir, riyadhah/mujahadah (latihan jiwa), muhasabah, zuhud, wara', biasanya dengan bimbingan guru (mursyid).",
        "**Hakikat**: menyadari **makna dan tujuan terdalam** di balik ibadah dan segala kejadian, bahwa semua bersumber dan bergantung pada Allah. Buahnya: ikhlas dan kesadaran penuh dalam beribadah.",
        "**Ma'rifat**: mengenal Allah secara mendalam dengan hati (puncak). Lahir dari **ilmu + amal + kesucian jiwa**, tampak pada akhlak mulia: rendah hati, takut kepada Allah (QS. Fathir: 28), tulus, sabar.",
        "**Catatan penting**: tingkatan ini **bukan menggantikan**. **Ma'rifat tidak menggugurkan kewajiban syariat**. Orang yang makin dekat kepada Allah justru makin taat. Tokoh sufi: Al-Ghazali, Rabi'ah al-Adawiyah, Dzun Nun al-Mishri, Al-Junaid."
      ]
    },
    {
      category: "5. Akhlak Tercela (Madzmumah)",
      points: [
        "**Membunuh & kekerasan**: dosa besar (QS. Al-Isra': 33; Al-Ma'idah: 32). Membunuh satu jiwa tanpa hak seperti membunuh seluruh manusia. **Mengendalikan emosi**: menahan marah dan memaafkan (QS. Ali Imran: 134), istighfar, berwudhu, mengubah posisi. Hadis: *orang kuat bukanlah yang menang bergulat, tetapi yang mampu menguasai dirinya saat marah* (HR. Bukhari-Muslim).",
        "**Meminum khamr**: haram (QS. Al-Ma'idah: 90–91). Dampak: **merusak akal**, memicu permusuhan dan kebencian, melalaikan zikir dan salat, kecelakaan, kriminalitas. Hadis: *setiap yang memabukkan adalah khamr, dan setiap khamr haram* (HR. Muslim). Larangannya diturunkan **bertahap**.",
        "**Perjudian (maisir)**: haram (QS. Al-Ma'idah: 90). Dampak: kecanduan, utang, pertengkaran, kemiskinan, merusak keluarga (termasuk **judi online**). Sikap tepat: menolak tegas, menjauhi, mengingatkan, dan melapor bila perlu.",
        "**Mencuri**: hukum potong tangan dengan syarat ketat (QS. Al-Ma'idah: 38). Lawannya: **jujur dan amanah**. Menemukan barang orang lain wajib dikembalikan atau dilaporkan.",
        "**Durhaka kepada orang tua (uququl walidain)**: dosa besar. Berkata \"ah\" pun dilarang (QS. Al-Isra': 23). **Birrul walidain**: berbicara santun, patuh dalam kebaikan, membantu, merawat, dan mendoakan. Hadis: *ridha Allah tergantung ridha orang tua* (HR. Tirmidzi).",
        "**Memakan harta anak yatim**: orang yang memakannya secara zalim sebenarnya menelan api dalam perutnya (QS. An-Nisa': 10). **Korupsi (ghulul)** dan **suap (risywah)** adalah pengkhianatan amanah. Hadis: Rasulullah melaknat penyuap dan penerima suap (HR. Abu Dawud, Tirmidzi). Dana sosial harus **transparan, tepat sasaran, dan akuntabel**.",
        "**Meninggalkan salat**: dosa besar, salat adalah tiang agama dan pembeda iman dengan kekufuran (HR. Tirmidzi). **Cara mengajak**: teladan, lemah lembut, salat berjamaah, pembiasaan sejak anak usia 7 tahun (HR. Abu Dawud).",
        "**Menjaga kehormatan manusia**: darah, harta, dan kehormatan sesama muslim haram dinodai (khutbah wada'). Hindari merundung, ghibah, menghina (QS. Al-Hujurat: 11–12)."
      ]
    },
    {
      category: "6. Keteladanan: Fatimah az-Zahra & Uways al-Qarni",
      points: [
        "**Fatimah az-Zahra r.a.**: putri bungsu Rasulullah dari Khadijah, istri **Ali bin Abi Thalib**, ibu **Hasan dan Husain**. Julukan **az-Zahra** (yang bercahaya). Dijuluki penghulu wanita ahli surga.",
        "  • **Sederhana**: mengerjakan sendiri pekerjaan rumah (menggiling gandum hingga tangannya melepuh), hidup dengan makanan seadanya.",
        "  • **Sabar**: tabah menghadapi kesulitan hidup dan kehilangan ayahandanya. **Taat, dermawan, dan menjaga kehormatan diri.**",
        "**Uways al-Qarni**: tabi'in dari **Qarn, Yaman**. Hidup semasa Nabi tetapi tidak sempat bertemu karena **merawat ibunya yang sudah tua dan lemah**.",
        "  • Rasulullah mewasiatkan kepada Umar dan Ali agar meminta Uways **mendoakan ampunan**; doa Uways mustajab (HR. Muslim).",
        "  • **Nilai teladan**: **birrul walidain**, **ikhlas** (tidak mencari pujian), zuhud, dan rendah hati.",
        "**Penerapan**: hidup sederhana, sabar menghadapi ujian, berbakti kepada orang tua, dan melakukan kebaikan dengan ikhlas."
      ]
    }
  ]
};

const AQIDAH_QUESTIONS = [
  // ===== PILIHAN GANDA (1-20) =====
  {
    id: 1, category: "Ilmu Kalam", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis faktor munculnya aliran Khawarij setelah peristiwa tahkim",
    stimulus: "Setelah Perang Shiffin, pasukan Muawiyah mengangkat mushaf di ujung tombak untuk berdamai. Ali bin Abi Thalib menerima tahkim. Sebagian pengikut Ali menolak keras dan berseru \"La hukma illa lillah\", lalu keluar dari barisan Ali.",
    question: "Faktor utama yang melatarbelakangi munculnya Khawarij adalah...",
    options: [
      { key: "A", text: "Ali menerima tahkim sehingga dianggap menyerahkan hukum kepada manusia, bukan kepada Allah" },
      { key: "B", text: "Ali menolak dilantik sebagai khalifah setelah wafatnya Utsman" },
      { key: "C", text: "Muawiyah menang telak dalam Perang Shiffin" },
      { key: "D", text: "Perbedaan pendapat tentang kebebasan kehendak manusia" }
    ],
    answer: "A",
    explanation: "Khawarij (orang yang keluar) lahir dari kelompok pendukung Ali yang menolak tahkim. Mereka menganggap persoalan harus diputuskan dengan hukum Allah, bukan dengan arbitrase manusia."
  },
  {
    id: 2, category: "Ilmu Kalam", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis pandangan Murji'ah tentang status pelaku dosa besar",
    stimulus: "Seorang tokoh berpendapat bahwa seseorang yang telah beriman, meskipun melakukan dosa besar, tetap dianggap mukmin. Urusan dosanya tidak diputuskan di dunia, tetapi ditunda dan diserahkan kepada Allah di akhirat.",
    question: "Pendapat tokoh tersebut sesuai dengan pandangan aliran...",
    options: [
      { key: "A", text: "Khawarij, karena pelaku dosa besar dianggap kafir" },
      { key: "B", text: "Murji'ah, karena status pelaku dosa besar ditangguhkan kepada Allah" },
      { key: "C", text: "Mu'tazilah, karena pelaku dosa besar berada di antara dua posisi" },
      { key: "D", text: "Jabariyah, karena perbuatan manusia sepenuhnya ditentukan Allah" }
    ],
    answer: "B",
    explanation: "Murji'ah berasal dari kata arja'a (menunda). Mereka menunda hukum pelaku dosa besar dan menyerahkannya kepada Allah; pelaku tetap dianggap mukmin."
  },
  {
    id: 3, category: "Ilmu Kalam", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Membandingkan pandangan Jabariyah dan Qadariyah tentang perbuatan manusia",
    stimulus: "Rudi berkata, \"Semua yang kulakukan sudah dipaksakan oleh Tuhan, aku hanya menjalani.\" Dina menjawab, \"Tidak. Manusia bebas menentukan pilihannya dan bertanggung jawab atas perbuatannya.\"",
    question: "Perbandingan yang tepat atas kedua pendapat tersebut adalah...",
    options: [
      { key: "A", text: "Rudi mewakili Qadariyah dan Dina mewakili Jabariyah" },
      { key: "B", text: "Rudi dan Dina sama-sama mewakili Jabariyah" },
      { key: "C", text: "Rudi mewakili Jabariyah yang menafikan kehendak manusia, Dina mewakili Qadariyah yang menekankan kebebasan manusia" },
      { key: "D", text: "Rudi dan Dina sama-sama mewakili pandangan Ahlussunnah wal Jama'ah" }
    ],
    answer: "C",
    explanation: "Jabariyah berpandangan manusia dipaksa (tanpa daya dan kehendak). Qadariyah berpandangan manusia bebas berkehendak dan menentukan perbuatannya."
  },
  {
    id: 4, category: "Ilmu Kalam", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis kedudukan pelaku dosa besar menurut Mu'tazilah",
    stimulus: "Pak Hamid melakukan dosa besar tanpa sempat bertobat. Dalam diskusi, seorang pengikut Mu'tazilah berkata bahwa Pak Hamid tidak bisa disebut mukmin, tetapi juga tidak bisa disebut kafir.",
    question: "Kedudukan Pak Hamid menurut Mu'tazilah berdasarkan prinsip Al-Manzilah bain al-Manzilatain adalah...",
    options: [
      { key: "A", text: "Mukmin sempurna" },
      { key: "B", text: "Kafir yang keluar dari Islam" },
      { key: "C", text: "Fasik, berada pada posisi di antara mukmin dan kafir" },
      { key: "D", text: "Munafik yang pasti masuk neraka paling dalam" }
    ],
    answer: "C",
    explanation: "Al-Manzilah bain al-Manzilatain berarti satu posisi di antara dua posisi. Pelaku dosa besar bukan mukmin dan bukan kafir, tetapi fasik."
  },
  {
    id: 5, category: "Ahlussunnah & Syiah", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi tokoh pendiri aliran Asy'ariyah dan Maturidiyah",
    stimulus: "Dua ulama merumuskan akidah Ahlussunnah wal Jama'ah pada masa yang berdekatan. Satu berasal dari Basrah (Irak) dan keluar dari Mu'tazilah, satu lagi berasal dari Samarkand (Asia Tengah).",
    question: "Pasangan tokoh dan aliran yang tepat adalah...",
    options: [
      { key: "A", text: "Abu al-Hasan al-Asy'ari (Asy'ariyah) dan Abu Manshur al-Maturidi (Maturidiyah)" },
      { key: "B", text: "Washil bin Atha' (Asy'ariyah) dan Abu Manshur al-Maturidi (Maturidiyah)" },
      { key: "C", text: "Abu al-Hasan al-Asy'ari (Maturidiyah) dan Jahm bin Shafwan (Asy'ariyah)" },
      { key: "D", text: "Ma'bad al-Juhani (Asy'ariyah) dan Abu Hudzail (Maturidiyah)" }
    ],
    answer: "A",
    explanation: "Asy'ariyah didirikan Abu al-Hasan al-Asy'ari (Basrah). Maturidiyah didirikan Abu Manshur al-Maturidi (Samarkand). Washil bin Atha' adalah pendiri Mu'tazilah."
  },
  {
    id: 6, category: "Ahlussunnah & Syiah", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menganalisis pokok ajaran Syiah tentang kepemimpinan umat Islam",
    stimulus: "Dalam kajian perbandingan aliran, ditemukan satu aliran yang menempatkan persoalan kepemimpinan umat sebagai bagian dari pokok ajaran agama dan meyakini pemimpin yang sah hanyalah dari keturunan ahlul bait Nabi melalui Ali bin Abi Thalib.",
    question: "Pokok ajaran Syiah yang dimaksud adalah...",
    options: [
      { key: "A", text: "Pemimpin dipilih melalui musyawarah umat tanpa memandang keturunan" },
      { key: "B", text: "Imamah, yaitu kepemimpinan dari keturunan Ali yang ditunjuk berdasarkan nash dan menjadi pokok ajaran" },
      { key: "C", text: "Pemimpin boleh dari siapa saja asal adil, termasuk hamba sahaya" },
      { key: "D", text: "Pemimpin ditentukan sepenuhnya oleh akal tanpa wasiat" }
    ],
    answer: "B",
    explanation: "Syiah memegang konsep imamah: kepemimpinan umat ada pada imam dari ahlul bait (keturunan Ali), ditunjuk lewat nash/wasiat. Pilihan C adalah pandangan Khawarij."
  },
  {
    id: 7, category: "Ilmu Kalam", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis pandangan Jabariyah dalam kehidupan sehari-hari",
    stimulus: "Seorang siswa tidak mau belajar menjelang ujian. Ia berkata, \"Hasil ujianku sudah ditakdirkan sejak awal, jadi belajar atau tidak hasilnya sama saja.\"",
    question: "Sikap siswa tersebut mencerminkan pandangan Jabariyah karena...",
    options: [
      { key: "A", text: "Ia meyakini manusia memiliki kebebasan penuh untuk menentukan nasibnya" },
      { key: "B", text: "Ia menganggap perbuatan manusia tanpa daya dan kehendak, sehingga usaha dianggap tidak berarti" },
      { key: "C", text: "Ia memadukan ikhtiar dengan tawakal" },
      { key: "D", text: "Ia menolak adanya takdir Allah" }
    ],
    answer: "B",
    explanation: "Jabariyah memandang manusia terpaksa, tanpa daya dan kehendak. Akibatnya timbul sikap fatalis dan pasif. Padahal Islam mengajarkan ikhtiar disertai tawakal."
  },
  {
    id: 8, category: "Ahlussunnah & Syiah", type: "PG", level: "C5 (Mengevaluasi)", kategori_kisi: "HOTS",
    indikator: "Menentukan sikap moderat dalam memahami dalil naqli dan akal",
    stimulus: "Empat siswa berdiskusi cara memahami ajaran agama. Andi hanya mau menerima hal yang masuk akal. Budi menolak berpikir dan hanya menghafal dalil. Citra menjadikan Al-Qur'an dan hadis sebagai pedoman utama, lalu memakai akal untuk memahami dan menjelaskannya. Dodi menyerahkan semua persoalan pada nasib.",
    question: "Sikap yang paling mencerminkan pemikiran moderat Ahlussunnah wal Jama'ah adalah sikap...",
    options: [
      { key: "A", text: "Andi" },
      { key: "B", text: "Budi" },
      { key: "C", text: "Citra" },
      { key: "D", text: "Dodi" }
    ],
    answer: "C",
    explanation: "Ahlussunnah (Asy'ariyah dan Maturidiyah) menempuh jalan tengah: dalil naqli sebagai pedoman utama, akal sebagai alat memahami. Andi cenderung ke Mu'tazilah, Budi menolak akal, Dodi cenderung ke Jabariyah."
  },
  {
    id: 9, category: "Ilmu Kalam", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis hubungan ikhtiar, doa, dan tanggung jawab manusia",
    stimulus: "Seorang petani merawat sawahnya dengan sungguh-sungguh, berdoa agar panennya berhasil, dan siap menerima hasilnya sambil bertanggung jawab memperbaiki kesalahan jika gagal.",
    question: "Hubungan ikhtiar, doa, dan tanggung jawab pada sikap petani tersebut adalah...",
    options: [
      { key: "A", text: "Doa sudah cukup sehingga ikhtiar tidak diperlukan" },
      { key: "B", text: "Ikhtiar cukup tanpa doa karena hasil ditentukan usaha" },
      { key: "C", text: "Ikhtiar dilakukan sungguh-sungguh, doa memohon pertolongan Allah, dan manusia bertanggung jawab atas pilihannya" },
      { key: "D", text: "Tanggung jawab gugur jika hasilnya gagal karena sudah takdir" }
    ],
    answer: "C",
    explanation: "Sikap yang seimbang: berusaha (ikhtiar), berdoa dan bertawakal, serta bertanggung jawab atas pilihan sendiri. Ini menghindari ekstrem Jabariyah (pasif) maupun ekstrem Qadariyah (merasa kuasa penuh)."
  },
  {
    id: 10, category: "Tasawuf", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi penerapan syariat dalam pelaksanaan ibadah",
    stimulus: "Dalam tasawuf, syariat adalah tingkatan pertama yang menjadi dasar bagi tingkatan berikutnya.",
    question: "Contoh penerapan syariat dalam ibadah adalah...",
    options: [
      { key: "A", text: "Berzikir dan bangun malam sebagai latihan jiwa di bawah bimbingan guru" },
      { key: "B", text: "Salat dengan memenuhi syarat, rukun, dan waktunya sesuai tuntunan Rasulullah" },
      { key: "C", text: "Menyadari bahwa segala sesuatu bergantung pada Allah" },
      { key: "D", text: "Merasakan kedekatan khusus dengan Allah di dalam hati" }
    ],
    answer: "B",
    explanation: "Syariat adalah aturan lahir ibadah (syarat, rukun, tata cara). Pilihan A = tarikat, C = hakikat, D = ma'rifat."
  },
  {
    id: 11, category: "Tasawuf", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menganalisis penerapan tarikat dalam pembinaan spiritual",
    stimulus: "Seorang santri rutin berzikir setelah salat, bangun malam untuk bermunajat, mengurangi hal yang melalaikan, dan bermuhasabah di bawah bimbingan gurunya.",
    question: "Kegiatan tersebut merupakan penerapan tingkatan...",
    options: [
      { key: "A", text: "Syariat, karena memenuhi hukum lahir ibadah" },
      { key: "B", text: "Tarikat, karena merupakan metode pembinaan spiritual untuk mendekatkan diri kepada Allah" },
      { key: "C", text: "Hakikat, karena menyingkap rahasia ketuhanan" },
      { key: "D", text: "Ma'rifat, karena sudah mengenal Allah sepenuhnya" }
    ],
    answer: "B",
    explanation: "Tarikat adalah jalan/metode melatih jiwa (riyadhah, mujahadah, zikir, muhasabah) dengan bimbingan guru untuk mendekatkan diri kepada Allah."
  },
  {
    id: 12, category: "Tasawuf", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menentukan implementasi pemahaman hakikat dalam kehidupan",
    stimulus: "Rina salat bukan sekadar menggugurkan kewajiban. Ia memahami salat sebagai wujud penghambaan dan sarana mengingat Allah, sehingga ia berusaha jujur dan tenang dalam kesehariannya.",
    question: "Sikap Rina menunjukkan implementasi pemahaman hakikat, yaitu...",
    options: [
      { key: "A", text: "Menjalankan ibadah secara formal tanpa memikirkan maknanya" },
      { key: "B", text: "Menyadari makna dan tujuan ibadah serta bahwa segala sesuatu bergantung pada Allah, sehingga beribadah dengan penuh kesadaran dan ikhlas" },
      { key: "C", text: "Meninggalkan salat karena sudah merasa dekat dengan Allah" },
      { key: "D", text: "Menunda ibadah sampai hati benar-benar khusyuk" }
    ],
    answer: "B",
    explanation: "Hakikat adalah menyadari makna terdalam di balik amalan lahir. Hasilnya ibadah yang ikhlas, penuh kesadaran, dan berdampak pada akhlak."
  },
  {
    id: 13, category: "Tasawuf", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis hubungan ilmu agama dan pembentukan akhlak",
    stimulus: "Allah berfirman bahwa yang paling takut kepada-Nya di antara hamba-hamba-Nya adalah para ulama (QS. Fathir: 28). Seorang guru berkata bahwa orang yang semakin mengenal Allah akan semakin baik akhlaknya.",
    question: "Hubungan ilmu agama dan pembentukan akhlak menurut tasawuf pada tingkat ma'rifat adalah...",
    options: [
      { key: "A", text: "Ilmu agama yang banyak tidak berpengaruh pada akhlak" },
      { key: "B", text: "Semakin dalam ilmu dan pengenalan kepada Allah yang diamalkan, semakin tampak rendah hati, takut kepada Allah, dan mulia akhlaknya" },
      { key: "C", text: "Orang yang berilmu boleh meremehkan orang lain karena lebih paham" },
      { key: "D", text: "Akhlak mulia hanya dibutuhkan oleh orang awam" }
    ],
    answer: "B",
    explanation: "Ma'rifat lahir dari ilmu, amal, dan kesucian jiwa, dan tampak dalam akhlak mulia seperti rendah hati, takut kepada Allah, dan tulus."
  },
  {
    id: 14, category: "Akhlak Tercela", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menentukan cara mengendalikan emosi untuk menghindari tindakan kekerasan",
    stimulus: "Saat diejek oleh temannya di depan kelas, Dimas sangat marah dan ingin memukul temannya.",
    question: "Langkah yang paling tepat dilakukan Dimas sesuai ajaran Islam untuk mencegah kekerasan adalah...",
    options: [
      { key: "A", text: "Membalas ejekan agar tidak diremehkan" },
      { key: "B", text: "Menahan marah, beristighfar, berwudhu, dan memaafkan" },
      { key: "C", text: "Memendam dendam sampai ada kesempatan membalas" },
      { key: "D", text: "Melampiaskan kemarahan dengan merusak barang" }
    ],
    answer: "B",
    explanation: "Islam mengajarkan menahan amarah dan memaafkan (QS. Ali Imran: 134). Rasulullah bersabda orang kuat adalah yang mampu mengendalikan dirinya saat marah."
  },
  {
    id: 15, category: "Akhlak Tercela", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis dampak khamr terhadap akal dan kehidupan sosial",
    stimulus: "Sekelompok remaja berpesta minuman keras. Salah satunya mengemudi dalam keadaan mabuk hingga menabrak pengendara lain, lalu terjadi perkelahian dengan warga.",
    question: "Kasus tersebut menunjukkan dampak khamr, yaitu...",
    options: [
      { key: "A", text: "Menambah ketenangan dan kemampuan berpikir" },
      { key: "B", text: "Merusak akal sehingga hilang kendali dan menimbulkan permusuhan serta kerugian sosial" },
      { key: "C", text: "Hanya berdampak pada kesehatan pribadi" },
      { key: "D", text: "Tidak berpengaruh bila dikonsumsi dalam jumlah kecil" }
    ],
    answer: "B",
    explanation: "Khamr merusak akal, memicu permusuhan dan kebencian, serta melalaikan dari mengingat Allah (QS. Al-Ma'idah: 90–91). Dampaknya meluas ke kehidupan sosial."
  },
  {
    id: 16, category: "Akhlak Tercela", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menentukan tindakan tepat dalam menghadapi praktik perjudian",
    stimulus: "Seorang teman mengajak Salma bermain judi online dengan iming-iming cepat kaya dan bonus besar.",
    question: "Tindakan yang paling tepat dilakukan Salma adalah...",
    options: [
      { key: "A", text: "Mencoba sekali untuk mengetahui rasanya" },
      { key: "B", text: "Ikut dengan modal kecil agar tidak dianggap sombong" },
      { key: "C", text: "Menolak dengan tegas, menjelaskan bahwa judi haram dan merugikan, serta mengajak temannya berhenti" },
      { key: "D", text: "Diam saja agar tidak berselisih" }
    ],
    answer: "C",
    explanation: "Judi (maisir) haram karena menimbulkan permusuhan, kecanduan, dan kerugian (QS. Al-Ma'idah: 90). Sikap tepat adalah menolak tegas dan mengingatkan dengan baik."
  },
  {
    id: 17, category: "Akhlak Tercela", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menganalisis penerapan kejujuran dan amanah dalam kehidupan",
    stimulus: "Bendahara kelas menemukan dompet berisi uang di bawah meja. Teman-temannya berkata, \"Ambil saja sedikit, toh pemiliknya tidak tahu.\"",
    question: "Sikap yang mencerminkan kejujuran dan amanah adalah...",
    options: [
      { key: "A", text: "Mengambil sedikit uang lalu mengembalikan dompetnya" },
      { key: "B", text: "Menyimpan dompet dan menunggu pemiliknya mencari" },
      { key: "C", text: "Melaporkan atau mengembalikan dompet berikut isinya utuh kepada pemiliknya atau guru" },
      { key: "D", text: "Membagi uang itu untuk kas kelas tanpa sepengetahuan pemilik" }
    ],
    answer: "C",
    explanation: "Barang temuan adalah amanah. Mengambilnya walaupun sedikit termasuk pencurian/pengkhianatan amanah. Harus dikembalikan utuh atau dilaporkan."
  },
  {
    id: 18, category: "Akhlak Tercela", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menentukan penerapan birrul walidain dalam kehidupan keluarga",
    stimulus: "Ibu meminta Aldi membantu membawa belanjaan saat ia sedang asyik bermain gawai.",
    question: "Respons yang mencerminkan birrul walidain adalah...",
    options: [
      { key: "A", text: "Pura-pura tidak mendengar sampai ibu meminta lagi" },
      { key: "B", text: "Menjawab dengan nada kesal \"ah, nanti dulu\"" },
      { key: "C", text: "Menjawab dengan santun dan segera membantu" },
      { key: "D", text: "Menyuruh adiknya sambil terus bermain" }
    ],
    answer: "C",
    explanation: "Birrul walidain berarti berbakti: bertutur santun, patuh dalam kebaikan, dan membantu orang tua. Berkata \"ah\" pun dilarang (QS. Al-Isra': 23)."
  },
  {
    id: 19, category: "Akhlak Tercela", type: "PG", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis penyalahgunaan amanah terhadap harta anak yatim",
    stimulus: "Seorang paman mengelola warisan keponakannya yang yatim. Tanpa izin dan tanpa pengembalian, ia memakai sebagian harta itu untuk modal usaha pribadinya.",
    question: "Perbuatan paman tersebut termasuk...",
    options: [
      { key: "A", text: "Pengelolaan amanah yang dibolehkan karena masih satu keluarga" },
      { key: "B", text: "Penyalahgunaan amanah dan memakan harta anak yatim secara zalim yang diancam dalam QS. An-Nisa': 10" },
      { key: "C", text: "Sedekah kepada keluarga sendiri" },
      { key: "D", text: "Bentuk bisnis yang halal jika menguntungkan" }
    ],
    answer: "B",
    explanation: "Harta anak yatim adalah amanah yang harus dijaga dan dikembangkan untuk kepentingan anak. Memakannya secara zalim berarti menelan api dalam perutnya (QS. An-Nisa': 10)."
  },
  {
    id: 20, category: "Keteladanan Tokoh", type: "PG", level: "C5 (Mengevaluasi)", kategori_kisi: "HOTS",
    indikator: "Menyimpulkan nilai keteladanan Fatimah az-Zahra dan Uways al-Qarni",
    stimulus: "Fatimah az-Zahra mengerjakan sendiri pekerjaan rumahnya hingga tangannya melepuh dan hidup sederhana. Uways al-Qarni merawat ibunya yang lemah sehingga tidak sempat bertemu Rasulullah, dan menyembunyikan amal kebaikannya.",
    question: "Kesimpulan nilai keteladanan yang dapat diterapkan dalam kehidupan sehari-hari adalah...",
    options: [
      { key: "A", text: "Hidup bermewah-mewahan agar dihormati dan berbakti kepada orang tua jika sempat" },
      { key: "B", text: "Hidup sederhana, sabar, berbakti kepada orang tua, dan beramal dengan ikhlas" },
      { key: "C", text: "Menjauhi keluarga agar fokus beribadah" },
      { key: "D", text: "Memamerkan amal agar dicontoh orang lain" }
    ],
    answer: "B",
    explanation: "Fatimah mengajarkan kesederhanaan dan kesabaran. Uways mengajarkan birrul walidain dan keikhlasan. Keduanya bisa diteladani dalam keseharian."
  },

  // ===== MULTIPLE RESPONSE (21-30) =====
  {
    id: 21, category: "Ilmu Kalam", type: "Multiple Respond", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi faktor sejarah dan perkembangan aliran Ilmu Kalam",
    stimulus: "Perkembangan aliran Ilmu Kalam tidak lepas dari peristiwa sejarah pada masa awal Islam.",
    question: "Pilihlah semua pernyataan yang BENAR tentang faktor sejarah munculnya aliran Ilmu Kalam! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Terbunuhnya Utsman bin Affan memicu konflik politik di tengah umat" },
      { key: "B", text: "Perang Jamal dan Perang Shiffin memperdalam perpecahan politik" },
      { key: "C", text: "Peristiwa tahkim melahirkan kelompok yang kemudian berkembang menjadi aliran teologi" },
      { key: "D", text: "Aliran Ilmu Kalam sudah dibentuk Rasulullah sebelum beliau wafat" },
      { key: "E", text: "Perbedaan kalam muncul tanpa kaitan dengan peristiwa politik" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A, B, C benar. Ilmu Kalam berawal dari konflik politik (wafatnya Utsman, Jamal, Shiffin, tahkim) yang lalu berkembang menjadi perbedaan teologi. D dan E salah."
  },
  {
    id: 22, category: "Ilmu Kalam", type: "Multiple Respond", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis karakteristik dan pokok ajaran berbagai aliran Ilmu Kalam",
    stimulus: "Berbagai aliran Ilmu Kalam memiliki pokok ajaran yang berbeda.",
    question: "Pilihlah semua pernyataan yang BENAR tentang pokok ajaran aliran Ilmu Kalam! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Khawarij menganggap pelaku dosa besar sebagai kafir" },
      { key: "B", text: "Murji'ah menyerahkan putusan pelaku dosa besar kepada Allah di akhirat" },
      { key: "C", text: "Jabariyah menyatakan manusia memiliki kebebasan mutlak dalam berbuat" },
      { key: "D", text: "Qadariyah menyatakan manusia berkehendak bebas atas perbuatannya" },
      { key: "E", text: "Mu'tazilah menempatkan pelaku dosa besar pada posisi di antara mukmin dan kafir" }
    ],
    answer: ["A", "B", "D", "E"],
    explanation: "C salah: Jabariyah justru menyatakan manusia terpaksa dan tidak berkehendak. Kebebasan manusia adalah ajaran Qadariyah."
  },
  {
    id: 23, category: "Ahlussunnah & Syiah", type: "Multiple Respond", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi tokoh dan karakteristik pemikiran Asy'ariyah dan Maturidiyah",
    stimulus: "Asy'ariyah dan Maturidiyah adalah dua aliran utama dalam Ahlussunnah wal Jama'ah.",
    question: "Pilihlah semua pernyataan yang BENAR tentang Asy'ariyah dan Maturidiyah! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Asy'ariyah didirikan oleh Abu al-Hasan al-Asy'ari" },
      { key: "B", text: "Abu Manshur al-Maturidi berasal dari Samarkand" },
      { key: "C", text: "Keduanya termasuk Ahlussunnah wal Jama'ah" },
      { key: "D", text: "Keduanya menolak sepenuhnya penggunaan akal" },
      { key: "E", text: "Washil bin Atha' adalah pendiri Maturidiyah" }
    ],
    answer: ["A", "B", "C"],
    explanation: "D salah: keduanya tetap memakai akal dengan wahyu sebagai pedoman utama. E salah: Washil bin Atha' pendiri Mu'tazilah."
  },
  {
    id: 24, category: "Tasawuf", type: "Multiple Respond", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menganalisis karakteristik empat tingkatan spiritual dalam Islam",
    stimulus: "Tasawuf mengenal empat tingkatan: syariat, tarikat, hakikat, dan ma'rifat.",
    question: "Pilihlah semua pernyataan yang BENAR tentang keempat tingkatan tersebut! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Syariat adalah aturan lahir dalam ibadah dan hukum Islam" },
      { key: "B", text: "Tarikat adalah jalan atau metode pembinaan spiritual untuk mendekatkan diri kepada Allah" },
      { key: "C", text: "Hakikat adalah menyadari makna terdalam di balik amalan lahir" },
      { key: "D", text: "Ma'rifat membolehkan seseorang meninggalkan salat" },
      { key: "E", text: "Ma'rifat adalah mengenal Allah secara mendalam dengan hati dan tetap menjalankan syariat" }
    ],
    answer: ["A", "B", "C", "E"],
    explanation: "D salah. Ma'rifat tidak menggugurkan kewajiban syariat; semakin dekat kepada Allah, seseorang semakin taat."
  },
  {
    id: 25, category: "Akhlak Tercela", type: "Multiple Respond", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menentukan upaya pencegahan perilaku khamr, judi, dan pencurian",
    stimulus: "Sekolah mengadakan program pencegahan perilaku khamr, judi, dan pencurian di kalangan remaja.",
    question: "Pilihlah semua upaya pencegahan yang TEPAT! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Memperkuat iman dan ketakwaan melalui pembiasaan ibadah" },
      { key: "B", text: "Memilih lingkungan pergaulan yang baik" },
      { key: "C", text: "Mengisi waktu dengan kegiatan positif seperti olahraga, organisasi, dan belajar" },
      { key: "D", text: "Mencoba sedikit agar tahu bahayanya" },
      { key: "E", text: "Membiasakan hidup jujur dan mencari rezeki yang halal" }
    ],
    answer: ["A", "B", "C", "E"],
    explanation: "D salah: mencoba hal yang haram adalah pintu kecanduan dan dosa. Pencegahan dilakukan dengan iman, lingkungan baik, kegiatan positif, dan kejujuran."
  },
  {
    id: 26, category: "Akhlak Tercela", type: "Multiple Respond", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi perilaku yang mencerminkan penghormatan terhadap jiwa dan martabat manusia",
    stimulus: "Islam memuliakan jiwa dan kehormatan manusia serta melarang segala bentuk kekerasan.",
    question: "Pilihlah semua perilaku yang mencerminkan penghormatan terhadap jiwa dan martabat manusia! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Menyelesaikan perselisihan dengan musyawarah, bukan kekerasan" },
      { key: "B", text: "Tidak merundung atau menghina teman" },
      { key: "C", text: "Membalas dendam atas ejekan dengan memukul" },
      { key: "D", text: "Menolong korban kecelakaan dan menjaga keselamatan orang lain" },
      { key: "E", text: "Menyebarkan aib orang lain di media sosial" }
    ],
    answer: ["A", "B", "D"],
    explanation: "C dan E salah: keduanya melukai jiwa dan kehormatan orang lain. A, B, D menjaga keselamatan dan martabat manusia."
  },
  {
    id: 27, category: "Akhlak Tercela", type: "Multiple Respond", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menentukan cara mengajak dan membiasakan salat dalam kehidupan sehari-hari",
    stimulus: "Salat adalah tiang agama, sehingga meninggalkannya termasuk perbuatan tercela.",
    question: "Pilihlah semua cara yang TEPAT untuk mengajak dan membiasakan salat! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Memberi teladan dengan salat tepat waktu" },
      { key: "B", text: "Mengajak dengan lemah lembut, misalnya salat berjamaah" },
      { key: "C", text: "Membiasakan sejak dini dan secara bertahap" },
      { key: "D", text: "Mengejek orang yang tertinggal salat" },
      { key: "E", text: "Membiarkan sampai ia dewasa tanpa diingatkan" }
    ],
    answer: ["A", "B", "C"],
    explanation: "D dan E salah. Mengajak salat dilakukan dengan teladan, lemah lembut, dan pembiasaan sejak dini (anak diperintahkan salat sejak usia 7 tahun, HR. Abu Dawud)."
  },
  {
    id: 28, category: "Akhlak Tercela", type: "Multiple Respond", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis penerapan nilai amanah dan antikorupsi dalam pengelolaan dana sosial",
    stimulus: "Panitia zakat dan santunan anak yatim di sebuah masjid mengelola dana dari warga.",
    question: "Pilihlah semua tindakan yang mencerminkan amanah dan antikorupsi! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Mencatat dan melaporkan penerimaan serta penggunaan dana secara transparan" },
      { key: "B", text: "Menyalurkan dana sesuai peruntukan dan penerima yang berhak" },
      { key: "C", text: "Meminjam sementara dana tanpa izin lalu dikembalikan" },
      { key: "D", text: "Menolak suap atau imbalan yang menyimpangkan penyaluran dana" },
      { key: "E", text: "Menyisihkan sebagian dana untuk keperluan pribadi karena sudah bekerja keras" }
    ],
    answer: ["A", "B", "D"],
    explanation: "C dan E salah karena memakai dana amanah tanpa hak (ghulul). Amanah dijaga dengan transparansi, ketepatan penyaluran, dan menolak suap."
  },
  {
    id: 29, category: "Keteladanan Tokoh", type: "Multiple Respond", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi perilaku yang mencerminkan keteladanan Fatimah az-Zahra r.a.",
    stimulus: "Fatimah az-Zahra r.a. dikenal dengan kesederhanaan dan kesabarannya.",
    question: "Pilihlah semua perilaku yang mencerminkan keteladanan Fatimah az-Zahra r.a.! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Mengerjakan pekerjaan rumah sendiri tanpa mengeluh" },
      { key: "B", text: "Bersyukur dengan makanan dan kehidupan yang sederhana" },
      { key: "C", text: "Menuntut harta dan fasilitas berlebihan dari orang tua" },
      { key: "D", text: "Bersabar menghadapi kesulitan hidup" },
      { key: "E", text: "Berfoya-foya karena merasa anak orang terpandang" }
    ],
    answer: ["A", "B", "D"],
    explanation: "C dan E bertentangan dengan keteladanan Fatimah, yang dikenal sederhana, bersyukur, dan sabar."
  },
  {
    id: 30, category: "Keteladanan Tokoh", type: "Multiple Respond", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menentukan implementasi keteladanan Uways al-Qarni dalam kehidupan keluarga",
    stimulus: "Uways al-Qarni dikenal berbakti kepada ibunya dan ikhlas dalam beramal.",
    question: "Pilihlah semua implementasi keteladanan Uways al-Qarni dalam kehidupan keluarga! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Mengutamakan merawat dan membahagiakan orang tua" },
      { key: "B", text: "Berbakti dengan tulus tanpa mengharap pujian" },
      { key: "C", text: "Mengabaikan orang tua demi ibadah sunnah" },
      { key: "D", text: "Menjaga tutur kata, mendoakan, dan menaati orang tua dalam kebaikan" },
      { key: "E", text: "Menyombongkan kebaikan kepada anggota keluarga lain" }
    ],
    answer: ["A", "B", "D"],
    explanation: "C dan E bertentangan dengan keteladanan Uways yang mengutamakan bakti kepada ibu dan menjaga keikhlasan."
  },

  // ===== BENAR-SALAH (31-40) =====
  {
    id: 31, category: "Ilmu Kalam", type: "B-S", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menganalisis hubungan peristiwa tahkim dengan munculnya aliran Khawarij",
    stimulus: "Pernyataan: Khawarij muncul karena sebagian pengikut Ali bin Abi Thalib tidak setuju dengan tahkim antara Ali dan Muawiyah.",
    question: "Apakah pernyataan tersebut benar atau salah?",
    options: [ { key: "Benar", text: "Benar" }, { key: "Salah", text: "Salah" } ],
    answer: "Benar",
    explanation: "BENAR. Penolakan terhadap tahkim membuat sebagian pengikut Ali keluar dari barisannya. Mereka disebut Khawarij."
  },
  {
    id: 32, category: "Ilmu Kalam", type: "B-S", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menilai kesesuaian pernyataan tentang pandangan Murji'ah terhadap pelaku dosa besar",
    stimulus: "Pernyataan: Murji'ah berpendapat bahwa pelaku dosa besar pasti kafir dan kekal di neraka.",
    question: "Apakah pernyataan tersebut benar atau salah?",
    options: [ { key: "Benar", text: "Benar" }, { key: "Salah", text: "Salah" } ],
    answer: "Salah",
    explanation: "SALAH. Itu pandangan Khawarij. Murji'ah menganggap pelaku dosa besar tetap mukmin dan urusannya ditunda kepada Allah."
  },
  {
    id: 33, category: "Ilmu Kalam", type: "B-S", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Membandingkan konsep kehendak manusia menurut Jabariyah dan Qadariyah",
    stimulus: "Pernyataan: Menurut Jabariyah manusia tidak memiliki kehendak dan terpaksa dalam perbuatannya, sedangkan menurut Qadariyah manusia berkuasa atas perbuatannya sendiri.",
    question: "Apakah pernyataan tersebut benar atau salah?",
    options: [ { key: "Benar", text: "Benar" }, { key: "Salah", text: "Salah" } ],
    answer: "Benar",
    explanation: "BENAR. Jabariyah = manusia terpaksa (jabr). Qadariyah = manusia memiliki kekuasaan atas perbuatannya (qudrah)."
  },
  {
    id: 34, category: "Ilmu Kalam", type: "B-S", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menganalisis prinsip utama Mu'tazilah dan konsep Al-Manzilah bain al-Manzilatain",
    stimulus: "Pernyataan: Al-Manzilah bain al-Manzilatain adalah salah satu dari lima prinsip utama (Al-Ushul al-Khamsah) Mu'tazilah, yang menempatkan pelaku dosa besar tidak sebagai mukmin dan tidak pula kafir.",
    question: "Apakah pernyataan tersebut benar atau salah?",
    options: [ { key: "Benar", text: "Benar" }, { key: "Salah", text: "Salah" } ],
    answer: "Benar",
    explanation: "BENAR. Lima prinsip Mu'tazilah: At-Tauhid, Al-'Adl, Al-Wa'd wal Wa'id, Al-Manzilah bain al-Manzilatain, dan Amar ma'ruf nahi munkar."
  },
  {
    id: 35, category: "Ahlussunnah & Syiah", type: "B-S", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menilai hubungan penggunaan akal dan dalil naqli dalam pemikiran Ahlussunnah wal Jama'ah",
    stimulus: "Pernyataan: Asy'ariyah dan Maturidiyah menolak penggunaan akal sama sekali dan hanya menerima dalil naqli.",
    question: "Apakah pernyataan tersebut benar atau salah?",
    options: [ { key: "Benar", text: "Benar" }, { key: "Salah", text: "Salah" } ],
    answer: "Salah",
    explanation: "SALAH. Keduanya memakai akal sebagai alat memahami dan membela dalil, dengan wahyu (naqli) sebagai pedoman utama. Sikapnya moderat."
  },
  {
    id: 36, category: "Tasawuf", type: "B-S", level: "C5 (Mengevaluasi)", kategori_kisi: "HOTS",
    indikator: "Mengevaluasi pemahaman tentang hubungan ma'rifat dan kewajiban syariat",
    stimulus: "Pernyataan: Seseorang yang sudah mencapai ma'rifat boleh meninggalkan salat dan kewajiban syariat lainnya.",
    question: "Apakah pernyataan tersebut benar atau salah?",
    options: [ { key: "Benar", text: "Benar" }, { key: "Salah", text: "Salah" } ],
    answer: "Salah",
    explanation: "SALAH. Ma'rifat tidak menggugurkan syariat. Semakin dekat dengan Allah, seseorang justru semakin taat menjalankan kewajibannya."
  },
  {
    id: 37, category: "Akhlak Tercela", type: "B-S", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menganalisis dampak khamr dan perjudian terhadap kehidupan individu dan sosial",
    stimulus: "Pernyataan: Khamr dan judi dapat menimbulkan permusuhan dan kebencian di antara manusia serta melalaikan dari mengingat Allah dan salat (QS. Al-Ma'idah: 91).",
    question: "Apakah pernyataan tersebut benar atau salah?",
    options: [ { key: "Benar", text: "Benar" }, { key: "Salah", text: "Salah" } ],
    answer: "Benar",
    explanation: "BENAR. Allah menyebutkan bahwa setan hendak menimbulkan permusuhan dan kebencian lewat khamr dan judi, serta menghalangi dari zikir dan salat."
  },
  {
    id: 38, category: "Akhlak Tercela", type: "B-S", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menilai penerapan adab dan birrul walidain dalam kehidupan keluarga",
    stimulus: "Pernyataan: Mengucapkan kata \"ah\" kepada orang tua diperbolehkan asalkan dengan nada rendah, sehingga tidak termasuk durhaka.",
    question: "Apakah pernyataan tersebut benar atau salah?",
    options: [ { key: "Benar", text: "Benar" }, { key: "Salah", text: "Salah" } ],
    answer: "Salah",
    explanation: "SALAH. QS. Al-Isra': 23 melarang mengucapkan kata \"ah\" kepada orang tua dan membentak mereka. Anak diperintahkan berkata dengan perkataan yang mulia."
  },
  {
    id: 39, category: "Akhlak Tercela", type: "B-S", level: "C4 (Menganalisis)", kategori_kisi: "HOTS",
    indikator: "Menganalisis penyalahgunaan amanah dalam pengelolaan harta anak yatim",
    stimulus: "Pernyataan: Pengelola dana anak yatim boleh mengambil sebagian kecil dana untuk keperluan pribadi tanpa izin, asalkan jumlahnya sedikit dan akan dikembalikan.",
    question: "Apakah pernyataan tersebut benar atau salah?",
    options: [ { key: "Benar", text: "Benar" }, { key: "Salah", text: "Salah" } ],
    answer: "Salah",
    explanation: "SALAH. Harta anak yatim adalah amanah. Memakainya tanpa hak, sekecil apa pun, termasuk penyalahgunaan amanah dan diancam dalam QS. An-Nisa': 10."
  },
  {
    id: 40, category: "Keteladanan Tokoh", type: "B-S", level: "C4 (Menganalisis)", kategori_kisi: "Sedang",
    indikator: "Menilai penerapan nilai kesederhanaan, kesabaran, dan bakti kepada orang tua",
    stimulus: "Pernyataan: Nilai kesederhanaan dan kesabaran Fatimah az-Zahra serta bakti Uways al-Qarni kepada ibunya dapat diterapkan dengan hidup sederhana, sabar menghadapi ujian, dan menghormati orang tua.",
    question: "Apakah pernyataan tersebut benar atau salah?",
    options: [ { key: "Benar", text: "Benar" }, { key: "Salah", text: "Salah" } ],
    answer: "Benar",
    explanation: "BENAR. Keteladanan keduanya relevan diterapkan: sederhana, sabar, dan berbakti kepada orang tua."
  }
];

// DATA KISI-KISI & SOAL BAHASA ARAB KELAS XI (SAS GANJIL 2026/2027)
const ARAB_SUMMARY = {
  "title": "Ringkasan Kilat Bahasa Arab Kelas XI (SAS Ganjil 2026-2027)",
  "sections": [
    {
      "category": "1. Ciri-Ciri Fi'il Mudhari' (الفعل المضارع) & Fi'il Madhi (الفعل الماضي)",
      "points": [
        "**Fi'il Mudhari' (الفعل المضارع)**: Kata kerja yang menunjukkan kejadian sedang berlangsung atau akan datang.",
        "  • **Ciri Utama**: Diawali salah satu huruf *Mudhara'ah* (**أ - ن - ي - ت** / *Anaytu*), seperti: يَذْهَبُ (dia lk pergi), تَذْهَبُ (dia pr/kamu lk pergi), أَذْهَبُ (saya pergi), نَذْهَبُ (kami pergi).",
        "  • **Penanda Waktu**: Dapat dimasuki huruf **سَـ** (akan dekat, misal: سَيَفْحَصُ), **سَوْفَ** (akan jauh), atau **لَمْ** / **لَنْ**.",
        "  • **Kosakata Tema Kesehatan (الصِّحَّة)**: يَفْحَصُ الطَّبِيبُ الْمَرِيضَ (dokter memeriksa pasien), يَتَنَاوَلُ الدَّوَاءَ (minum obat), يَشْعُرُ بِأَلَمٍ (merasa sakit), تَزُورُ الْمُسْتَشْفَى (mengunjungi rumah sakit).",
        "**Fi'il Madhi (الفعل الماضي)**: Kata kerja yang menunjukkan kejadian telah lampau (masa lalu).",
        "  • **Ciri Utama**: Tidak diawali huruf mudhara'ah sebagai tambahan waktu, dan diakhiri perubahan dhamir muttashil (تَ، تِ، تُ، نَا، وَا، نَ، تْ).",
        "  • **Penanda Waktu Lampau**: أَمْسِ (kemarin), فِي الأُسْبُوعِ الْمَاضِي (pekan lalu), فِي الْعُطْلَةِ الْمَاضِيَةِ (pada liburan lalu).",
        "  • **Kosakata Tema Pariwisata (السِّيَاحَة)**: سَافَرَ إِلَى الْجَبَلِ (bepergian ke gunung), زَارَ الشَّاطِئَ (mengunjungi pantai), شَاهَدَ الْمَنَاظِرَ الْجَمِيلَةَ (menyaksikan pemandangan indah), رَكِبَ الطَّائِرَةَ (naik pesawat).",
        "**Pembeda dengan Ism Fa'il & Kalimat Nafi**:",
        "  • **Ism Fa'il (اسم الفاعل)**: Kata benda pelaku berpola فَاعِلٌ atau مُفْعِلٌ/مُتَفَعِّلٌ (bisa bertanwin atau beralif-lam, contoh: مُسَافِرٌ, زَائِرٌ, فَاحِصٌ).",
        "  • **Kalimat Nafi (الجملة المنفية)**: Kalimat penyangkalan yang diawali **لَا / لَمْ / لَنْ / مَا / لَيْسَ** (misal: لَمْ يَذْهَبْ, مَا سَافَرَ)."
      ]
    },
    {
      "category": "2. Tashrif Fi'il Mudhari' Sesuai Fa'il / Dhamir (Tema Kesehatan - الصِّحَّة)",
      "points": [
        "**هِيَ (Dia Pr) / Mu'annats Mufrad (seperti الطَّبِيبَةُ / فَاطِمَةُ)**: Diawali huruf **تَـ** → تَفْحَصُ (dia pr memeriksa), تَتَنَاوَلُ (dia pr mengonsumsi), تَشْرَبُ (dia pr minum).",
        "**أَنَا (Saya)**: Diawali huruf **أَ** → أَفْحَصُ (saya memeriksa), أَتَنَاوَلُ الدَّوَاءَ (saya minum obat), أَزُورُ الطَّبِيبَ (saya mengunjungi dokter).",
        "**نَحْنُ (Kami/Kita)**: Diawali huruf **نَـ** → نَفْحَصُ (kami memeriksa), نُحَافِظُ عَلَى الصِّحَّةِ (kami menjaga kesehatan), نَمَارِسُ الرِّيَاضَةَ (kami berolahraga).",
        "**هُمْ (Mereka Lk)**: Diawali **يَـ** dan diakhiri **ـونَ** → يَفْحَصُونَ, يَتَنَاوَلُونَ, يَذْهَبُونَ إِلَى الْمُسْتَشْفَى.",
        "**هُمَا (Mereka Berdua Pr / Mutsanna Mu'annats)**: Diawali **تَـ** dan diakhiri **ـانِ** → الطَّالِبَتَانِ تَزُورَانِ الْمَرِيضَ (dua siswi itu menjenguk orang sakit), تَتَنَاوَلَانِ الدَّوَاءَ.",
        "**أَنْتِ (Kamu Pr)**: Diawali **تَـ** dan diakhiri **ـينَ** → تَشْرَبِينَ الدَّوَاءَ (kamu pr minum obat), تَشْعُرِينَ بِالصُّدَاعِ (kamu pr merasa pusing).",
        "**أَنْتُمَا (Kalian Berdua)**: Diawali **تَـ** dan diakhiri **ـانِ** → تَزُورَانِ, تَذْهَبَانِ, تَفْحَصَانِ.",
        "**أَنْتُمْ (Kalian Lk)**: Diawali **تَـ** dan diakhiri **ـونَ** → تَتَنَاوَلُونَ, تَذْهَبُونَ, تَحْفَظُونَ."
      ]
    },
    {
      "category": "3. Tashrif Fi'il Madhi Sesuai Fa'il / Dhamir (Tema Pariwisata - السِّيَاحَة)",
      "points": [
        "**هُوَ (Dia Lk)**: Bentuk dasar tanpa akhiran dhamir → سَافَرَ (dia lk telah bepergian), زَارَ (dia lk telah mengunjungi).",
        "**هِيَ (Dia Pr)**: Ditambah **تْ** (Ta' Ta'nits Sakinah) → سَافَرَتْ, زَارَتْ.",
        "**هُمَا (Mereka Berdua Lk / Mutsanna Mudzakkar)**: Ditambah **ا** (Alif Itsnain) → الطَّالِبَانِ سَافَرَا إِلَى بَالِي (dua siswa lk itu telah bepergian ke Bali), زَارَا.",
        "**هُمَا (Mereka Berdua Pr / Mutsanna Mu'annats)**: Ditambah **تَا** → الطَّالِبَتَانِ سَافَرَتَا إِلَى الْجَبَلِ (dua siswi pr itu telah bepergian ke gunung), زَارَتَا.",
        "**هُمْ (Mereka Lk)**: Ditambah **وْا** (Wawu Jama'ah) → السَّائِحُونَ زَارُوا الْمَتْحَفَ (para wisatawan itu telah mengunjungi museum), سَافَرُوا.",
        "**هُنَّ (Mereka Pr)**: Ditambah **نَ** (Nun Niswah) → الطَّالِبَاتُ سَافَرْنَ إِلَى الشَّاطِئِ (para siswi itu telah bepergian ke pantai), زُرْنَ.",
        "**أَنْتَ (Kamu Lk)**: Ditambah **تَ** → سَافَرْتَ, زُرْتَ, شَاهَدْتَ.",
        "**أَنْتِ (Kamu Pr)**: Ditambah **تِ** → سَافَرْتِ, زُرْتِ, شَاهَدْتِ.",
        "**أَنْتُنَّ (Kalian Pr)**: Ditambah **تُنَّ** → سَافَرْتُنَّ, زُرْتُنَّ, رَكِبْتُنَّ.",
        "**أَنَا (Saya)**: Ditambah **تُ** → سَافَرْتُ, زُرْتُ, قَضَيْتُ الْعُطْلَةَ (saya telah menghabiskan liburan).",
        "**نَحْنُ (Kami/Kita)**: Ditambah **نَا** → سَافَرْنَا, زُرْنَا, شَاهَدْنَا الْمَنَاظِرَ الْجَمِيلَةَ."
      ]
    }
  ]
};

const ARAB_QUESTIONS = [
  {
    "id": 1,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan kalimat berfi'il mudhari' di antara madhi, ism fa'il, dan kalimat nafi.",
    "stimulus": "Perhatikan empat kalimat bertema kesehatan (الصِّحَّة) berikut ini untuk mengidentifikasi struktur kata kerjanya:",
    "question": "Manakah di antara kalimat berikut yang menggunakan Fi'il Mudhari' (الفعل المضارع) secara tepat?",
    "options": [
      {
        "key": "A",
        "text": "فَحَصَ الطَّبِيبُ الْمَرِيضَ فِي الْمُسْتَشْفَى أَمْسِ"
      },
      {
        "key": "B",
        "text": "يَفْحَصُ الطَّبِيبُ الْمَرِيضَ فِي غُرْفَةِ الْفَحْصِ الآنَ"
      },
      {
        "key": "C",
        "text": "الطَّبِيبُ فَاحِصٌ لِلْمَرِيضِ فِي الْعِيَادَةِ"
      },
      {
        "key": "D",
        "text": "مَا فَحَصَ الطَّبِيبُ الْمَرِيضَ بِسَبَبِ الزِّحَامِ"
      }
    ],
    "answer": "B",
    "explanation": "Pilihan B menggunakan Fi'il Mudhari' 'يَفْحَصُ' (sedang memeriksa) yang diawali huruf mudhara'ah 'يَـ' dan disertai keterangan waktu sekarang (الآنَ). Pilihan A adalah Fi'il Madhi (فَحَصَ), C adalah Ism Fa'il (فَاحِصٌ), dan D adalah kalimat Nafi lampau (مَا فَحَصَ)."
  },
  {
    "id": 2,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan kalimat berfi'il madhi di antara mudhari', ism fa'il, dan kalimat nafi.",
    "stimulus": "Perhatikan empat kalimat bertema pariwisata (السِّيَاحَة) berikut ini:",
    "question": "Kalimat manakah yang menggunakan struktur Fi'il Madhi (الفعل الماضي)?",
    "options": [
      {
        "key": "A",
        "text": "يُسَافِرُ السَّائِحُ إِلَى جَزِيرَةِ بَالِي غَدًا"
      },
      {
        "key": "B",
        "text": "السَّائِحُ مُسَافِرٌ إِلَى الْمَدِينَةِ الْقَدِيمَةِ"
      },
      {
        "key": "C",
        "text": "سَافَرَ السَّائِحُ إِلَى جَزِيرَةِ بَالِي فِي الأُسْبُوعِ الْمَاضِي"
      },
      {
        "key": "D",
        "text": "لَنْ يُسَافِرَ السَّائِحُ إِلَى الْجَبَلِ فِي فَصْلِ الْمَطَرِ"
      }
    ],
    "answer": "C",
    "explanation": "Pilihan C mengandung Fi'il Madhi 'سَافَرَ' (telah bepergian) yang selaras dengan keterangan waktu lampau 'فِي الأُسْبُوعِ الْمَاضِي' (pekan lalu). Pilihan A adalah Fi'il Mudhari', B adalah Ism Fa'il (مُسَافِرٌ), dan D adalah kalimat Nafi masa depan (لَنْ يُسَافِرَ)."
  },
  {
    "id": 3,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan kalimat berfi'il madhi di antara mudhari', ism fa'il, dan kalimat nafi.",
    "stimulus": "Cermati perbedaan bentuk kata kerja dan kata benda pelaku pada kalimat bertema wisata alam berikut:",
    "question": "Manakah kalimat yang di dalamnya terdapat Fi'il Madhi?",
    "options": [
      {
        "key": "A",
        "text": "زَارَ أَحْمَدُ شَاطِئَ الْبَحْرِ مَعَ أُسْرَتِهِ"
      },
      {
        "key": "B",
        "text": "يَزُورُ أَحْمَدُ حَدِيقَةَ الْحَيَوَانَاتِ كُلَّ عُطْلَةٍ"
      },
      {
        "key": "C",
        "text": "أَحْمَدُ زَائِرٌ لِلْمَتْحَفِ الْوَطَنِيِّ"
      },
      {
        "key": "D",
        "text": "لَمْ يَزُرْ أَحْمَدُ الْمَعَالِمَ السِّيَاحِيَّةَ"
      }
    ],
    "answer": "A",
    "explanation": "Kata 'زَارَ' (telah mengunjungi) pada pilihan A merupakan Fi'il Madhi. Pilihan B menggunakan Fi'il Mudhari' (يَزُورُ), pilihan C menggunakan Ism Fa'il (زَائِرٌ), dan pilihan D diawali huruf Nafi 'لَمْ'."
  },
  {
    "id": 4,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan kalimat berfi'il mudhari' di antara madhi, ism fa'il, dan kalimat nafi.",
    "stimulus": "Perhatikan empat kalimat seputar kebiasaan hidup sehat berikut:",
    "question": "Kalimat yang menggunakan Fi'il Mudhari' ditunjukkan oleh pilihan...",
    "options": [
      {
        "key": "A",
        "text": "تَنَاوَلَ الْمَرِيضُ الدَّوَاءَ بَعْدَ الْفُطُورِ"
      },
      {
        "key": "B",
        "text": "يَتَنَاوَلُ الْمَرِيضُ الدَّوَاءَ ثَلَاثَ مَرَّاتٍ فِي الْيَوْمِ"
      },
      {
        "key": "C",
        "text": "الْمَرِيضُ مُتَنَاوِلٌ لِلدَّوَاءِ بِانْتِظَامٍ"
      },
      {
        "key": "D",
        "text": "لَا يَتَنَاوَلُ الطِّفْلُ الطَّعَامَ الْمُلَوَّثَ"
      }
    ],
    "answer": "B",
    "explanation": "Pilihan B memuat Fi'il Mudhari' positif 'يَتَنَاوَلُ' (sedang/rutin mengonsumsi) yang diawali huruf mudhara'ah 'يَـ'. Pilihan A adalah Fi'il Madhi (تَنَاوَلَ), C adalah Ism Fa'il (مُتَنَاوِلٌ), dan D adalah kalimat Nafi (diawali لَا)."
  },
  {
    "id": 5,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan kalimat berfi'il mudhari' di antara madhi, ism fa'il, dan kalimat nafi.",
    "stimulus": "Amati empat kalimat yang berkaitan dengan aktivitas olahraga untuk kesehatan:",
    "question": "Manakah kalimat berikut yang termasuk kalimat Fi'il Mudhari'?",
    "options": [
      {
        "key": "A",
        "text": "مَارَسَ الطُّلَّابُ الرِّيَاضَةَ فِي الْمَلْعَبِ"
      },
      {
        "key": "B",
        "text": "الطُّلَّابُ مُمَارِسُونَ لِلرِّيَاضَةِ الصَّبَاحِيَّةِ"
      },
      {
        "key": "C",
        "text": "يُمَارِسُ الطُّلَّابُ الرِّيَاضَةَ لِتَقْوِيَةِ الْجِسْمِ"
      },
      {
        "key": "D",
        "text": "مَا مَارَسَ الْكَسْلَانُ التَّمَارِينَ الرِّيَاضِيَّةَ"
      }
    ],
    "answer": "C",
    "explanation": "'يُمَارِسُ' pada pilihan C adalah Fi'il Mudhari' yang diawali huruf mudhara'ah 'يُـ'. Pilihan A adalah Fi'il Madhi (مَارَسَ), B adalah Ism Fa'il jamak (مُمَارِسُونَ), dan D adalah kalimat Nafi (مَا مَارَسَ)."
  },
  {
    "id": 6,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan kalimat berfi'il madhi di antara mudhari', ism fa'il, dan kalimat nafi.",
    "stimulus": "Perhatikan kalimat-kalimat bertema pengalaman berlibur berikut:",
    "question": "Kalimat manakah yang mengandung Fi'il Madhi?",
    "options": [
      {
        "key": "A",
        "text": "شَاهَدَ الزَّائِرُونَ الْمَنَاظِرَ الطَّبِيعِيَّةَ الْخَلَّابَةَ"
      },
      {
        "key": "B",
        "text": "يُشَاهِدُ الزَّائِرُونَ غُرُوبَ الشَّمْسِ عَلَى الشَّاطِئِ"
      },
      {
        "key": "C",
        "text": "الزَّائِرُونَ مُشَاهِدُونَ لِلآثَارِ التَّارِيخِيَّةِ"
      },
      {
        "key": "D",
        "text": "لَمْ يُشَاهِدْ عَلِيٌّ شَلَّالَ الْمِيَاهِ"
      }
    ],
    "answer": "A",
    "explanation": "Kata 'شَاهَدَ' (telah menyaksikan) pada pilihan A adalah Fi'il Madhi. Pilihan B adalah Fi'il Mudhari' (يُشَاهِدُ), C adalah Ism Fa'il (مُشَاهِدُونَ), dan D adalah kalimat Nafi dengan 'لَمْ'."
  },
  {
    "id": 7,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan kalimat berfi'il mudhari' di antara madhi, ism fa'il, dan kalimat nafi.",
    "stimulus": "Perhatikan empat kalimat bertema kebersihan dan pencegahan penyakit berikut:",
    "question": "Manakah kalimat di bawah ini yang mengandung Fi'il Mudhari'?",
    "options": [
      {
        "key": "A",
        "text": "غَسَلَ الـمُسْلِمُ يَدَيْهِ قَبْلَ الأَكْلِ"
      },
      {
        "key": "B",
        "text": "تَغْسِلُ الأُمُّ الْخَضْرَوَاتِ بِالْمَاءِ النَّظِيفِ"
      },
      {
        "key": "C",
        "text": "الْخَادِمَةُ غَاسِلَةٌ لِلأَطْبَاقِ فِي الْمَطْبَخِ"
      },
      {
        "key": "D",
        "text": "لَنْ يَغْسِلَ الْمُهْمِلُ ثِيَابَهُ الْوَسِخَةَ"
      }
    ],
    "answer": "B",
    "explanation": "Pilihan B menggunakan Fi'il Mudhari' 'تَغْسِلُ' (dia perempuan sedang mencuci) yang diawali huruf mudhara'ah 'تَـ'. Pilihan A adalah Fi'il Madhi (غَسَلَ), C Ism Fa'il (غَاسِلَةٌ), dan D adalah kalimat Nafi (diawali لَنْ)."
  },
  {
    "id": 8,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan kalimat berfi'il madhi di antara mudhari', ism fa'il, dan kalimat nafi.",
    "stimulus": "Cermati kalimat-kalimat seputar perjalanan wisata berikut:",
    "question": "Kalimat manakah yang menggunakan Fi'il Madhi secara tepat?",
    "options": [
      {
        "key": "A",
        "text": "يَرْكَبُ الْمُسَافِرُونَ الْقِطَارَ السَّرِيعَ إِلَى الْمَدِينَةِ"
      },
      {
        "key": "B",
        "text": "الْمُسَافِرُونَ رَاكِبُونَ فِي الْحَافِلَةِ السِّيَاحِيَّةِ"
      },
      {
        "key": "C",
        "text": "رَكِبَ الْمُسَافِرُونَ الطَّائِرَةَ إِلَى مَكَّةَ الْمُكَرَّمَةِ"
      },
      {
        "key": "D",
        "text": "مَا رَكِبَ يُوسُفُ السَّفِينَةَ فِي رِحْلَتِهِ"
      }
    ],
    "answer": "C",
    "explanation": "Pilihan C memuat Fi'il Madhi 'رَكِبَ' (telah menaiki/mengendarai). Pilihan A adalah Fi'il Mudhari' (يَرْكَبُ), B adalah Ism Fa'il (رَاكِبُونَ), dan D adalah kalimat Nafi (مَا رَكِبَ)."
  },
  {
    "id": 9,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan kalimat rumpang bertema kesehatan, Murid melengkapi kalimat dengan fi'il mudhari' yang sesuai fa'il mu'annats (hiya).",
    "stimulus": "فَاطِمَةُ مَرِيضَةٌ بِالزُّكَامِ، فَهِيَ ....... إِلَى الْمُسْتَشْفَى لِمُقَابَلَةِ الطَّبِيبَةِ.",
    "question": "Fi'il mudhari' yang tepat untuk melengkapi kalimat rumpang di atas sesuai dhamir هِيَ (fa'il mu'annats) adalah...",
    "options": [
      {
        "key": "A",
        "text": "يَذْهَبُ"
      },
      {
        "key": "B",
        "text": "تَذْهَبُ"
      },
      {
        "key": "C",
        "text": "أَذْهَبُ"
      },
      {
        "key": "D",
        "text": "نَذْهَبُ"
      }
    ],
    "answer": "B",
    "explanation": "Untuk dhamir هِيَ (dia perempuan / Fatimah), Fi'il Mudhari' diawali dengan huruf mudhara'ah 'تَـ', yaitu 'تَذْهَبُ'. ('يَذْهَبُ' untuk هُوَ, 'أَذْهَبُ' untuk أَنَا, 'نَذْهَبُ' untuk نَحْنُ)."
  },
  {
    "id": 10,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan kalimat rumpang bertema pariwisata, Murid melengkapi kalimat dengan fi'il madhi yang sesuai dhamir ana.",
    "stimulus": "فِي الْعُطْلَةِ الْمَاضِيَةِ، أَنَا ....... جَبَلَ بْرُومُو مَعَ أَصْدِقَائِي.",
    "question": "Bentuk tashrif Fi'il Madhi yang sesuai dengan dhamir أَنَا untuk melengkapi kalimat tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "زَارَ"
      },
      {
        "key": "B",
        "text": "زُرْتَ"
      },
      {
        "key": "C",
        "text": "زُرْتُ"
      },
      {
        "key": "D",
        "text": "زُرْنَا"
      }
    ],
    "answer": "C",
    "explanation": "Tashrif Fi'il Madhi dari زَارَ untuk dhamir أَنَا (saya) berakhiran تْ berharakat dhammah (ـتُ), sehingga menjadi 'زُرْتُ' (saya telah mengunjungi)."
  },
  {
    "id": 11,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan kalimat rumpang bertema kesehatan, Murid melengkapi kalimat dengan fi'il mudhari' yang sesuai dhamir ana.",
    "stimulus": "أَنَا ....... الْخَضْرَوَاتِ وَالْفَوَاكِهَ الطَّازِجَةَ كُلَّ يَوْمٍ لِأَكُونَ صَحِيحًا.",
    "question": "Fi'il mudhari' yang sesuai dengan dhamir أَنَا untuk melengkapi kalimat rumpang di atas adalah...",
    "options": [
      {
        "key": "A",
        "text": "يَأْكُلُ"
      },
      {
        "key": "B",
        "text": "تَأْكُلُ"
      },
      {
        "key": "C",
        "text": "نَأْكُلُ"
      },
      {
        "key": "D",
        "text": "آكُلُ"
      }
    ],
    "answer": "D",
    "explanation": "Fi'il Mudhari' untuk dhamir أَنَا diawali hamzah 'أَ'. Karena fi'il dasarnya أَكَلَ (diawali hamzah), pertemuan dua hamzah ditulis dengan alif maddah menjadi 'آكُلُ' (saya makan)."
  },
  {
    "id": 12,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan kalimat rumpang bertema pariwisata, Murid melengkapi kalimat dengan fi'il madhi yang sesuai dhamir hum.",
    "stimulus": "السَّائِحُونَ الأَجَانِبُ ....... إِلَى إِنْدُونِيسِيَا لِمُشَاهَدَةِ الثَّقَافَاتِ الْمُتَنَوِّعَةِ.",
    "question": "Fi'il madhi yang sesuai dengan fa'il السَّائِحُونَ (dhamir هُمْ) adalah...",
    "options": [
      {
        "key": "A",
        "text": "قَدِمَ"
      },
      {
        "key": "B",
        "text": "قَدِمَتْ"
      },
      {
        "key": "C",
        "text": "قَدِمُوا"
      },
      {
        "key": "D",
        "text": "قَدِمْنَ"
      }
    ],
    "answer": "C",
    "explanation": "Fa'il 'السَّائِحُونَ' adalah jamak mudzakkar salim (setara dhamir هُمْ). Fi'il Madhi untuk dhamir هُمْ diakhiri wawu jama'ah dan alif fariqah (ـُوا), yaitu 'قَدِمُوا' (mereka telah datang)."
  },
  {
    "id": 13,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan kalimat rumpang bertema pariwisata, Murid melengkapi kalimat dengan fi'il madhi yang sesuai fa'il mutsanna mu'annats (humā).",
    "stimulus": "عَائِشَةُ وَخَدِيجَةُ ....... التَّذَاكِرَ السِّيَاحِيَّةَ قَبْلَ دُخُولِ الْحَدِيقَةِ.",
    "question": "Fi'il madhi yang tepat sesuai fa'il mutsanna mu'annats (هُمَا untuk dua perempuan) adalah...",
    "options": [
      {
        "key": "A",
        "text": "اِشْتَرَيَا"
      },
      {
        "key": "B",
        "text": "اِشْتَرَتَا"
      },
      {
        "key": "C",
        "text": "اِشْتَرَيْنَ"
      },
      {
        "key": "D",
        "text": "اِشْتَرَتْ"
      }
    ],
    "answer": "B",
    "explanation": "'عَائِشَةُ وَخَدِيجَةُ' adalah dua orang perempuan (mutsanna mu'annats / هُمَا). Tashrif Fi'il Madhi untuk هُمَا mu'annats adalah 'اِشْتَرَتَا' (mereka berdua perempuan telah membeli). ('اِشْتَرَيَا' untuk dua laki-laki)."
  },
  {
    "id": 14,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan kalimat rumpang bertema kesehatan, Murid melengkapi kalimat dengan fi'il mudhari' yang sesuai dhamir hum.",
    "stimulus": "الأَطِبَّاءُ وَالْمُمَرِّضُونَ ....... الْمَرْضَى فِي الْمُسْتَشْفَى بِإِخْلَاصٍ.",
    "question": "Fi'il mudhari' yang sesuai dengan fa'il jamak mudzakkar (dhamir هُمْ) adalah...",
    "options": [
      {
        "key": "A",
        "text": "يُعَالِجُ"
      },
      {
        "key": "B",
        "text": "تُعَالِجُونَ"
      },
      {
        "key": "C",
        "text": "يُعَالِجُونَ"
      },
      {
        "key": "D",
        "text": "يُعَالِجْنَ"
      }
    ],
    "answer": "C",
    "explanation": "Fa'il 'الأَطِبَّاءُ وَالْمُمَرِّضُونَ' berstatus jamak mudzakkar (dhamir هُمْ). Fi'il Mudhari' untuk هُمْ diawali 'يُـ' dan diakhiri 'ـونَ', menjadi 'يُعَالِجُونَ' (mereka mengobati)."
  },
  {
    "id": 15,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan kalimat rumpang bertema pariwisata, Murid melengkapi kalimat dengan fi'il madhi yang sesuai fa'il mutsanna mudzakkar (humā).",
    "stimulus": "حَسَنٌ وَحُسَيْنٌ ....... الصُّوَرَ التَّذْكَارِيَّةَ أَمَامَ الْبُرْجِ التَّارِيخِيِّ.",
    "question": "Fi'il madhi yang tepat sesuai fa'il mutsanna mudzakkar (هُمَا untuk dua laki-laki) adalah...",
    "options": [
      {
        "key": "A",
        "text": "اِلْتَقَطَا"
      },
      {
        "key": "B",
        "text": "اِلْتَقَطَتَا"
      },
      {
        "key": "C",
        "text": "اِلْتَقَطُوا"
      },
      {
        "key": "D",
        "text": "اِلْتَقَطَ"
      }
    ],
    "answer": "A",
    "explanation": "'حَسَنٌ وَحُسَيْنٌ' adalah dua laki-laki (mutsanna mudzakkar / هُمَا). Tashrif Fi'il Madhi untuk هُمَا mudzakkar diakhiri alif itsnain (ـا), yaitu 'اِلْتَقَطَا' (keduanya telah mengambil foto)."
  },
  {
    "id": 16,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan kalimat rumpang bertema kesehatan, Murid melengkapi kalimat dengan fi'il mudhari' yang sesuai dhamir antumā.",
    "stimulus": "يَا أَحْمَدُ وَيَا زَيْدُ، هَلْ أَنْتُمَا ....... بِالصِّحَّةِ وَالْعَافِيَةِ الْيَوْمَ؟",
    "question": "Fi'il mudhari' yang tepat untuk melengkapi pertanyaan dengan dhamir أَنْتُمَا adalah...",
    "options": [
      {
        "key": "A",
        "text": "يَشْعُرَانِ"
      },
      {
        "key": "B",
        "text": "تَشْعُرَانِ"
      },
      {
        "key": "C",
        "text": "تَشْعُرُونَ"
      },
      {
        "key": "D",
        "text": "تَشْعُرِينَ"
      }
    ],
    "answer": "B",
    "explanation": "Fi'il Mudhari' untuk dhamir أَنْتُمَا (kalian berdua) diawali huruf mudhara'ah 'تَـ' dan diakhiri 'ـانِ', sehingga menjadi 'تَشْعُرَانِ' (kalian berdua merasakan)."
  },
  {
    "id": 17,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan contoh kalimat dan kalimat rumpang bertema kesehatan, Murid mengganti fi'il dengan fi'il mudhari' yang sesuai fa'il mutsanna mu'annats (humā).",
    "stimulus": "Contoh kalimat: الطَّالِبُ يَشْرَبُ الْحَلِيبَ الدَّافِئَ فِي الصَّبَاحِ.\nUbahlah kalimat tersebut apabila subjeknya diganti menjadi dua siswi (mutsanna mu'annats / هُمَا):\nالطَّالِبَتَانِ ....... الْحَلِيبَ الدَّافِئَ فِي الصَّبَاحِ.",
    "question": "Perubahan bentuk Fi'il Mudhari' yang tepat sesuai fa'il الطَّالِبَتَانِ adalah...",
    "options": [
      {
        "key": "A",
        "text": "يَشْرَبَانِ"
      },
      {
        "key": "B",
        "text": "تَشْرَبَانِ"
      },
      {
        "key": "C",
        "text": "تَشْرَبُ"
      },
      {
        "key": "D",
        "text": "يَشْرَبْنَ"
      }
    ],
    "answer": "B",
    "explanation": "Subjek 'الطَّالِبَتَانِ' adalah mutsanna mu'annats (dhamir هُمَا perempuan). Bentuk Fi'il Mudhari' untuk هُمَا mu'annats adalah 'تَشْرَبَانِ' (diawali تَـ dan diakhiri ـانِ)."
  },
  {
    "id": 18,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan contoh kalimat dan kalimat rumpang bertema pariwisata, Murid mengganti fi'il dengan fi'il madhi yang sesuai dhamir anta.",
    "stimulus": "Contoh kalimat: هُوَ رَجَعَ مِنَ الرِّحْلَةِ السِّيَاحِيَّةِ مَسَاءً.\nJika dhamir diubah menjadi أَنْتَ: أَنْتَ ....... مِنَ الرِّحْلَةِ السِّيَاحِيَّةِ مَسَاءً.",
    "question": "Perubahan Fi'il Madhi yang tepat untuk dhamir أَنْتَ adalah...",
    "options": [
      {
        "key": "A",
        "text": "رَجَعْتُ"
      },
      {
        "key": "B",
        "text": "رَجَعْتِ"
      },
      {
        "key": "C",
        "text": "رَجَعْتَ"
      },
      {
        "key": "D",
        "text": "رَجَعْتُمْ"
      }
    ],
    "answer": "C",
    "explanation": "Fi'il Madhi untuk dhamir أَنْتَ (kamu laki-laki) berakhiran huruf تَ berharakat fathah: 'رَجَعْتَ'."
  },
  {
    "id": 19,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan contoh kalimat dan kalimat rumpang bertema kesehatan, Murid mengganti fi'il dengan fi'il mudhari' yang sesuai dhamir anti.",
    "stimulus": "Contoh kalimat: هُوَ يَنَامُ مُبَكِّرًا لِيَسْتَيْقِظَ نَشِيطًا.\nJika subjek diganti menjadi أَنْتِ: أَنْتِ ....... مُبَكِّرًا لِتَسْتَيْقِظِي نَشِيطَةً.",
    "question": "Bentuk Fi'il Mudhari' yang sesuai untuk dhamir أَنْتِ adalah...",
    "options": [
      {
        "key": "A",
        "text": "تَنَامُ"
      },
      {
        "key": "B",
        "text": "تَنَامِينَ"
      },
      {
        "key": "C",
        "text": "يَنَامُونَ"
      },
      {
        "key": "D",
        "text": "تَنَمْنَ"
      }
    ],
    "answer": "B",
    "explanation": "Untuk dhamir أَنْتِ (kamu perempuan), Fi'il Mudhari' diawali 'تَـ' dan diakhiri 'ـينَ', menjadi 'تَنَامِينَ'."
  },
  {
    "id": 20,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan contoh kalimat dan kalimat rumpang bertema pariwisata, Murid mengganti fi'il dengan fi'il madhi yang sesuai dhamir antunna.",
    "stimulus": "Contoh kalimat: هُنَّ تَجَوَّلْنَ فِي الْمَدِينَةِ الْقَدِيمَةِ.\nJika dhamir diubah menjadi أَنْتُنَّ: أَنْتُنَّ ....... فِي الْمَدِينَةِ الْقَدِيمَةِ.",
    "question": "Bentuk Fi'il Madhi yang tepat untuk dhamir أَنْتُنَّ (kalian perempuan) adalah...",
    "options": [
      {
        "key": "A",
        "text": "تَجَوَّلْتُمْ"
      },
      {
        "key": "B",
        "text": "تَجَوَّلْتُنَّ"
      },
      {
        "key": "C",
        "text": "تَجَوَّلْنَا"
      },
      {
        "key": "D",
        "text": "تَجَوَّلَتْ"
      }
    ],
    "answer": "B",
    "explanation": "Fi'il Madhi untuk dhamir أَنْتُنَّ (kalian perempuan) diakhiri dhamir muttashil 'تُنَّ', menjadi 'تَجَوَّلْتُنَّ'."
  },
  {
    "id": 21,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan contoh kalimat dan kalimat rumpang bertema pariwisata, Murid mengganti fi'il dengan fi'il madhi yang sesuai dhamir anti.",
    "stimulus": "Contoh kalimat: أَنَا وَصَلْتُ إِلَى الْفُنْدُقِ فِي السَّاعَةِ الثَّامِنَةِ.\nJika subjek diganti menjadi أَنْتِ: أَنْتِ ....... إِلَى الْفُنْدُقِ فِي السَّاعَةِ الثَّامِنَةِ.",
    "question": "Perubahan Fi'il Madhi yang sesuai dengan dhamir أَنْتِ adalah...",
    "options": [
      {
        "key": "A",
        "text": "وَصَلْتَ"
      },
      {
        "key": "B",
        "text": "وَصَلْتِ"
      },
      {
        "key": "C",
        "text": "وَصَلَتْ"
      },
      {
        "key": "D",
        "text": "وَصَلْنَا"
      }
    ],
    "answer": "B",
    "explanation": "Fi'il Madhi untuk dhamir أَنْتِ (kamu perempuan) diakhiri huruf تِ berharakat kasrah: 'وَصَلْتِ'."
  },
  {
    "id": 22,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan contoh kalimat dan kalimat rumpang bertema kesehatan, Murid mengganti fi'il dengan fi'il mudhari' yang sesuai dhamir nahnu.",
    "stimulus": "Contoh kalimat: هُوَ يُحَافِظُ عَلَى نَظَافَةِ الْبِيئَةِ الْمَدْرَسِيَّةِ.\nJika dhamir diubah menjadi نَحْنُ: نَحْنُ ....... عَلَى نَظَافَةِ الْبِيئَةِ الْمَدْرَسِيَّةِ.",
    "question": "Bentuk Fi'il Mudhari' yang tepat sesuai dhamir نَحْنُ adalah...",
    "options": [
      {
        "key": "A",
        "text": "أُحَافِظُ"
      },
      {
        "key": "B",
        "text": "تُحَافِظُ"
      },
      {
        "key": "C",
        "text": "نُحَافِظُ"
      },
      {
        "key": "D",
        "text": "يُحَافِظُونَ"
      }
    ],
    "answer": "C",
    "explanation": "Untuk dhamir نَحْنُ (kami/kita), Fi'il Mudhari' diawali huruf mudhara'ah 'نُـ' (atau نَـ), menjadi 'نُحَافِظُ'."
  },
  {
    "id": 23,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan contoh kalimat dan kalimat rumpang bertema pariwisata, Murid mengganti fi'il dengan fi'il madhi yang sesuai dhamir nahnu.",
    "stimulus": "Contoh kalimat: هُوَ قَضَى الْعُطْلَةَ الصَّيْفِيَّةَ فِي الْقَرْيَةِ.\nJika subjek diganti menjadi نَحْنُ: نَحْنُ ....... الْعُطْلَةَ الصَّيْفِيَّةَ فِي الْقَرْيَةِ.",
    "question": "Bentuk Fi'il Madhi yang sesuai dengan dhamir نَحْنُ adalah...",
    "options": [
      {
        "key": "A",
        "text": "قَضَيْتُ"
      },
      {
        "key": "B",
        "text": "قَضَيْنَا"
      },
      {
        "key": "C",
        "text": "قَضَوْا"
      },
      {
        "key": "D",
        "text": "قَضَتْ"
      }
    ],
    "answer": "B",
    "explanation": "Fi'il naqish قَضَى apabila bersambung dengan dhamir نَحْنُ (نَا الفاعلين), huruf alif maqshurah kembali menjadi ya' sukun ditambah نَا, sehingga menjadi 'قَضَيْنَا' (kami telah menghabiskan waktu)."
  },
  {
    "id": 24,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan contoh kalimat dan kalimat rumpang bertema kesehatan, Murid mengganti fi'il dengan fi'il mudhari' yang sesuai dhamir antum.",
    "stimulus": "Contoh kalimat: هُوَ يَسْتَرِيحُ فِي الْبَيْتِ بَعْدَ الْعَمَلِ الشَّاقِّ.\nJika subjek diubah menjadi أَنْتُمْ: أَنْتُمْ ....... فِي الْبَيْتِ بَعْدَ الْعَمَلِ الشَّاقِّ.",
    "question": "Bentuk Fi'il Mudhari' yang sesuai untuk dhamir أَنْتُمْ (kalian laki-laki) adalah...",
    "options": [
      {
        "key": "A",
        "text": "يَسْتَرِيحُونَ"
      },
      {
        "key": "B",
        "text": "تَسْتَرِيحُونَ"
      },
      {
        "key": "C",
        "text": "تَسْتَرِحْنَ"
      },
      {
        "key": "D",
        "text": "نَسْتَرِيحُ"
      }
    ],
    "answer": "B",
    "explanation": "Fi'il Mudhari' untuk dhamir أَنْتُمْ (kalian laki-laki) diawali huruf 'تَـ' dan diakhiri 'ـونَ', menjadi 'تَسْتَرِيحُونَ'."
  },
  {
    "id": 25,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan satu kalimat dengan fi'il madhi yang sesuai fa'ilnya.",
    "stimulus": "Perhatikan kesesuaian jenis kelamin (mudzakkar/mu'annats) dan jumlah (mufrad/mutsanna/jamak) antara fi'il dan fa'il pada empat kalimat berikut:",
    "question": "Manakah kalimat yang memiliki kesesuaian gramatikal (tashrif) antara Fi'il Madhi dan Fa'ilnya?",
    "options": [
      {
        "key": "A",
        "text": "الْمُسَافِرَاتُ رَكِبُوا الْحَافِلَةَ السِّيَاحِيَّةَ صَبَاحًا"
      },
      {
        "key": "B",
        "text": "السَّائِحَانِ زَارَتَا الْمَعْبَدَ الْقَدِيمَ أَمْسِ"
      },
      {
        "key": "C",
        "text": "الطَّالِبَاتُ شَاهَدْنَ شُرُوقَ الشَّمْسِ مِنْ قِمَّةِ الْجَبَلِ"
      },
      {
        "key": "D",
        "text": "زَيْنَبُ سَافَرَ إِلَى مَدِينَةِ يُوغْيَاكَرْتَا"
      }
    ],
    "answer": "C",
    "explanation": "Pilihan C benar karena 'الطَّالِبَاتُ' (jamak mu'annats / هُنَّ) dipasangkan dengan Fi'il Madhi 'شَاهَدْنَ' (berakhiran nun niswah). Pilihan A salah (seharusnya رَكِبْنَ), B salah (seharusnya زَارَا), D salah (seharusnya سَافَرَتْ)."
  },
  {
    "id": 26,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan satu kalimat dengan fi'il madhi yang sesuai fa'ilnya.",
    "stimulus": "Analisis struktur jumlah ismiyah dan fi'liyah bertema wisata berikut ini:",
    "question": "Kalimat manakah yang struktur tashrif Fi'il Madhi dan Fa'ilnya paling tepat?",
    "options": [
      {
        "key": "A",
        "text": "نَحْنُ اسْتَمْتَعْتُ بِالْمَنَاظِرِ الْجَمِيلَةِ"
      },
      {
        "key": "B",
        "text": "أَنْتُمَا سَافَرْتُمْ إِلَى الْجَزِيرَةِ"
      },
      {
        "key": "C",
        "text": "الأُسْرَةُ قَضَتْ عُطْلَةَ نِهَايَةِ الأُسْبُوعِ فِي الشَّاطِئِ"
      },
      {
        "key": "D",
        "text": "الزُّوَّارُ دَخَلَ الْمَتْحَفَ الْعِلْمِيَّ"
      }
    ],
    "answer": "C",
    "explanation": "Pilihan C tepat: kata 'الأُسْرَةُ' (keluarga) berstatus mufrad mu'annats (dhamir هِيَ), sehingga memakai Fi'il Madhi 'قَضَتْ' (dengan ta' ta'nits). Pilihan A seharusnya اسْتَمْتَعْنَا, B seharusnya سَافَرْتُمَا, dan D seharusnya دَخَلُوا."
  },
  {
    "id": 27,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan satu kalimat dengan fi'il mudhari' yang sesuai fa'ilnya.",
    "stimulus": "Teliti kesesuaian huruf mudhara'ah dan akhiran dhamir pada empat kalimat bertema kesehatan berikut:",
    "question": "Kalimat manakah yang memiliki kesesuaian antara Fi'il Mudhari' dan Fa'ilnya?",
    "options": [
      {
        "key": "A",
        "text": "الْمُمَرِّضَاتُ يُسَاعِدُونَ الطَّبِيبَ فِي غُرْفَةِ الْعَمَلِيَّاتِ"
      },
      {
        "key": "B",
        "text": "الطَّبِيبَتَانِ تَفْحَصَانِ صِحَّةَ التَّلَامِيذِ فِي الْمَدْرَسَةِ"
      },
      {
        "key": "C",
        "text": "أَنْتِ تَشْرَبُ الدَّوَاءَ فِي الْمَسَاءِ"
      },
      {
        "key": "D",
        "text": "الطُّلَّابُ تَمَارِسُونَ الرِّيَاضَةَ فِي السَّاحَةِ"
      }
    ],
    "answer": "B",
    "explanation": "Pilihan B benar: 'الطَّبِيبَتَانِ' (mutsanna mu'annats / هُمَا) dipasangkan secara tepat dengan 'تَفْحَصَانِ'. Pilihan A salah (seharusnya يُسَاعِدْنَ), C salah (seharusnya تَشْرَبِينَ), dan D salah (seharusnya يُمَارِسُونَ)."
  },
  {
    "id": 28,
    "category": "الصحة (الفعل المضارع)",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan satu kalimat dengan fi'il mudhari' yang sesuai fa'ilnya.",
    "stimulus": "Perhatikan empat kalimat bertema pola makan dan kesehatan tubuh berikut:",
    "question": "Manakah kalimat yang tashrif Fi'il Mudhari' dan subjeknya sesuai kaidah nahwu-sharaf?",
    "options": [
      {
        "key": "A",
        "text": "الأُمَّهَاتُ يُعِدُّونَ الطَّعَامَ الصِّحِّيَّ لِلأَوْلَادِ"
      },
      {
        "key": "B",
        "text": "يَا أَخِي، هَلْ تَشْعُرِينَ بِأَلَمٍ فِي رَأْسِكَ؟"
      },
      {
        "key": "C",
        "text": "الْمَرْضَى يَنْتَظِرُونَ دَوْرَهُمْ أَمَامَ عِيَادَةِ الطَّبِيبِ"
      },
      {
        "key": "D",
        "text": "فَاطِمَةُ يَتَنَاوَلُ الْفَاكِهَةَ بَعْدَ الْغَدَاءِ"
      }
    ],
    "answer": "C",
    "explanation": "Pilihan C benar karena 'الْمَرْضَى' (jamak mudzakkar / هُمْ) dipasangkan dengan 'يَنْتَظِرُونَ'. Pilihan A salah (seharusnya يُعْدِدْنَ), B salah (خِطَاب untuk laki-laki seharusnya تَشْعُرُ), dan D salah (فَاطِمَةُ mu'annats seharusnya تَتَنَاوَلُ)."
  },
  {
    "id": 29,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan kalimat berbahasa Indonesia bertema pariwisata, Murid menerjemahkan kalimat Indonesia berpenanda lampau ke Arab dengan fi'il madhi untuk nahnu.",
    "stimulus": "Kalimat Bahasa Indonesia:\n\"Kami telah mengunjungi museum bersejarah dan menyaksikan pemandangan indah pada liburan yang lalu.\"",
    "question": "Terjemahan Bahasa Arab yang paling tepat menggunakan Fi'il Madhi untuk dhamir نَحْنُ adalah...",
    "options": [
      {
        "key": "A",
        "text": "زُرْتُ الْمَتْحَفَ التَّارِيخِيَّ وَشَاهَدْتُ الْمَنَاظِرَ الْجَمِيلَةَ فِي الْعُطْلَةِ الْمَاضِيَةِ"
      },
      {
        "key": "B",
        "text": "نَزُورُ الْمَتْحَفَ التَّارِيخِيَّ وَنُشَاهِدُ الْمَنَاظِرَ الْجَمِيلَةَ فِي الْعُطْلَةِ"
      },
      {
        "key": "C",
        "text": "زُرْنَا الْمَتْحَفَ التَّارِيخِيَّ وَشَاهَدْنَا الْمَنَاظِرَ الْجَمِيلَةَ فِي الْعُطْلَةِ الْمَاضِيَةِ"
      },
      {
        "key": "D",
        "text": "زَارُوا الْمَتْحَفَ التَّارِيخِيَّ وَشَاهَدُوا الْمَنَاظِرَ الْجَمِيلَةَ فِي الْعُطْلَةِ الْمَاضِيَةِ"
      }
    ],
    "answer": "C",
    "explanation": "Subjek 'Kami' (نَحْنُ) dengan penanda waktu lampau ('telah... pada liburan yang lalu') diterjemahkan dengan Fi'il Madhi berakhiran نَا: 'زُرْنَا' (kami telah mengunjungi) dan 'شَاهَدْنَا' (kami telah menyaksikan)."
  },
  {
    "id": 30,
    "category": "السياحة (الفعل الماضي)",
    "type": "PG",
    "level": "C3 (Mengaplikasikan)",
    "kategori_kisi": "Sedang",
    "indikator": "Disajikan kalimat berbahasa Indonesia bertema pariwisata, Murid menerjemahkan kalimat Indonesia berpenanda lampau ke Arab dengan fi'il madhi untuk hunna.",
    "stimulus": "Kalimat Bahasa Indonesia:\n\"Para siswi itu telah bepergian ke pantai dan beristirahat di hotel kemarin.\"",
    "question": "Terjemahan Bahasa Arab yang tepat menggunakan Fi'il Madhi untuk dhamir هُنَّ (الطَّالِبَاتُ) adalah...",
    "options": [
      {
        "key": "A",
        "text": "الطَّالِبَاتُ سَافَرُوا إِلَى الشَّاطِئِ وَاسْتَرَاحُوا فِي الْفُنْدُقِ أَمْسِ"
      },
      {
        "key": "B",
        "text": "الطَّالِبَاتُ سَافَرْنَ إِلَى الشَّاطِئِ وَاسْتَرَحْنَ فِي الْفُنْدُقِ أَمْسِ"
      },
      {
        "key": "C",
        "text": "الطَّالِبَاتُ يُسَافِرْنَ إِلَى الشَّاطِئِ وَيَسْتَرِحْنَ فِي الْفُنْدُقِ"
      },
      {
        "key": "D",
        "text": "الطَّالِبَاتُ سَافَرَتْ إِلَى الشَّاطِئِ وَاسْتَرَاحَتْ فِي الْفُنْدُقِ أَمْسِ"
      }
    ],
    "answer": "B",
    "explanation": "'Para siswi itu' adalah jamak mu'annats (الطَّالِبَاتُ / هُنَّ). Dalam bentuk lampau (أَمْسِ), Fi'il Madhi harus berakhiran nun niswah (ـنَ): 'سَافَرْنَ' dan 'اسْتَرَحْنَ'."
  },
  {
    "id": 31,
    "category": "الصحة (الفعل المضارع)",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan dua fi'il mudhari' yang sesuai fa'ilnya.",
    "stimulus": "Perhatikan empat kalimat bertema kesehatan (الصِّحَّة) berikut ini untuk menganalisis kesesuaian Fi'il Mudhari' dan Fa'ilnya:",
    "question": "Pilihlah DUA kalimat yang menggunakan tashrif Fi'il Mudhari' yang SESUAI dengan fa'ilnya! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "الطَّبِيبُ يَفْحَصُ نَبْضَ الْقَلْبِ بِالسَّمَّاعَةِ الطِّبِّيَّةِ"
      },
      {
        "key": "B",
        "text": "الْمُمَرِّضَتَانِ تَعْتَنِيَانِ بِالْمَرْضَى فِي الْجَنَاحِ"
      },
      {
        "key": "C",
        "text": "الطُّلَّابُ تَشْرَبُونَ الْمَاءَ النَّظِيفَ بَعْدَ الرِّيَاضَةِ"
      },
      {
        "key": "D",
        "text": "أَنَا نَتَنَاوَلُ الْفُطُورَ الصِّحِّيَّ قَبْلَ الذَّهَابِ إِلَى الْمَدْرَسَةِ"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "Kalimat A benar: 'الطَّبِيبُ' (هُوَ) + 'يَفْحَصُ'. Kalimat B benar: 'الْمُمَرِّضَتَانِ' (هُمَا mu'annats) + 'تَعْتَنِيَانِ'. Kalimat C salah (seharusnya يَشْرَبُونَ), dan D salah (seharusnya أَتَنَاوَلُ)."
  },
  {
    "id": 32,
    "category": "السياحة (الفعل الماضي)",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan dua fi'il madhi yang sesuai fa'ilnya.",
    "stimulus": "Analisis empat kalimat bertema wisata (السِّيَاحَة) berikut ini:",
    "question": "Pilihlah DUA kalimat yang menggunakan tashrif Fi'il Madhi yang BENAR sesuai fa'ilnya! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "السَّائِحُونَ زَارُوا حَدِيقَةَ الْحَيَوَانَاتِ وَالْمَتْحَفَ"
      },
      {
        "key": "B",
        "text": "فَاطِمَةُ رَكِبَتِ الطَّائِرَةَ إِلَى مَكَّةَ الْمُكَرَّمَةِ"
      },
      {
        "key": "C",
        "text": "الْمُسَافِرَانِ وَصَلَا إِلَى الْمَطَارِ مُتَأَخِّرَيْنِ"
      },
      {
        "key": "D",
        "text": "نَحْنُ سَافَرْتُ إِلَى الشَّاطِئِ فِي الأُسْبُوعِ الْمَاضِي"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pilihan A ('السَّائِحُونَ زَارُوا'), B ('فَاطِمَةُ رَكِبَتْ'), dan C ('الْمُسَافِرَانِ وَصَلَا') semuanya sesuai kaidah tashrif Fi'il Madhi. Pilihan D salah karena نَحْنُ seharusnya سَافَرْنَا."
  },
  {
    "id": 33,
    "category": "الصحة (الفعل المضارع)",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan dua fi'il mudhari' yang sesuai fa'ilnya.",
    "stimulus": "Cermati kesesuaian dhamir dan fi'il mudhari' pada kalimat-kalimat seputar olahraga dan kebugaran berikut:",
    "question": "Pilihlah DUA kalimat berstruktur Fi'il Mudhari' yang TEPAT sesuai fa'ilnya! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "نَحْنُ نُمَارِسُ الرِّيَاضَةَ الْبَدَنِيَّةَ كُلَّ صَبَاحٍ"
      },
      {
        "key": "B",
        "text": "الطَّالِبَاتُ يَحْفَظْنَ نَظَافَةَ الْفَصْلِ وَالْمَدْرَسَةِ"
      },
      {
        "key": "C",
        "text": "أَنْتِ يَغْسِلُ يَدَيْكِ بِالصَّابُونِ قَبْلَ الأَكْلِ"
      },
      {
        "key": "D",
        "text": "هُمْ تَذْهَبُ إِلَى الْمُسْتَشْفَى لِعِيَادَةِ الْمَرِيضِ"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "Kalimat A benar: 'نَحْنُ' + 'نُمَارِسُ'. Kalimat B benar: 'الطَّالِبَاتُ' (هُنَّ) + 'يَحْفَظْنَ'. Kalimat C salah (أَنْتِ seharusnya تَغْسِلِينَ), dan D salah (هُمْ seharusnya يَذْهَبُونَ)."
  },
  {
    "id": 34,
    "category": "السياحة (الفعل الماضي)",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan dua fi'il madhi yang sesuai fa'ilnya.",
    "stimulus": "Perhatikan empat kalimat bertema kegiatan wisata berikut ini:",
    "question": "Pilihlah DUA kalimat yang Fi'il Madhi-nya sesuai dengan fa'ilnya! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "أَنْتُمَا شَاهَدْتُمَا شَلَّالَ الْمِيَاهِ فِي الْغَابَةِ"
      },
      {
        "key": "B",
        "text": "الطَّالِبَتَانِ تَجَوَّلَتَا فِي سُوقِ الْهَدَايَا التَّذْكَارِيَّةِ"
      },
      {
        "key": "C",
        "text": "أَحْمَدُ وَعَلِيٌّ نَزَلُوا فِي فُنْدُقٍ كَبِيرٍ"
      },
      {
        "key": "D",
        "text": "أَنْتِ قَضَيْتَ الْعُطْلَةَ فِي الْقَرْيَةِ"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "Kalimat A benar ('أَنْتُمَا شَاهَدْتُمَا') dan Kalimat B benar ('الطَّالِبَتَانِ تَجَوَّلَتَا'). Kalimat C salah karena subjek berdua (أَحْمَدُ وَعَلِيٌّ) seharusnya memakai نَزَلَا (mutsanna), sedangkan D salah karena أَنْتِ seharusnya قَضَيْتِ."
  },
  {
    "id": 35,
    "category": "الصحة (الفعل المضارع)",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan dua fi'il mudhari' yang sesuai fa'ilnya.",
    "stimulus": "Evaluasi struktur Fi'il Mudhari' pada kalimat-kalimat berikut:",
    "question": "Pilihlah DUA kalimat dengan tashrif Fi'il Mudhari' yang BENAR! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "أَنْتُمْ تَتَنَاوَلُونَ الأَطْعِمَةَ الْمُغَذِّيَةَ وَالْمُفِيدَةَ"
      },
      {
        "key": "B",
        "text": "الأُمُّ تَنْصَحُ أَبْنَاءَهَا بِتَرْكِ السَّهَرِ الطَّوِيلِ"
      },
      {
        "key": "C",
        "text": "الْمَرِيضَانِ يَشْرَبُونَ الدَّوَاءَ بَعْدَ الطَّعَامِ"
      },
      {
        "key": "D",
        "text": "أَنْتُنَّ تَفْحَصُونَ الصِّحَّةَ فِي الْمُسْتَوْصَفِ"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "Kalimat A ('أَنْتُمْ تَتَنَاوَلُونَ') dan Kalimat B ('الأُمُّ تَنْصَحُ') tepat secara gramatikal. Kalimat C salah karena subjek berdua (الْمَرِيضَانِ) seharusnya يَشْرَبَانِ, dan D salah karena أَنْتُنَّ seharusnya تَفْحَصْنَ."
  },
  {
    "id": 36,
    "category": "السياحة (الفعل الماضي)",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan dua fi'il madhi yang sesuai fa'ilnya.",
    "stimulus": "Perhatikan kalimat-kalimat bertema pariwisata di bawah ini:",
    "question": "Pilihlah DUA kalimat yang Fi'il Madhi-nya tepat sesuai dhamir/fa'ilnya! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "أَنْتُنَّ اسْتَمْتَعْتُنَّ بِالْهَوَاءِ النَّقِيِّ فِي الْجَبَلِ"
      },
      {
        "key": "B",
        "text": "الزَّائِرُ اشْتَرَى الْهَدَايَا التَّذْكَارِيَّةَ لِأُسْرَتِهِ"
      },
      {
        "key": "C",
        "text": "السَّائِحَاتُ رَجَعُوا إِلَى بِلَادِهِمْ مَسْرُورِينَ"
      },
      {
        "key": "D",
        "text": "هُمَا زُرْتَا الْمَدِينَةَ السِّيَاحِيَّةَ أَمْسِ"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "Kalimat A ('أَنْتُنَّ اسْتَمْتَعْتُنَّ') dan Kalimat B ('الزَّائِرُ اشْتَرَى') benar. Kalimat C salah (السَّائِحَاتُ jamak mu'annats seharusnya رَجَعْنَ), dan D salah (هُمَا seharusnya زَارَتَا)."
  },
  {
    "id": 37,
    "category": "الصحة (الفعل المضارع)",
    "type": "PGK",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan dua fi'il mudhari' yang tidak sesuai fa'ilnya.",
    "stimulus": "Perhatikan dengan teliti! Pada soal evaluasi ini, carilah kalimat yang SALAH / TIDAK SESUAI antara Fi'il Mudhari' dan Fa'ilnya:",
    "question": "Pilihlah DUA kalimat yang struktur Fi'il Mudhari'-nya TIDAK SESUAI dengan fa'ilnya! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "الطَّبِيبَاتُ يَفْحَصُونَ الْمَرْضَى فِي الْعِيَادَةِ"
      },
      {
        "key": "B",
        "text": "أَنْتِ تَمَارِسُ الرِّيَاضَةَ الصَّبَاحِيَّةَ بِانْتِظَامٍ"
      },
      {
        "key": "C",
        "text": "الْمَرِيضُ يَتَنَاوَلُ الدَّوَاءَ فِي وَقْتِهِ الْمُحَدَّدِ"
      },
      {
        "key": "D",
        "text": "نَحْنُ نَشْرَبُ الْمَاءَ الْكَثِيرَ لِصِحَّةِ الْكِلَى"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "Kalimat A TIDAK SESUAI karena 'الطَّبِيبَاتُ' (jamak mu'annats / هُنَّ) dipasangkan dengan 'يَفْحَصُونَ' (seharusnya يَفْحَصْنَ). Kalimat B TIDAK SESUAI karena 'أَنْتِ' dipasangkan dengan 'تَمَارِسُ' (seharusnya تُمَارِسِينَ). Kalimat C dan D sudah benar."
  },
  {
    "id": 38,
    "category": "السياحة (الفعل الماضي)",
    "type": "PGK",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan dua fi'il madhi yang tidak sesuai fa'ilnya.",
    "stimulus": "Evaluasi kesalahan gramatikal pada kalimat-kalimat bertema pariwisata berikut:",
    "question": "Pilihlah DUA kalimat yang Fi'il Madhi-nya TIDAK SESUAI dengan fa'ilnya! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "الطَّالِبَانِ سَافَرُوا إِلَى جَزِيرَةِ لُومْبُوك"
      },
      {
        "key": "B",
        "text": "مَرْيَمُ زَارَ شَاطِئَ الْبَحْرِ مَعَ صَدِيقَاتِهَا"
      },
      {
        "key": "C",
        "text": "السُّيَّاحُ شَاهَدُوا الآثَارَ التَّارِيخِيَّةَ الْقَدِيمَةَ"
      },
      {
        "key": "D",
        "text": "أَنَا رَكِبْتُ الْحَافِلَةَ السِّيَاحِيَّةَ صَبَاحًا"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "Kalimat A TIDAK SESUAI karena 'الطَّالِبَانِ' (dua orang / mutsanna) memakai 'سَافَرُوا' (jamak; seharusnya سَافَرَا). Kalimat B TIDAK SESUAI karena 'مَرْيَمُ' (mu'annats) memakai 'زَارَ' (mudzakkar; seharusnya زَارَتْ). Kalimat C dan D sudah benar."
  },
  {
    "id": 39,
    "category": "الصحة (الفعل المضارع)",
    "type": "PGK",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema kesehatan, Murid menentukan dua fi'il mudhari' yang tidak sesuai fa'ilnya.",
    "stimulus": "Temukan ketidaksesuaian tashrif dhamir dan Fi'il Mudhari' pada pilihan kalimat berikut:",
    "question": "Pilihlah DUA kalimat yang Fi'il Mudhari'-nya TIDAK SESUAI dengan fa'ilnya! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "أَنْتُمَا تَذْهَبُونَ إِلَى الْمُسْتَشْفَى لِزِيَارَةِ الصَّدِيقِ"
      },
      {
        "key": "B",
        "text": "الْمُمَرِّضَةُ يَعْتَنِي بِالْمَرْضَى لَيْلًا وَنَهَارًا"
      },
      {
        "key": "C",
        "text": "الطُّلَّابُ يُحَافِظُونَ عَلَى نَظَافَةِ الْبِيئَةِ"
      },
      {
        "key": "D",
        "text": "أَنْتَ تَغْسِلُ يَدَيْكَ قَبْلَ تَنَاوُلِ الطَّعَامِ"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "Kalimat A TIDAK SESUAI karena 'أَنْتُمَا' (kalian berdua) memakai 'تَذْهَبُونَ' (jamak; seharusnya تَذْهَبَانِ). Kalimat B TIDAK SESUAI karena 'الْمُمَرِّضَةُ' (mu'annats) memakai 'يَعْتَنِي' (mudzakkar; seharusnya تَعْتَنِي). Kalimat C dan D sudah benar."
  },
  {
    "id": 40,
    "category": "السياحة (الفعل الماضي)",
    "type": "PGK",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan beberapa pilihan kalimat bertema pariwisata, Murid menentukan dua fi'il madhi yang tidak sesuai fa'ilnya.",
    "stimulus": "Evaluasi struktur kalimat lampau (Fi'il Madhi) bertema wisata berikut ini:",
    "question": "Pilihlah DUA kalimat yang struktur Fi'il Madhi-nya TIDAK SESUAI dengan fa'ilnya! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "الطَّالِبَتَانِ وَصَلَا إِلَى الْمَدِينَةِ السِّيَاحِيَّةِ ظُهْرًا"
      },
      {
        "key": "B",
        "text": "أَنْتُمْ قَضَيْنَا الْعُطْلَةَ فِي الْجَبَلِ الْأَخْضَرِ"
      },
      {
        "key": "C",
        "text": "الزَّائِرَاتُ التَقَطْنَ الصُّوَرَ أَمَامَ الْقَصْرِ"
      },
      {
        "key": "D",
        "text": "هُوَ سَافَرَ إِلَى بِلَادٍ بَعِيدَةٍ لِلسِّيَاحَةِ"
      }
    ],
    "answer": [
      "A",
      "B"
    ],
    "explanation": "Kalimat A TIDAK SESUAI karena 'الطَّالِبَتَانِ' (mutsanna mu'annats) memakai 'وَصَلَا' (mutsanna mudzakkar; seharusnya وَصَلَتَا). Kalimat B TIDAK SESUAI karena 'أَنْتُمْ' memakai 'قَضَيْنَا' (dhamir نَحْنُ; seharusnya قَضَيْتُمْ). Kalimat C dan D sudah benar."
  }
];

// DATA KISI-KISI & SOAL SEJARAH KELAS XI (PAS GANJIL)
const SEJARAH_SUMMARY = {
  "title": "Ringkasan Kilat Sejarah Kelas XI (Kisi-Kisi PAS Ganjil)",
  "sections": [
    {
      "category": "1. Kolonialisme, Imperialisme, & Kedatangan Bangsa Eropa",
      "points": [
        "**Latar Belakang Kedatangan Bangsa Eropa**: Jatuhnya Konstantinopel ke tangan Turki Usmani (1453) yang memutus jalur perdagangan rempah Asia–Eropa, semangat **3G** (*Gold* = mencari kekayaan/logam mulia, *Glory* = kejayaan/wilayah jajahan, *Gospel* = menyebarkan agama Nasrani), serta kemajuan teknologi pelayaran (kompas, kapal karavel) dan teori heliosentris Copernicus.",
        "**Kolonialisme vs Imperialisme**:",
        "  • **Kolonialisme**: Penguasaan wilayah oleh suatu negara untuk menguras sumber daya alam dan menjadikannya daerah permukiman/eksploitasi.",
        "  • **Imperialisme**: Sistem politik menanamkan pengaruh dan kekuasaan atas bangsa lain (Imperialisme Kuno oleh Portugis/Spanyol berorientasi 3G; Imperialisme Modern pasca Revolusi Industri berorientasi bahan baku industri & pasar).",
        "**Jalur Pelayaran Eropa**: Portugis (Bartholomeus Diaz, Vasco da Gama, Alfonso de Albuquerque menaklukkan Malaka 1511), Spanyol (Magelhaens & Sebastian del Cano tiba di Maluku 1521, diselesaikan via Perjanjian Saragosa 1529), Belanda (Cornelis de Houtman tiba di Banten 1596)."
      ]
    },
    {
      "category": "2. Monopoli VOC & Kebijakan Pemerintah Hindia Belanda",
      "points": [
        "**Monopoli Perdagangan VOC (1602–1799)**: Dibentuk atas prakarsa Johan van Oldenbarnevelt dengan **Hak Oktroi** (hak istimewa mencetak uang, memiliki tentara, membuat perjanjian, monopoli dagang). Praktik monopoli: **Ekstirpasi** (menebang kelebihan pohon rempah agar harga stabil), **Pelayaran Hongi** (patroli perahu kora-kora mengawasi penyelundupan rempah di Maluku), **Verplichte Leverantie** (penyerahan wajib hasil bumi), dan **Contingenten** (pajak hasil bumi). VOC bangkrut akibat korupsi pejabat, biaya perang besar, dan persaingan dagang.",
        "**Kebijakan Gubernur Jenderal Hindia Belanda**:",
        "  • **Herman Willem Daendels (1808–1811)**: Membangun **Jalan Raya Pos (*De Grote Postweg*)** Anyer–Panarukan dengan kerja rodi untuk pertahanan melawan Inggris, mendirikan pabrik senjata di Gresik/Semarang.",
        "  • **Thomas Stamford Raffles (1811–1816, masa Inggris)**: Menerapkan sistem **Sewa Tanah (*Landrente*)**, menghapus kerja rodi dan perbudakan, membagi Pulau Jawa menjadi 16 karesidenan, serta menulis buku *History of Java*.",
        "  • **Johannes van den Bosch (1830)**: Menerapkan **Sistem Tanam Paksa (*Cultuurstelsel*)** untuk menutup kas Belanda yang kosong akibat Perang Diponegoro dan Perang Kemerdekaan Belgia. Mewajibkan 1/5 tanah ditanami tanaman ekspor (kopi, tebu, nila), namun praktiknya menyimpang (tanah subur diambil hampir seluruhnya, gagal panen ditanggung petani, kerja melebihi 66 hari).",
        "**Politik Etis (1901) & Dampak Penjajahan**:",
        "  • Dipelopori **Conrad Theodor van Deventer** melalui tulisan *Een Eereschuld* (Utang Kehormatan) dengan **Trias Van Deventer**: **Irigasi** (pengairan), **Edukasi** (pendidikan), dan **Emigrasi** (transmigrasi).",
        "  • **Dampak Penjajahan**: Politik (hilangnya kedaulatan raja lokal & sistem *indirect rule*), Ekonomi (monopoli, kemiskinan rakyat akibat tanam paksa & UU Agraria 1870), Sosial (stratifikasi rasial: Eropa, Timur Asing, Pribumi), Budaya (westernisasi, gaya hidup & arsitektur)."
      ]
    },
    {
      "category": "3. Perlawanan Daerah Melawan Penjajahan",
      "points": [
        "**Perang Makassar (1666–1669)**: Dipimpin **Sultan Hasanuddin** (*Ayam Jantan dari Timur*) melawan monopoli VOC (Cornelis Speelman yang bersekutu dengan Aru Palakka dari Bone). Diakhiri **Perjanjian Bongaya (1667)**.",
        "**Perang Banten (1680-an)**: Dipimpin **Sultan Ageng Tirtayasa** menolak monopoli VOC; dilemahkan oleh politik adu domba (*devide et impera*) VOC melalui putranya sendiri, **Sultan Haji**.",
        "**Perang Maluku / Pattimura (1817)**: Dipimpin **Thomas Matulessy (Kapitan Pattimura)** dan **Christina Martha Tiahahu** di Saparua karena kembalinya Belanda menghidupkan monopoli rempah dan kerja rodi.",
        "**Perang Padri (1821–1837)**: Bermula dari konflik internal kaum Padri (**Tuanku Imam Bonjol**) melawan kaum Adat di Minangkabau, kemudian bersatu melawan Belanda setelah kaum Adat sadar akan kelicikan Belanda. Belanda menerapkan taktik **Benteng Stelsel**.",
        "**Perang Diponegoro / Perang Jawa (1825–1830)**: Dipimpin **Pangeran Diponegoro** akibat campur tangan Belanda di Keraton Yogyakarta, pajak mencekik, dan pemasangan patok jalan melintasi makam leluhur di Tegalrejo. Dipatahkan dengan taktik **Benteng Stelsel** Jenderal De Kock.",
        "**Perang Banjar (1859–1905)**: Dipimpin **Pangeran Antasari** melawan intervensi Belanda dalam suksesi Kesultanan Banjar (pengangkatan Tamjidillah) dan monopoli tambang batu bara.",
        "**Perang Aceh (1873–1904)**: Dipimpin **Teuku Umar, Cut Nyak Dien, Panglima Polim, Teungku Chik di Tiro**. Belanda mengirim **Dr. Snouck Hurgronje** meneliti sosial-budaya Aceh (buku *De Atjehers*) dengan strategi mengadu domba kaum Uleebalang (bangsawan) dan kaum Ulama."
      ]
    },
    {
      "category": "4. Kebangkitan Nasional, Nasionalisme Asia, & Pergerakan Nasional",
      "points": [
        "**Nasionalisme di Asia**: Menginspirasi kebangkitan bangsa Indonesia: **India** (Mahatma Gandhi dengan ajaran *Ahimsa, Hartal, Satyagraha, Swadesi*), **Tiongkok** (Dr. Sun Yat Sen dengan ajaran *San Min Chu I*: Nasionalisme, Demokrasi, Sosialisme), **Filipina** (Jose Rizal dengan gerakan *Liga Filipina* dan novel *Noli Me Tangere*), serta kemenangan Jepang atas Rusia (1905).",
        "**Kebangkitan Nasional & Pendidikan Pergerakan**: Lahirnya golongan terpelajar akibat Politik Etis melahirkan organisasi modern. Pendidikan nasional dipelopori **Ki Hajar Dewantara** mendirikan **Taman Siswa (1922)** dengan semboyan *Ing Ngarso Sung Tulodo, Ing Madyo Mangun Karso, Tut Wuri Handayani* (menentang *Ordonansi Sekolah Liar*), serta **Mohammad Syafei** mendirikan **INS Kayutanam**.",
        "**Organisasi Pergerakan Nasional & Tokohnya**:",
        "  • **Budi Utomo (20 Mei 1908)**: Digagas dr. Wahidin Sudirohusodo, didirikan **dr. Sutomo** & mahasiswa STOVIA (awal mula Kebangkitan Nasional).",
        "  • **Sarekat Islam (1911/1912)**: Berawal dari Sarekat Dagang Islam (H. Samanhudi) untuk melindungi pedagang pribumi, berkembang pesat menjadi gerakan massa nasional di bawah **H.O.S. Tjokroaminoto**.",
        "  • **Indische Partij (1912)**: Didirikan **Tiga Serangkai** (Douwes Dekker, Tjipto Mangunkusumo, Suwardi Suryaningrat) sebagai partai politik pertama yang tegas menuntut kemerdekaan Hindia (*Indie los van Holland*).",
        "  • **Muhammadiyah (1912)**: Didirikan **K.H. Ahmad Dahlan** di Yogyakarta bergerak di bidang pembaruan pendidikan, sosial, dan kesehatan modern.",
        "  • **PNI (Partai Nasional Indonesia, 1927)**: Didirikan **Ir. Soekarno** berhaluan nasionalisme sekuler non-kooperatif dengan asas *Marhaenisme* dan *Self-help*.",
        "**Strategi Pergerakan, Pers, Kongres Pemuda, & Kongres Perempuan**:",
        "  • **Strategi Pergerakan**: **Kooperatif** (bersedia duduk di dewan rakyat/Volksraad, misal Parindra, Gapi) vs **Non-Kooperatif** (menolak kerja sama dengan penjajah, misal PNI, PI, PKI).",
        "  • **Peran Pers**: Media penyebar kesadaran nasional & kritik kolonial, seperti *Medan Prijaji* (**Tirto Adhi Soerjo** — Bapak Pers Nasional), *Oetoesan Hindia*, *De Expres*, *Indonesia Merdeka*.",
        "  • **Kongres Pemuda I (1926)** dipimpin M. Tabrani; **Kongres Pemuda II (27–28 Oktober 1928)** dipimpin **Soegondo Djojopoespito** menghasilkan **Sumpah Pemuda** (Satu Nusa, Satu Bangsa, Satu Bahasa) dan dikumandangkannya lagu *Indonesia Raya* karya **W.R. Supratman**.",
        "  • **Kongres Perempuan Indonesia I (22 Desember 1928)** di Yogyakarta menyatukan organisasi perempuan (Poetri Mardika, Aisyiyah, Wanita Taman Siswa) memperjuangkan hak pendidikan perempuan, perbaikan undang-undang perkawinan, dan cikal bakal **Hari Ibu**.",
        "  • **Nilai Perjuangan Tokoh Nasional**: Cinta tanah air, persatuan melampaui sekat suku/agama, pantang menyerah, rela berkorban, dan mendahulukan kepentingan bangsa."
      ]
    }
  ]
};

const SEJARAH_QUESTIONS = [
  {
    "id": 1,
    "category": "Kolonialisme & Bangsa Eropa",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Mengidentifikasi faktor pendorong kedatangan bangsa Eropa ke Nusantara",
    "stimulus": "Pada tahun 1453, Kota Konstantinopel jatuh ke tangan Kesultanan Turki Usmani di bawah pimpinan Sultan Mehmed II. Peristiwa tersebut menutup akses jalur perdagangan darat rempah-rempah dari Asia menuju Laut Tengah bagi para pedagang Eropa.",
    "question": "Dampak langsung peristiwa jatuhnya Konstantinopel tersebut terhadap sejarah pelayaran bangsa Eropa adalah...",
    "options": [
      {
        "key": "A",
        "text": "Bangsa Eropa menghentikan seluruh kegiatan perdagangan rempah-rempah dari Asia"
      },
      {
        "key": "B",
        "text": "Mendorong bangsa-bangsa Eropa melakukan penjelajahan samudra untuk menemukan jalur laut langsung menuju daerah penghasil rempah-rempah di Timur"
      },
      {
        "key": "C",
        "text": "Terjadinya kerja sama militer antara Portugis dan Turki Usmani untuk menguasai Malaka"
      },
      {
        "key": "D",
        "text": "Bangsa Eropa mengalihkan seluruh perekonomiannya dari perdagangan ke sektor pertanian lokal"
      }
    ],
    "answer": "B",
    "explanation": "Ditutupnya akses Konstantinopel menyebabkan harga rempah-rempah di Eropa melambung tinggi, sehingga memicu penjelajahan samudra oleh Portugis, Spanyol, Inggris, dan Belanda dengan semangat 3G (Gold, Glory, Gospel)."
  },
  {
    "id": 2,
    "category": "Kolonialisme & Bangsa Eropa",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Membedakan konsep kolonialisme dan imperialisme kuno dengan imperialisme modern",
    "stimulus": "Sejarah mencatat perbedaan orientasi penguasaan wilayah oleh bangsa Barat sebelum dan sesudah terjadinya Revolusi Industri di Inggris pada abad ke-18.",
    "question": "Perbedaan mendasar antara imperialisme kuno (Portugis & Spanyol) dan imperialisme modern (Inggris & Belanda abad ke-19) terletak pada tujuannya, yaitu...",
    "options": [
      {
        "key": "A",
        "text": "Imperialisme kuno berorientasi pada pencarian bahan baku industri dan pasar, sedangkan imperialisme modern berorientasi pada semboyan 3G"
      },
      {
        "key": "B",
        "text": "Imperialisme kuno dilandasi semangat Gold, Glory, dan Gospel (3G), sedangkan imperialisme modern berfokus pada penguasaan sumber bahan mentah, pasar hasil industri, dan penanaman modal"
      },
      {
        "key": "C",
        "text": "Imperialisme kuno tidak pernah mendirikan benteng pertahanan di wilayah jajahan"
      },
      {
        "key": "D",
        "text": "Imperialisme modern dilakukan semata-mata untuk menyebarkan misi keagamaan"
      }
    ],
    "answer": "B",
    "explanation": "Imperialisme kuno berlangsung sebelum Revolusi Industri dengan semboyan 3G (kekayaan, kejayaan, penyebaran agama). Imperialisme modern lahir setelah Revolusi Industri untuk mencari bahan baku pabrik, daerah pemasaran produk, dan investasi modal."
  },
  {
    "id": 3,
    "category": "Monopoli VOC",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Mudah",
    "indikator": "Mengidentifikasi bentuk praktik monopoli perdagangan VOC di Maluku",
    "stimulus": "Untuk mempertahankan harga jual cengkih dan pala tetap tinggi di pasar Eropa, VOC sering menghadapi masalah kelebihan produksi rempah-rempah di Kepulauan Maluku.",
    "question": "Kebijakan VOC berupa penebangan dan pemusnahan tanaman rempah-rempah milik rakyat Maluku apabila jumlahnya dinilai melebihi kebutuhan pasar disebut...",
    "options": [
      {
        "key": "A",
        "text": "Verplichte Leverantie"
      },
      {
        "key": "B",
        "text": "Contingenten"
      },
      {
        "key": "C",
        "text": "Hak Ekstirpasi"
      },
      {
        "key": "D",
        "text": "Preanger Stelsel"
      }
    ],
    "answer": "C",
    "explanation": "Hak Ekstirpasi adalah hak VOC untuk memusnahkan/menebang kelebihan pohon rempah-rempah agar produksi tidak melimpah dan harga di pasaran Eropa tetap tinggi. Pelayaran Hongi adalah patroli laut yang mengawasi pelaksanaan monopoli tersebut."
  },
  {
    "id": 4,
    "category": "Monopoli VOC",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis faktor internal dan eksternal penyebab kebangkrutan VOC",
    "stimulus": "Pada tanggal 31 Desember 1799, kongsi dagang raksasa Belanda (VOC) resmi dibubarkan oleh pemerintah Republik Bataaf setelah berkuasa hampir dua abad di Nusantara.",
    "question": "Faktor internal utama yang menyebabkan VOC mengalami kebangkrutan finansial yang parah pada akhir abad ke-18 adalah...",
    "options": [
      {
        "key": "A",
        "text": "Persaingan dagang dengan kongsi dagang Inggris (EIC) dan Perancis"
      },
      {
        "key": "B",
        "text": "Maraknya praktik korupsi di kalangan pejabat VOC, pembukuan yang curang, serta tingginya beban biaya perang memadamkan perlawanan rakyat"
      },
      {
        "key": "C",
        "text": "Berubahnya selera konsumen Eropa yang tidak lagi menyukai rempah-rempah"
      },
      {
        "key": "D",
        "text": "Seluruh armada kapal dagang VOC tenggelam akibat badai di Samudra Hindia"
      }
    ],
    "answer": "B",
    "explanation": "Secara internal, VOC bangkrut akibat korupsi sistemik oleh pegawainya (hingga diplesetkan menjadi Vergaan Onder Corruptie), tingginya biaya operasional dan militer untuk menghadapi berbagai perlawanan kerajaan lokal, serta beban pembagian dividen."
  },
  {
    "id": 5,
    "category": "Kebijakan Gubernur Jenderal",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Mudah",
    "indikator": "Mengidentifikasi kebijakan Gubernur Jenderal Herman Willem Daendels",
    "stimulus": "Herman Willem Daendels diangkat menjadi Gubernur Jenderal Hindia Belanda (1808–1811) oleh Raja Louis Napoleon dengan tugas utama mempertahankan Pulau Jawa dari ancaman serangan Inggris.",
    "question": "Salah satu kebijakan monumental Daendels di bidang pertahanan dan infrastruktur yang dikerjakan dengan sistem kerja rodi sehingga menelan ribuan korban jiwa rakyat pribumi adalah...",
    "options": [
      {
        "key": "A",
        "text": "Menerapkan sistem sewa tanah (landrente) di seluruh Pulau Jawa"
      },
      {
        "key": "B",
        "text": "Membangun Jalan Raya Pos (De Grote Postweg) sepanjang ±1.000 km dari Anyer hingga Panarukan"
      },
      {
        "key": "C",
        "text": "Membuka kebun raya penelitian botani di Bogor"
      },
      {
        "key": "D",
        "text": "Menghapuskan seluruh bentuk pajak hasil bumi di wilayah pedesaan"
      }
    ],
    "answer": "B",
    "explanation": "Daendels memerintahkan pembangunan Jalan Raya Pos dari Anyer (Banten) hingga Panarukan (Jawa Timur) guna mempercepat mobilisasi pasukan dan logistik perang menghadapi invasi Inggris."
  },
  {
    "id": 6,
    "category": "Kebijakan Gubernur Jenderal",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis kebijakan sistem sewa tanah (Landrente) masa Thomas Stamford Raffles",
    "stimulus": "Selama masa pemerintahan Inggris di Hindia (1811–1816), Letnan Gubernur Thomas Stamford Raffles berupaya mengganti sistem feodal Belanda dengan sistem ekonomi liberal yang terinspirasi dari Inggris di India.",
    "question": "Prinsip utama kebijakan Sistem Sewa Tanah (Landrente) yang diterapkan oleh Thomas Stamford Raffles adalah...",
    "options": [
      {
        "key": "A",
        "text": "Petani wajib menyerahkan seperlima tanahnya untuk ditanami komoditas ekspor milik pemerintah"
      },
      {
        "key": "B",
        "text": "Seluruh tanah merupakan milik pemerintah kolonial, sehingga petani dianggap sebagai penyewa yang wajib membayar pajak sewa tanah secara tunai sesuai tingkat kesuburan tanah"
      },
      {
        "key": "C",
        "text": "Bupati diberi hak penuh untuk memungut pajak secara sewenang-wenang dari petani"
      },
      {
        "key": "D",
        "text": "Perdagangan rempah-rempah dimonopoli sepenuhnya oleh perusahaan swasta Inggris"
      }
    ],
    "answer": "B",
    "explanation": "Dalam sistem Landrente Raffles, pemerintah dianggap pemilik seluruh tanah, sehingga rakyat yang menggarap wajib membayar sewa tanah dalam bentuk uang tunai. Namun sistem ini gagal karena masyarakat Jawa belum terbiasa dengan ekonomi uang dan keterbatasan aparat pengukur tanah."
  },
  {
    "id": 7,
    "category": "Sistem Tanam Paksa",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis latar belakang dan penyimpangan pelaksanaan Sistem Tanam Paksa (Cultuurstelsel)",
    "stimulus": "Pada tahun 1830, Gubernur Jenderal Johannes van den Bosch memperkenalkan Cultuurstelsel (Sistem Tanam Paksa) yang secara teoretis menetapkan petani menyerahkan 1/5 (20%) tanahnya untuk ditanami tanaman ekspor dan dibebaskan dari pajak tanah.",
    "question": "Penyimpangan nyata yang terjadi di lapangan sehingga membuat rakyat pribumi mengalami kelaparan hebat (seperti di Demak dan Grobogan) akibat Cultuurstelsel adalah...",
    "options": [
      {
        "key": "A",
        "text": "Tanah yang digunakan untuk tanaman ekspor mencapai hampir 1/2 hingga seluruh tanah subur petani, serta petani tetap dikenai pajak tanah"
      },
      {
        "key": "B",
        "text": "Pemerintah Belanda menanggung seluruh kerugian finansial apabila terjadi gagal panen akibat hama atau bencana"
      },
      {
        "key": "C",
        "text": "Petani dibebaskan memilih jenis tanaman pangan lokal sesuai kebutuhan keluarga"
      },
      {
        "key": "D",
        "text": "Waktu kerja di perkebunan pemerintah dibatasi maksimal 30 hari dalam satu tahun"
      }
    ],
    "answer": "A",
    "explanation": "Penyimpangan Cultuurstelsel meliputi pengambilan lahan subur hingga lebih dari setengah luas lahan petani, petani tetap dibebani pajak tanah, kerugian gagal panen ditanggung petani, serta adanya sistem Cultuurprocenten (bonus bagi pejabat/bupati yang menyetorkan hasil melebihi target)."
  },
  {
    "id": 8,
    "category": "Politik Etis",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis dampak edukasi dalam Trias Van Deventer terhadap lahirnya kesadaran nasional",
    "stimulus": "Kritik tajam dari kaum humanis Belanda seperti Conrad Theodor van Deventer (melalui artikel 'Een Eereschuld') mendorong Ratu Wilhelmina mencanangkan Politik Etis pada tahun 1901 dengan program Irigasi, Emigrasi, dan Edukasi.",
    "question": "Dampak terpenting bagi bangsa Indonesia dari pelaksanaan program Edukasi dalam Politik Etis meskipun awalnya bertujuan mencetak pegawai administrasi kolonial bergaji murah adalah...",
    "options": [
      {
        "key": "A",
        "text": "Seluruh rakyat pribumi di pelosok desa langsung bebas dari buta huruf"
      },
      {
        "key": "B",
        "text": "Lahirnya golongan terpelajar (elite intelektual baru) yang kelak menjadi pelopor dan penggerak organisasi pergerakan nasional modern"
      },
      {
        "key": "C",
        "text": "Terhapusnya diskriminasi rasial antara anak-anak Eropa dan pribumi di sekolah Belanda"
      },
      {
        "key": "D",
        "text": "Para lulusan sekolah Belanda bersedia mempertahankan kekuasaan kolonial selamanya"
      }
    ],
    "answer": "B",
    "explanation": "Program Edukasi menjadi 'senjata makan tuan' bagi Belanda karena melahirkan kaum terpelajar seperti dr. Sutomo, Tjipto Mangunkusumo, Suwardi Suryaningrat, dan Soekarno yang memimpin pergerakan nasional melawan penjajahan."
  },
  {
    "id": 9,
    "category": "Dampak Penjajahan Belanda",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Mengidentifikasi dampak penjajahan Belanda di bidang sosial dan politik",
    "stimulus": "Pemerintah kolonial Hindia Belanda menerapkan aturan hukum dan struktur sosial yang membagi penduduk menjadi tiga golongan status hukum yang berbeda.",
    "question": "Urutan stratifikasi sosial masyarakat pada masa penjajahan Belanda dari lapisan tertinggi hingga terendah yang berdampak pada diskriminasi hak hukum dan pendidikan adalah...",
    "options": [
      {
        "key": "A",
        "text": "Golongan Pribumi – Golongan Timur Asing – Golongan Eropa"
      },
      {
        "key": "B",
        "text": "Golongan Eropa – Golongan Timur Asing (Tionghoa, Arab, India) – Golongan Pribumi (Inlander)"
      },
      {
        "key": "C",
        "text": "Golongan Bangsawan – Golongan Pedagang – Golongan Eropa"
      },
      {
        "key": "D",
        "text": "Golongan Timur Asing – Golongan Eropa – Golongan Pribumi"
      }
    ],
    "answer": "B",
    "explanation": "Berdasarkan Indische Staatsregeling, strata tertinggi adalah Golongan Eropa, disusul Golongan Timur Asing, dan lapisan terbawah adalah Golongan Pribumi (Inlander) yang mengalami diskriminasi hukum, pajak, dan akses pendidikan."
  },
  {
    "id": 10,
    "category": "Perlawanan Daerah",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Mudah",
    "indikator": "Mengidentifikasi perlawanan Sultan Hasanuddin di Makassar dan Perjanjian Bongaya",
    "stimulus": "Kesultanan Gowa-Tallo di Sulawesi Selatan memiliki pelabuhan Somba Opu yang ramai dan menerapkan prinsip perdagangan bebas ('Mare Liberum'), sehingga menentang keras monopoli VOC.",
    "question": "Perjanjian yang terpaksa ditandatangani oleh Sultan Hasanuddin pada tahun 1667 setelah VOC bersekutu dengan Aru Palakka dari Kerajaan Bone adalah...",
    "options": [
      {
        "key": "A",
        "text": "Perjanjian Giyanti"
      },
      {
        "key": "B",
        "text": "Perjanjian Bongaya"
      },
      {
        "key": "C",
        "text": "Perjanjian Salatiga"
      },
      {
        "key": "D",
        "text": "Plakat Pendek"
      }
    ],
    "answer": "B",
    "explanation": "Perjanjian Bongaya (18 November 1667) memaksa Kesultanan Gowa mengakui monopoli dagang VOC, menyerahkan benteng-benteng pertahanan (termasuk Benteng Ujung Pandang yang diubah menjadi Fort Rotterdam), dan mengakui kedaulatan Kerajaan Bone."
  },
  {
    "id": 11,
    "category": "Perlawanan Daerah",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menganalisis sebab khusus Perang Diponegoro dan strategi Benteng Stelsel Belanda",
    "stimulus": "Perang Diponegoro (1825–1830) merupakan salah satu perang terbesar yang nyaris menguras kas keuangan pemerintah kolonial Hindia Belanda.",
    "question": "Sebab khusus yang memicu pecahnya Perang Diponegoro pada Juli 1825 adalah...",
    "options": [
      {
        "key": "A",
        "text": "Pembuatan jalan kereta api yang melewati alun-alun Keraton Surakarta"
      },
      {
        "key": "B",
        "text": "Pemasangan patok-patok pembangunan jalan oleh Belanda yang melintasi tanah dan makam leluhur Pangeran Diponegoro di Tegalrejo tanpa izin"
      },
      {
        "key": "C",
        "text": "Penghapusan jabatan patih di Kesultanan Yogyakarta"
      },
      {
        "key": "D",
        "text": "Penangkapan Tuanku Imam Bonjol di Sumatera Barat"
      }
    ],
    "answer": "B",
    "explanation": "Sebab khusus Perang Diponegoro adalah tindakan Residen Smissaert dan Patih Danurejo IV memasang patok jalan melewati makam leluhur Pangeran Diponegoro di Tegalrejo tanpa persetujuannya, lalu mengganti patok itu dengan tombak sebagai tanda perang."
  },
  {
    "id": 12,
    "category": "Perlawanan Daerah",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis dinamika Perang Padri di Minangkabau dan perubahan aliansi perlawanan",
    "stimulus": "Perang Padri di Sumatera Barat (1821–1837) terbagi ke dalam beberapa fase penting yang memperlihatkan perubahan peta konflik antara kaum Padri, kaum Adat, dan pemerintah kolonial Belanda.",
    "question": "Mengapa pada fase kedua (sekitar tahun 1831–1837) kaum Adat berbalik bersekutu dengan kaum Padri di bawah Tuanku Imam Bonjol untuk melawan Belanda?",
    "options": [
      {
        "key": "A",
        "text": "Karena Belanda melarang seluruh aktivitas perdagangan lada di pantai barat Sumatera"
      },
      {
        "key": "B",
        "text": "Karena kaum Adat menyadari kelicikan Belanda yang justru merampas kedaulatan wilayah Minangkabau, merendahkan penghulu adat, dan memaksakan kerja rodi melalui Plakat Panjang"
      },
      {
        "key": "C",
        "text": "Karena kaum Padri menyerahkan kekuasaan penuh kepada Gubernur Jenderal Van den Bosch"
      },
      {
        "key": "D",
        "text": "Karena bantuan militer dari Kesultanan Aceh tiba di Bukit Tinggi"
      }
    ],
    "answer": "B",
    "explanation": "Kaum Adat menyadari bahwa Belanda hanya memanfaatkan konflik internal untuk menguasai Minangkabau dan menindas rakyat melalui kerja paksa dan pajak, sehingga kaum Adat dan kaum Padri bersatu dalam Sumpah Sati Bukit Marapalam melawan Belanda."
  },
  {
    "id": 13,
    "category": "Perlawanan Daerah",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Mengidentifikasi strategi Belanda menaklukkan Aceh melalui penelitian Dr. Snouck Hurgronje",
    "stimulus": "Kesultanan Aceh memberikan perlawanan gigih selama puluhan tahun (1873–1904) di bawah pimpinan Teuku Umar, Cut Nyak Dien, dan Panglima Polim sehingga pasukan Belanda mengalami kebuntuan.",
    "question": "Saran strategi yang direkomendasikan oleh Dr. Snouck Hurgronje setelah meneliti masyarakat Aceh untuk melemahkan perlawanan rakyat Aceh adalah...",
    "options": [
      {
        "key": "A",
        "text": "Mengajak seluruh ulama Aceh berunding damai di Batavia"
      },
      {
        "key": "B",
        "text": "Memecah belah persatuan masyarakat Aceh antara kaum bangsawan (Uleebalang) yang diajak bekerja sama dengan kaum Ulama yang harus ditumpas secara militer"
      },
      {
        "key": "C",
        "text": "Menarik seluruh pasukan marsose Belanda dari wilayah Aceh Besar"
      },
      {
        "key": "D",
        "text": "Memberikan otonomi penuh dan kebebasan berdagang di Selat Malaka"
      }
    ],
    "answer": "B",
    "explanation": "Snouck Hurgronje menyarankan politik devide et impera dengan mendekati golongan Uleebalang (bangsawan sekuler) agar tunduk pada Belanda, sementara kaum Ulama yang mengobarkan semangat jihad dihadapi dengan kekerasan militer pasukan Marsose."
  },
  {
    "id": 14,
    "category": "Perlawanan Daerah",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Mudah",
    "indikator": "Mengidentifikasi tokoh dan penyebab Perang Banten, Perang Banjar, dan Perang Maluku",
    "stimulus": "Perlawanan rakyat di berbagai kepulauan Nusantara dipimpin oleh tokoh-tokoh heroik daerah melawan keserakahan monopoli dan intervensi keraton oleh Belanda.",
    "question": "Pasangan tokoh pemimpin perlawanan dan wilayah perangnya yang BENAR di bawah ini adalah...",
    "options": [
      {
        "key": "A",
        "text": "Pangeran Antasari memimpin Perang Maluku di Saparua"
      },
      {
        "key": "B",
        "text": "Kapitan Pattimura dan Christina Martha Tiahahu memimpin perlawanan di Maluku (Saparua) tahun 1817"
      },
      {
        "key": "C",
        "text": "Sultan Ageng Tirtayasa memimpin Perang Banjar di Kalimantan Selatan"
      },
      {
        "key": "D",
        "text": "Sultan Hasanuddin memimpin perlawanan di Kesultanan Banten"
      }
    ],
    "answer": "B",
    "explanation": "Kapitan Pattimura (Thomas Matulessy) dan Christina Martha Tiahahu memimpin perlawanan rakyat Maluku di Saparua (1817). Sultan Ageng Tirtayasa memimpin Perang Banten, dan Pangeran Antasari memimpin Perang Banjar."
  },
  {
    "id": 15,
    "category": "Nasionalisme Asia",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Mengidentifikasi ajaran gerakan nasionalisme di India, Tiongkok, dan Filipina",
    "stimulus": "Munculnya nasionalisme di kawasan Asia pada awal abad ke-20 menjadi inspirasi moral bahwa bangsa-bangsa Asia mampu bangkit membebaskan diri dari dominasi imperialisme Barat.",
    "question": "Ajaran perjuangan Mahatma Gandhi di India yang menyerukan gerakan memakai produk buatan dalam negeri sendiri dan memboikot barang-barang buatan Inggris dikenal dengan istilah...",
    "options": [
      {
        "key": "A",
        "text": "Ahimsa"
      },
      {
        "key": "B",
        "text": "Swadesi"
      },
      {
        "key": "C",
        "text": "San Min Chu I"
      },
      {
        "key": "D",
        "text": "Liga Filipina"
      }
    ],
    "answer": "B",
    "explanation": "Swadesi adalah gerakan mencintai dan memakai produk buatan bangsa sendiri untuk mematahkan ekonomi kolonial Inggris. Ahimsa adalah anti-kekerasan, San Min Chu I adalah ajaran Dr. Sun Yat Sen di Tiongkok, dan Liga Filipina didirikan Jose Rizal."
  },
  {
    "id": 16,
    "category": "Kebangkitan Nasional",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Mengidentifikasi berdirinya Budi Utomo sebagai tonggak Kebangkitan Nasional",
    "stimulus": "Pada tanggal 20 Mei 1908, para mahasiswa sekolah kedokteran STOVIA di Batavia mendirikan organisasi modern pertama di Indonesia setelah mendapat dorongan gagasan dari dr. Wahidin Sudirohusodo.",
    "question": "Tokoh ketua pertama organisasi Budi Utomo yang diperingati sebagai tonggak Hari Kebangkitan Nasional Indonesia adalah...",
    "options": [
      {
        "key": "A",
        "text": "H.O.S. Tjokroaminoto"
      },
      {
        "key": "B",
        "text": "dr. Sutomo"
      },
      {
        "key": "C",
        "text": "Douwes Dekker"
      },
      {
        "key": "D",
        "text": "Ir. Soekarno"
      }
    ],
    "answer": "B",
    "explanation": "dr. Sutomo bersama rekan-rekan mahasiswa STOVIA (seperti Goenawan Mangoenkoesoemo dan Soeradji) mendirikan Budi Utomo pada 20 Mei 1908 atas inspirasi dana pendidikan dari dr. Wahidin Sudirohusodo."
  },
  {
    "id": 17,
    "category": "Organisasi Pergerakan",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Membandingkan tujuan dan ciri khas organisasi Sarekat Islam, Indische Partij, dan PNI",
    "stimulus": "Organisasi pergerakan nasional memiliki corak ideologi dan latar belakang pendirian yang beragam sesuai visi para tokohnya.",
    "question": "Organisasi pergerakan nasional yang didirikan oleh Tiga Serangkai pada tahun 1912 dan dikenal sebagai partai politik pertama yang secara tegas dan terbuka menuntut kemerdekaan Hindia dari Belanda adalah...",
    "options": [
      {
        "key": "A",
        "text": "Budi Utomo"
      },
      {
        "key": "B",
        "text": "Indische Partij"
      },
      {
        "key": "C",
        "text": "Muhammadiyah"
      },
      {
        "key": "D",
        "text": "Perhimpunan Indonesia"
      }
    ],
    "answer": "B",
    "explanation": "Indische Partij (didirikan 25 Desember 1912 oleh E.F.E. Douwes Dekker, dr. Tjipto Mangunkusumo, dan Suwardi Suryaningrat) adalah organisasi pertama yang secara terang-terangan bergerak di bidang politik dengan semboyan 'Indie los van Holland' (Hindia bebas dari Belanda)."
  },
  {
    "id": 18,
    "category": "Organisasi Pergerakan",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Mudah",
    "indikator": "Mengidentifikasi peran Sarekat Islam dan Muhammadiyah dalam pergerakan nasional",
    "stimulus": "Pada tahun 1911 di Solo, H. Samanhudi mendirikan Sarekat Dagang Islam (SDI) yang kemudian diubah namanya menjadi Sarekat Islam (SI) di bawah kepemimpinan H.O.S. Tjokroaminoto.",
    "question": "Tujuan utama awal pendirian Sarekat Dagang Islam oleh H. Samanhudi adalah...",
    "options": [
      {
        "key": "A",
        "text": "Membentuk pasukan bersenjata untuk merebut Batavia dari Belanda"
      },
      {
        "key": "B",
        "text": "Menghimpun dan melindungi para pedagang batik pribumi agar mampu bersaing menghadapi monopoli pedagang Tionghoa dan kebijakan kolonial"
      },
      {
        "key": "C",
        "text": "Mengirimkan mahasiswa pribumi belajar ilmu kedokteran ke negeri Belanda"
      },
      {
        "key": "D",
        "text": "Mendirikan sekolah-sekolah berbahasa Belanda di pedesaan"
      }
    ],
    "answer": "B",
    "explanation": "SDI dibentuk untuk memperkuat solidaritas dan daya saing ekonomi pedagang batik pribumi muslim. Di bawah H.O.S. Tjokroaminoto, SI berkembang menjadi organisasi massa terbesar yang terbuka bagi seluruh rakyat."
  },
  {
    "id": 19,
    "category": "Pendidikan Pergerakan",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Mengidentifikasi peran Taman Siswa dan Ki Hajar Dewantara dalam pendidikan nasional",
    "stimulus": "Pada tanggal 3 Juli 1922 di Yogyakarta, Suwardi Suryaningrat (Ki Hajar Dewantara) mendirikan Perguruan Nasional Taman Siswa sebagai respons terhadap sistem pendidikan kolonial yang diskriminatif.",
    "question": "Semboyan kepemimpinan dan pendidikan yang dicetuskan Ki Hajar Dewantara di Taman Siswa yang bermakna 'di belakang memberikan dorongan/semangat' adalah...",
    "options": [
      {
        "key": "A",
        "text": "Ing Ngarso Sung Tulodo"
      },
      {
        "key": "B",
        "text": "Ing Madyo Mangun Karso"
      },
      {
        "key": "C",
        "text": "Tut Wuri Handayani"
      },
      {
        "key": "D",
        "text": "Rawe-Rawe Rantas Malang-Malang Putung"
      }
    ],
    "answer": "C",
    "explanation": "Trilogi pendidikan Ki Hajar Dewantara: Ing Ngarso Sung Tulodo (di depan memberi teladan), Ing Madyo Mangun Karso (di tengah membangun kemauan/prakarsa), dan Tut Wuri Handayani (di belakang memberi dorongan)."
  },
  {
    "id": 20,
    "category": "Strategi Pergerakan Nasional",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis perbedaan strategi kooperatif dan non-kooperatif dalam pergerakan nasional",
    "stimulus": "Menghadapi sikap represif pemerintah kolonial Hindia Belanda pada dekade 1920-an hingga 1930-an, organisasi pergerakan nasional menerapkan dua strategi perjuangan yang berbeda yaitu kooperatif dan non-kooperatif.",
    "question": "Ciri utama strategi perjuangan NON-KOOPERATIF yang dianut oleh Partai Nasional Indonesia (PNI) dan Perhimpunan Indonesia (PI) adalah...",
    "options": [
      {
        "key": "A",
        "text": "Bersedia duduk sebagai anggota dewan perwakilan bentukan Belanda (Volksraad) untuk memperjuangkan otonomi"
      },
      {
        "key": "B",
        "text": "Menolak segala bentuk kerja sama dengan pemerintah kolonial Belanda dan mengandalkan kekuatan sendiri (self-help) untuk mencapai Indonesia Merdeka"
      },
      {
        "key": "C",
        "text": "Mengajukan petisi permohonan agar Indonesia menjadi provinsi kerajaan Belanda"
      },
      {
        "key": "D",
        "text": "Menyerahkan urusan pemerintahan sepenuhnya kepada Gubernur Jenderal"
      }
    ],
    "answer": "B",
    "explanation": "Strategi non-kooperatif menegaskan sikap tidak mau bekerja sama dengan lembaga kolonial (seperti menolak duduk di Volksraad) serta berdiri di atas kaki sendiri (self-help). Sedangkan strategi kooperatif memanfaatkan Volksraad (seperti Parindra dan GAPI dengan Petisi Soetardjo)."
  },
  {
    "id": 21,
    "category": "Peran Pers Nasional",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Mengidentifikasi peran pers dan tokoh pers dalam perkembangan pergerakan nasional",
    "stimulus": "Surat kabar berbahasa Melayu menjadi corong utama kaum pergerakan untuk menyebarkan gagasan nasionalisme, membela hak-hak rakyat kecil, serta mengkritik kesewenang-wenangan pejabat kolonial.",
    "question": "Tokoh perintis pers pribumi yang dijuluki Bapak Pers Nasional Indonesia berkat penerbitan surat kabar 'Medan Prijaji' pada tahun 1907 adalah...",
    "options": [
      {
        "key": "A",
        "text": "Raden Mas Tirto Adhi Soerjo"
      },
      {
        "key": "B",
        "text": "Soegondo Djojopoespito"
      },
      {
        "key": "C",
        "text": "W.R. Supratman"
      },
      {
        "key": "D",
        "text": "Mohammad Yamin"
      }
    ],
    "answer": "A",
    "explanation": "R.M. Tirto Adhi Soerjo adalah pelopor jurnalisme nasional yang mendirikan Medan Prijaji sebagai surat kabar pertama yang seluruh pengelola, redaksi, dan modalnya berasal dari kaum pribumi."
  },
  {
    "id": 22,
    "category": "Kongres Pemuda I & II",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Mudah",
    "indikator": "Mengidentifikasi hasil dan makna Kongres Pemuda I dan II (Sumpah Pemuda)",
    "stimulus": "Setelah Kongres Pemuda I tahun 1926 yang diketuai Muhammad Tabrani berhasil menanamkan cita-cita persatuan, para pemuda dari berbagai organisasi kedaerahan kembali menyelenggarakan Kongres Pemuda II pada 27–28 Oktober 1928 di Batavia.",
    "question": "Keputusan bersejarah yang dihasilkan dalam Kongres Pemuda II yang dipimpin oleh Soegondo Djojopoespito adalah...",
    "options": [
      {
        "key": "A",
        "text": "Pembentukan tentara sukarela pembela tanah air"
      },
      {
        "key": "B",
        "text": "Ikrar Sumpah Pemuda (satu tumpah darah, satu bangsa, dan menjunjung bahasa persatuan Bahasa Indonesia) serta diperdengarkannya lagu Indonesia Raya"
      },
      {
        "key": "C",
        "text": "Pembubaran seluruh organisasi pergerakan politik di Pulau Jawa"
      },
      {
        "key": "D",
        "text": "Pengajuan Petisi Soetardjo kepada Ratu Wilhelmina"
      }
    ],
    "answer": "B",
    "explanation": "Kongres Pemuda II (28 Oktober 1928) menghasilkan ikrar Sumpah Pemuda yang dirumuskan Mohammad Yamin, diperdengarkannya lagu kebangsaan Indonesia Raya ciptaan W.R. Supratman, dan pengibaran bendera Merah Putih."
  },
  {
    "id": 23,
    "category": "Kongres Perempuan Indonesia",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Mengidentifikasi tujuan dan dampak Kongres Perempuan Indonesia I (22 Desember 1928)",
    "stimulus": "Terinspirasi oleh semangat persatuan Kongres Pemuda II, sekitar 30 organisasi perempuan dari berbagai daerah berkumpul di Yogyakarta pada tanggal 22–25 Desember 1928 menyelenggarakan Kongres Perempuan Indonesia I.",
    "question": "Agenda utama yang diperjuangkan dalam Kongres Perempuan Indonesia I yang kemudian tanggal pembukaannya ditetapkan sebagai Hari Ibu adalah...",
    "options": [
      {
        "key": "A",
        "text": "Menuntut hak perempuan untuk menjadi gubernur jenderal Hindia Belanda"
      },
      {
        "key": "B",
        "text": "Mempersatukan perkumpulan perempuan Indonesia, memperjuangkan akses pendidikan bagi anak perempuan, serta perbaikan aturan perkawinan dan perlindungan anak"
      },
      {
        "key": "C",
        "text": "Melarang perempuan ikut serta dalam organisasi sosial dan keagamaan"
      },
      {
        "key": "D",
        "text": "Membentuk pasukan khusus perempuan untuk berperang melawan Jepang"
      }
    ],
    "answer": "B",
    "explanation": "Kongres Perempuan Indonesia I menyatukan organisasi perempuan dalam Perikatan Perkoempoelan Perempoean Indonesia (PPPI) untuk memperjuangkan pendidikan perempuan, reformasi hukum perkawinan (mencegah pernikahan dini & poligami sewenang-wenang), dan kebangsaan."
  },
  {
    "id": 24,
    "category": "Nilai Perjuangan Tokoh",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis keteladanan dan nilai perjuangan tokoh pergerakan nasional",
    "stimulus": "Pada tahun 1913, Suwardi Suryaningrat menulis risalah satire berjudul 'Als ik eens Nederlander was' (Seandainya Aku Seorang Belanda) yang mengkritik rencana Belanda merayakan 100 tahun kemerdekaannya dari Perancis dengan memungut uang dari rakyat Hindia yang masih terjajah. Akibat tulisannya, Tiga Serangkai dijatuhi hukuman pengasingan ke negeri Belanda.",
    "question": "Nilai perjuangan luhur yang tercermin dari sikap Suwardi Suryaningrat dan rekan-rekannya dalam peristiwa tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Sikap kompromistis demi mendapatkan jabatan tinggi di pemerintahan kolonial"
      },
      {
        "key": "B",
        "text": "Keberanian menyuarakan kebenaran, integritas moral, serta kesediaan berkorban demi martabat dan keadilan bangsa"
      },
      {
        "key": "C",
        "text": "Keinginan meniru gaya hidup bangsawan Eropa secara berlebihan"
      },
      {
        "key": "D",
        "text": "Sikap apatis terhadap penderitaan rakyat kecil di daerah jajahan"
      }
    ],
    "answer": "B",
    "explanation": "Risalah 'Als ik eens Nederlander was' menunjukkan ketajaman intelektual, keberanian moral tanpa takut risiko penjara/pengasingan, serta pembelaan tulus terhadap harga diri bangsa Indonesia."
  },
  {
    "id": 25,
    "category": "Dampak Penjajahan Belanda",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis dampak penjajahan Belanda di bidang ekonomi dan politik",
    "stimulus": "Penerapan Undang-Undang Agraria (Agrarische Wet) 1870 membuka pintu masuknya modal swasta asing (Belanda, Inggris, Amerika) untuk menyewa tanah rakyat dalam jangka panjang guna mendirikan perkebunan besar.",
    "question": "Dampak utama pemberlakuan politik pintu terbuka (ekonomi liberal) pasca UU Agraria 1870 terhadap kondisi rakyat pribumi adalah...",
    "options": [
      {
        "key": "A",
        "text": "Petani pribumi menjadi pemilik saham utama perusahaan perkebunan asing"
      },
      {
        "key": "B",
        "text": "Berkembangnya perkebunan swasta besar, namun rakyat pribumi tetap miskin karena hanya menjadi buruh upahan murah dan kehilangan lahan garapan subur"
      },
      {
        "key": "C",
        "text": "Seluruh hasil ekspor perkebunan digunakan untuk membangun kesejahteraan desa pribumi"
      },
      {
        "key": "D",
        "text": "Menghapuskan seluruh pengaruh budaya dan sistem birokrasi Barat di Indonesia"
      }
    ],
    "answer": "B",
    "explanation": "Meskipun secara hukum UU Agraria melarang penjualan tanah milik pribumi kepada orang asing, hak sewa jangka panjang (erfpacht hingga 75 tahun) membuat petani hanya menjadi kuli perkebunan berupah rendah sementara keuntungan mengalir ke pemilik modal asing."
  },
  {
    "id": 26,
    "category": "Kolonialisme & Bangsa Eropa",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengidentifikasi faktor-faktor pendorong dan penjelajah samudra bangsa Eropa ke Nusantara",
    "stimulus": "Penjelajahan samudra bangsa-bangsa Eropa pada akhir abad ke-15 hingga ke-16 merupakan titik awal interaksi kolonialisme di Nusantara.",
    "question": "Pilihlah pernyataan-pernyataan yang BENAR mengenai kedatangan bangsa Eropa ke Indonesia! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Alfonso de Albuquerque memimpin armada Portugis berhasil menaklukkan Malaka pada tahun 1511 sebelum menuju Maluku"
      },
      {
        "key": "B",
        "text": "Armada Belanda pertama yang mendarat di Pelabuhan Banten pada tahun 1596 dipimpin oleh Cornelis de Houtman"
      },
      {
        "key": "C",
        "text": "Persaingan antara Portugis dan Spanyol di Kepulauan Maluku diselesaikan melalui Perjanjian Saragosa tahun 1529"
      },
      {
        "key": "D",
        "text": "Bangsa Inggris pertama kali mendirikan VOC di Batavia pada tahun 1602"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C benar. Pernyataan D salah karena VOC adalah kongsi dagang milik Belanda (bukan Inggris; kongsi dagang Inggris adalah EIC)."
  },
  {
    "id": 27,
    "category": "Monopoli VOC",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengidentifikasi hak oktroi dan kebijakan monopoli VOC",
    "stimulus": "Untuk menjalankan monopoli perdagangan secara efektif di Asia, pemerintah Belanda memberikan hak-hak istimewa (Hak Oktroi) kepada VOC sehingga VOC bertindak layaknya sebuah negara.",
    "question": "Manakah di antara hal berikut yang termasuk dalam Hak Oktroi dan kebijakan monopoli VOC di Nusantara? (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Hak memiliki angkatan perang sendiri, mendirikan benteng, dan mengumumkan perang atau perdamaian"
      },
      {
        "key": "B",
        "text": "Hak mencetak dan mengedarkan mata uang sendiri di wilayah kekuasaannya"
      },
      {
        "key": "C",
        "text": "Pelaksanaan Pelayaran Hongi untuk mengawasi dan mencegah perdagangan gelap rempah di Maluku"
      },
      {
        "key": "D",
        "text": "Kebijakan membebaskan seluruh petani Maluku menjual rempah-rempah kepada pedagang Eropa mana pun dengan harga bebas"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "A, B, dan C merupakan bagian dari Hak Oktroi dan instrumen monopoli VOC. Pilihan D bertentangan dengan prinsip monopoli mutlak VOC."
  },
  {
    "id": 28,
    "category": "Kebijakan Gubernur Jenderal",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Membandingkan kebijakan Gubernur Jenderal Daendels dan Raffles",
    "stimulus": "Masa peralihan kekuasaan di Nusantara awal abad ke-19 ditandai oleh pemerintahan Herman Willem Daendels (1808–1811) dan Thomas Stamford Raffles (1811–1816).",
    "question": "Pilihlah pernyataan yang TEPAT mengenai kebijakan Daendels dan Raffles di Indonesia! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Daendels membagi Pulau Jawa menjadi beberapa prefektur (keresidenan) dan menjadikan para bupati sebagai pegawai pemerintah kolonial"
      },
      {
        "key": "B",
        "text": "Raffles menulis buku monumental berjudul 'The History of Java' dan merintis Kebun Raya Bogor"
      },
      {
        "key": "C",
        "text": "Raffles berupaya menghapus sistem tanam paksa dan kerja rodi dengan menggantinya menjadi sistem sewa tanah (Landrente)"
      },
      {
        "key": "D",
        "text": "Daendels merupakan Gubernur Jenderal utusan resmi dari Kerajaan Inggris"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C benar. Pernyataan D salah karena Daendels diutus oleh Raja Louis Napoleon (Belanda di bawah kekuasaan Perancis), sedangkan Raffles adalah utusan Inggris."
  },
  {
    "id": 29,
    "category": "Sistem Tanam Paksa & Politik Etis",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis dampak Sistem Tanam Paksa dan pelaksanaan Politik Etis",
    "stimulus": "Sistem Tanam Paksa (Cultuurstelsel) dan Politik Etis merupakan dua kebijakan kolonial yang meninggalkan jejak mendalam bagi masyarakat Indonesia.",
    "question": "Pilihlah pernyataan yang BENAR mengenai Sistem Tanam Paksa dan Politik Etis! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Bagi Belanda, Sistem Tanam Paksa memberikan keuntungan besar (Batig Slot) yang melunasi utang negara Belanda dan membangun kota Amsterdam"
      },
      {
        "key": "B",
        "text": "Bagi rakyat Indonesia, Tanam Paksa memperkenalkan jenis tanaman komoditas ekspor baru seperti kopi, teh, tebu, dan tembakau"
      },
      {
        "key": "C",
        "text": "Program Irigasi dan Emigrasi dalam Politik Etis dalam praktiknya diselewengkan untuk mengairi perkebunan swasta Belanda dan mengirim kuli kontrak ke luar Jawa"
      },
      {
        "key": "D",
        "text": "Buku 'Max Havelaar' karya Eduard Douwes Dekker (Multatuli) memuji keberhasilan Tanam Paksa dalam memakmurkan petani Banten"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C akurat secara historis. Pernyataan D salah karena novel 'Max Havelaar' justru membongkar kekejaman dan penderitaan rakyat Lebak (Banten) akibat sistem Tanam Paksa dan pemerasan pejabat."
  },
  {
    "id": 30,
    "category": "Dampak Penjajahan Belanda",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis dampak penjajahan di bidang politik, ekonomi, sosial, dan budaya",
    "stimulus": "Kolonialisme Belanda selama berabad-abad merombak tatanan kehidupan masyarakat Indonesia dalam berbagai dimensi.",
    "question": "Manakah pernyataan yang BENAR mengenai dampak penjajahan Belanda di Indonesia? (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Bidang Politik: Kedudukan raja dan bupati kehilangan kedaulatan penuh dan berubah menjadi bagian dari birokrasi kolonial"
      },
      {
        "key": "B",
        "text": "Bidang Ekonomi: Dikenalnya sistem ekonomi uang, infrastruktur transportasi kereta api, dan perkebunan komersial, namun rakyat pribumi termarginalkan"
      },
      {
        "key": "C",
        "text": "Bidang Budaya: Masuknya unsur budaya Barat seperti gaya berpakaian, arsitektur Indis, serta kosakata serapan bahasa Belanda dalam bahasa Indonesia"
      },
      {
        "key": "D",
        "text": "Bidang Sosial: Hilangnya seluruh bentuk feodalisme dan terciptanya kesetaraan hak penuh antara rakyat pribumi dan warga Eropa"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C merupakan dampak nyata penjajahan Belanda. Pernyataan D salah karena kolonialisme justru melestarikan feodalisme untuk mengontrol rakyat sekaligus menciptakan diskriminasi rasial."
  },
  {
    "id": 31,
    "category": "Perlawanan Daerah",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis persamaan karakteristik dan penyebab kegagalan perlawanan daerah sebelum 1908",
    "stimulus": "Berbagai perlawanan bersenjata seperti Perang Diponegoro, Perang Padri, Perang Banjar, dan Perang Aceh menunjukkan heroiknya perjuangan rakyat Nusantara sebelum abad ke-20.",
    "question": "Faktor-faktor apa sajakah yang menyebabkan perlawanan daerah sebelum tahun 1908 pada akhirnya dapat dipatahkan oleh pemerintah kolonial Belanda? (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Perlawanan masih bersifat kedaerahan (lokal) dan belum terkoordinasi secara nasional antarwilayah"
      },
      {
        "key": "B",
        "text": "Perlawanan masih sangat bergantung pada karisma satu pemimpin sentral, sehingga melemah ketika pemimpin tersebut tertangkap atau gugur"
      },
      {
        "key": "C",
        "text": "Belanda memanfaatkan politik adu domba (devide et impera) serta memiliki keunggulan teknologi persenjataan modern"
      },
      {
        "key": "D",
        "text": "Rakyat di daerah tidak memiliki semangat keberanian dan selalu menyerah tanpa perlawanan"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Kegagalan perlawanan fisik pra-1908 disebabkan sifatnya yang masih kedaerahan (A), ketergantungan pada figur pemimpin tunggal (B), serta politik devide et impera dan keunggulan senjata Belanda (C). Pilihan D salah."
  },
  {
    "id": 32,
    "category": "Perlawanan Daerah",
    "type": "PGK",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Mengidentifikasi rincian peristiwa Perang Banten, Perang Makassar, Perang Banjar, dan Perang Aceh",
    "stimulus": "Perhatikan catatan peristiwa perang besar melawan kolonialisme di Nusantara berikut:",
    "question": "Pilihlah pasangan informasi perang daerah yang BENAR! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Perang Banten: Sultan Ageng Tirtayasa berjuang mempertahankan kedaulatan Banten, namun dilemahkan oleh pengkhianatan putranya (Sultan Haji) yang bersekutu dengan VOC"
      },
      {
        "key": "B",
        "text": "Perang Banjar: Pangeran Antasari mengobarkan semangat perjuangan dengan semboyan 'Haram Manyarah Waja Sampai Kaputing'"
      },
      {
        "key": "C",
        "text": "Perang Makassar: Berakhir setelah Sultan Hasanuddin menandatangani Perjanjian Bongaya pada tahun 1667"
      },
      {
        "key": "D",
        "text": "Perang Diponegoro: Dimenangkan secara mutlak oleh pasukan Pangeran Diponegoro dengan mengusir Belanda dari Pulau Jawa pada tahun 1830"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C tepat. Pernyataan D salah karena pada tahun 1830 Pangeran Diponegoro ditangkap secara licik oleh Jenderal De Kock saat perundingan di Magelang dan diasingkan ke Manado lalu Makassar."
  },
  {
    "id": 33,
    "category": "Nasionalisme Asia & Kebangkitan Nasional",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis faktor eksternal dan internal pendorong Kebangkitan Nasional Indonesia",
    "stimulus": "Memasuki awal abad ke-20, perjuangan bangsa Indonesia memasuki babak baru yang disebut masa Pergerakan Nasional dengan menggunakan organisasi modern.",
    "question": "Faktor-faktor eksternal dari luar negeri yang turut membangkitkan kesadaran nasionalisme bangsa Indonesia adalah... (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Kemenangan Jepang atas Rusia dalam perang tahun 1904–1905 yang meruntuhkan mitos superioritas bangsa kulit putih"
      },
      {
        "key": "B",
        "text": "Kebangkitan gerakan nasionalisme di negara-negara Asia seperti gerakan Swadesi di India, Revolusi Tiongkok 1911, dan gerakan Jose Rizal di Filipina"
      },
      {
        "key": "C",
        "text": "Masuknya paham-paham baru dari Eropa seperti nasionalisme, demokrasi, dan liberalisme melalui bacaan kaum terpelajar"
      },
      {
        "key": "D",
        "text": "Pemberian kemerdekaan penuh oleh pemerintah Belanda kepada seluruh negara jajahannya pada tahun 1905"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Kemenangan Jepang atas Rusia (A), kebangkitan nasionalisme India-Tiongkok-Filipina (B), serta masuknya paham nasionalisme & demokrasi (C) adalah faktor eksternal utama kebangkitan nasional Indonesia. Pilihan D tidak pernah terjadi."
  },
  {
    "id": 34,
    "category": "Organisasi Pergerakan",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengidentifikasi tokoh pendiri dan karakteristik organisasi pergerakan nasional",
    "stimulus": "Organisasi-organisasi pergerakan nasional berperan sebagai wadah pendidikan politik dan mobilisasi kesadaran kebangsaan.",
    "question": "Pilihlah pasangan organisasi pergerakan nasional beserta tokoh dan perannya yang BENAR! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Muhammadiyah didirikan oleh K.H. Ahmad Dahlan pada tahun 1912 dengan fokus pembaruan pendidikan Islam modern, layanan kesehatan, dan sosial"
      },
      {
        "key": "B",
        "text": "Partai Nasional Indonesia (PNI) didirikan oleh Ir. Soekarno pada tahun 1927 dengan ideologi Marhaenisme dan strategi non-kooperatif"
      },
      {
        "key": "C",
        "text": "Perhimpunan Indonesia (PI) di negeri Belanda dipelopori oleh Mohammad Hatta dkk. melalui Manifesto Politik 1925 yang menuntut kemerdekaan penuh Indonesia"
      },
      {
        "key": "D",
        "text": "Budi Utomo didirikan oleh Douwes Dekker pada tahun 1928 sebagai partai politik radikal"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C tepat. Pernyataan D salah karena Budi Utomo didirikan oleh dr. Sutomo dkk. pada 20 Mei 1908 dan awalnya bergerak di bidang sosial-budaya serta pendidikan."
  },
  {
    "id": 35,
    "category": "Pendidikan Pergerakan",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis peran lembaga pendidikan masa pergerakan nasional dan perlawanan terhadap Ordonansi Sekolah Liar",
    "stimulus": "Pada tahun 1932, pemerintah kolonial Hindia Belanda mengeluarkan 'Wilde Scholen Ordonnantie' (Ordonansi Sekolah Liar) yang bertujuan membatasi dan menutup sekolah-sekolah partikelir/swasta yang didirikan kaum pergerakan.",
    "question": "Pernyataan manakah yang BENAR mengenai perjuangan pendidikan pada masa pergerakan nasional? (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Ki Hajar Dewantara melakukan perlawanan terbuka terhadap Ordonansi Sekolah Liar sehingga pemerintah kolonial akhirnya mencabut aturan tersebut pada tahun 1933"
      },
      {
        "key": "B",
        "text": "Mohammad Syafei mendirikan Indonesisch Nederlandsche School (INS) Kayutanam di Sumatera Barat yang menekankan pendidikan keterampilan kerja dan kemandirian"
      },
      {
        "key": "C",
        "text": "Dewi Sartika mendirikan Sakola Istri di Bandung untuk memajukan pendidikan kaum perempuan pribumi"
      },
      {
        "key": "D",
        "text": "Sekolah-sekolah Taman Siswa dibiayai sepenuhnya oleh subsidi anggaran Kementerian Koloni Belanda"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C akurat. Taman Siswa berdiri secara mandiri tanpa subsidi pemerintah kolonial agar bebas menanamkan jiwa kebangsaan (pilihan D salah)."
  },
  {
    "id": 36,
    "category": "Strategi Pergerakan Nasional",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis strategi kooperatif melalui Volksraad dan Petisi Soetardjo serta GAPI",
    "stimulus": "Pada akhir dekade 1930-an, ketika partai-partai non-kooperatif ditekan ketat dan tokohnya diasingkan (seperti Soekarno dan Hatta), organisasi berhaluan kooperatif mengambil peran strategis di Volksraad.",
    "question": "Pilihlah pernyataan yang BENAR mengenai perjuangan organisasi pergerakan nasional berstrategi kooperatif! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Pada tahun 1936, Soetardjo Kartohadikoesoemo mengajukan Petisi Soetardjo di Volksraad yang mengusulkan konferensi pembentukan pemerintahan otonom bagi Indonesia dalam 10 tahun"
      },
      {
        "key": "B",
        "text": "Gabungan Politik Indonesia (GAPI) dibentuk pada tahun 1939 di bawah pimpinan Mohammad Husni Thamrin dengan semboyan terkenal 'Indonesia Berparlemen'"
      },
      {
        "key": "C",
        "text": "Strategi kooperatif dilakukan dengan memanfaatkan lembaga perwakilan resmi kolonial untuk menyuarakan aspirasi kemerdekaan secara konstitusional"
      },
      {
        "key": "D",
        "text": "Petisi Soetardjo langsung disetujui dan dikabulkan oleh Ratu Wilhelmina pada tahun 1936"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C benar. Pernyataan D salah karena Petisi Soetardjo ditolak oleh pemerintah Kerajaan Belanda pada tahun 1938 dengan alasan bangsa Indonesia dianggap belum matang."
  },
  {
    "id": 37,
    "category": "Kongres Pemuda I & II",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis proses integrasi organisasi pemuda dari kedaerahan menuju Sumpah Pemuda",
    "stimulus": "Sebelum tahun 1928, organisasi pemuda di Indonesia masih terpecah berdasarkan identitas daerah dan agama seperti Jong Java, Jong Sumatranen Bond, Jong Celebes, Jong Ambon, dan Jong Islamieten Bond.",
    "question": "Manakah pernyataan yang BENAR mengenai perjalanan menuju Kongres Pemuda II tahun 1928? (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Kongres Pemuda I (1926) dipimpin oleh Muhammad Tabrani bertujuan menanamkan semangat kerja sama antarperkumpulan pemuda daerah"
      },
      {
        "key": "B",
        "text": "Perhimpunan Pelajar-Pelajar Indonesia (PPPI) memprakarsai penyelenggaraan Kongres Pemuda II yang berlangsung dalam tiga rapat di tiga gedung berbeda di Batavia"
      },
      {
        "key": "C",
        "text": "Rumusan ikrar Sumpah Pemuda ditulis oleh Mohammad Yamin dan dibacakan oleh ketua kongres Soegondo Djojopoespito pada penutupan tanggal 28 Oktober 1928"
      },
      {
        "key": "D",
        "text": "Pasca Sumpah Pemuda, organisasi pemuda kedaerahan menolak meleburkan diri dan tetap mempertahankan sifat kesukuan masing-masing"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C benar. Pasca Sumpah Pemuda, organisasi-organisasi pemuda kedaerahan justru meleburkan diri menjadi satu wadah nasional bernama Indonesia Muda pada tahun 1930 (pilihan D salah)."
  },
  {
    "id": 38,
    "category": "Kongres Perempuan Indonesia",
    "type": "PGK",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Mengidentifikasi peran dan keputusan Kongres Perempuan Indonesia",
    "stimulus": "Gerakan perempuan Indonesia memainkan peranan penting tidak hanya dalam emansipasi sosial, tetapi juga dalam perjuangan kebangsaan melawan kolonialisme.",
    "question": "Pilihlah pernyataan yang BENAR mengenai Kongres Perempuan Indonesia! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Kongres Perempuan Indonesia I dilaksanakan pada tanggal 22–25 Desember 1928 di Yogyakarta dan melahirkan federasi Perikatan Perkoempoelan Perempoean Indonesia (PPPI)"
      },
      {
        "key": "B",
        "text": "Kongres Perempuan Indonesia III di Bandung (1938) menetapkan tanggal 22 Desember sebagai Hari Ibu untuk mengenang lahirnya kesatuan pergerakan perempuan Indonesia"
      },
      {
        "key": "C",
        "text": "Kongres Perempuan Indonesia turut menggalakkan pemberantasan buta huruf di kalangan perempuan dan menuntut kesetaraan hak pendidikan"
      },
      {
        "key": "D",
        "text": "Kongres Perempuan Indonesia diselenggarakan atas perintah langsung Gubernur Jenderal Hindia Belanda"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C benar. Kongres Perempuan Indonesia merupakan inisiatif murni para tokoh perempuan pergerakan (seperti R.A. Soekonto, Nyi Hadjar Dewantara, dan Sujatin Kartowijono), bukan perintah Belanda (pilihan D salah)."
  },
  {
    "id": 39,
    "category": "Peran Pers Nasional",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis fungsi strategis pers perjuangan pada masa pergerakan nasional",
    "stimulus": "Meskipun dibayangi aturan sensor ketat ('Persbreidel Ordonnantie'), pers nasional tetap tumbuh menjadi senjata pena kaum pergerakan.",
    "question": "Peran strategis pers nasional pada masa pergerakan kemerdekaan Indonesia meliputi... (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Menjadi media penyebarluasan gagasan nasionalisme, persatuan, dan kesadaran berbangsa ke seluruh pelosok Nusantara"
      },
      {
        "key": "B",
        "text": "Memopulerkan penggunaan bahasa Melayu sebagai bahasa persatuan yang mudah dipahami lintas suku"
      },
      {
        "key": "C",
        "text": "Menjadi ruang kritik dan pembelaan hukum terhadap ketidakadilan kebijakan kolonial yang menimpa rakyat pribumi"
      },
      {
        "key": "D",
        "text": "Berfungsi sebagai media propaganda resmi untuk memuji kebaikan sistem kerja paksa kolonial"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C adalah fungsi utama pers perjuangan (seperti Medan Prijaji, Oetoesan Hindia, De Expres, Sin Po, dan Pikiran Rakyat). Pilihan D salah."
  },
  {
    "id": 40,
    "category": "Nilai Perjuangan Tokoh",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis relevansi nilai-nilai perjuangan tokoh pergerakan nasional bagi generasi muda masa kini",
    "stimulus": "Para tokoh pergerakan nasional seperti H.O.S. Tjokroaminoto, Ki Hajar Dewantara, K.H. Ahmad Dahlan, Ir. Soekarno, Mohammad Hatta, dan Cut Nyak Dien berasal dari latar belakang suku, agama, dan pemikiran yang beragam, namun bersatu dalam cita-cita kemerdekaan Indonesia.",
    "question": "Nilai-nilai karakter dan perjuangan tokoh nasional yang relevan untuk diaktualisasikan oleh pelajar masa kini adalah... (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Mengutamakan persatuan nasional dan toleransi di atas kepentingan pribadi, golongan, maupun kedaerahan"
      },
      {
        "key": "B",
        "text": "Menjadikan ilmu pengetahuan, literasi, dan pendidikan sebagai instrumen utama memajukan martabat bangsa"
      },
      {
        "key": "C",
        "text": "Memiliki keteguhan prinsip, kejujuran, serta pantang menyerah dalam menghadapi rintangan"
      },
      {
        "key": "D",
        "text": "Mempertahankan sikap primordialisme sempit yang menganggap sukunya paling unggul dibanding suku lain"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C merupakan nilai-nilai luhur perjuangan tokoh nasional yang wajib diteladani generasi muda. Pilihan D bertentangan dengan semangat persatuan Indonesia."
  }
];

// DATA KISI-KISI & SOAL BAHASA INDONESIA KELAS XI
const INDO_SUMMARY = {
  title: "Ringkasan Kilat Bahasa Indonesia Kelas XI (Bahan Ujian Cepat)",
  sections: [
    {
      category: "1. Teks Argumentasi",
      points: [
        "**Pengertian & Tujuan**: Teks yang bertujuan membuktikan kebenaran suatu pendapat/tesis dengan mengajukan alasan logis, data faktual, dan bukti konkret agar pembaca yakin dan terpengaruh.",
        "**Struktur Teks Argumentasi**:",
        "  1. **Pernyataan Pendapat (Tesis)**: Sudut pandang atau gagasan utama penulis terhadap suatu permasalahan.",
        "  2. **Argumen (Alasan & Bukti)**: Rangkaian bukti, fakta statistik, rujukan ahli, dan penalaran logis yang mendukung tesis.",
        "  3. **Penegasan Ulang / Simpulan**: Rangkuman intisari argumen yang memperkokoh pendirian penulis dan sering disertai kalimat anjuran/persuasif.",
        "**Ciri Kebahasaan Teks Argumentasi**:",
        "  • Menggunakan konjungsi kausalitas (sebab-akibat): *karena, sebab, oleh karena itu, akibatnya*.",
        "  • Menggunakan kata kerja mental/opini: *berpendapat, meyakini, menilai, mengasumsikan*.",
        "  • Menggunakan bahasa persuasif/rekomendatif: *sepatutnya, seyogianya, marilah, hendaknya*.",
        "  • Kohesi dan koherensi: Paragraf padu yang menghubungkan gagasan pokok dengan kalimat-kalimat penjelas yang relevan.",
        "**Topik Khusus Kisi-Kisi**:",
        "  • **Gotong Royong**: Nilai sosial pedesaan yang mempererat tali persaudaraan dan meringankan beban fisik.",
        "  • **Pelestarian Batik**: Warisan adiluhung yang membutuhkan apresiasi generasi muda dan perlindungan hak cipta.",
        "  • **Ketahanan Pangan Lokal**: Pemanfaatan diversifikasi pangan lokal (singkong, sagu, ubi, jagung) untuk mengurangi ketergantungan impor beras.",
        "  • **Hutan Mangrove**: Benteng alami pesisir penahan abrasi dan penyerap karbon biru (*blue carbon*) untuk mitigasi perubahan iklim."
      ]
    },
    {
      category: "2. Teks Berita",
      points: [
        "**Pengertian & Karakteristik**: Teks yang melaporkan peristiwa aktual (baru terjadi), faktual (nyata/berdasarkan fakta), penting, dan menarik bagi masyarakat luas.",
        "**Unsur Pokok Berita (5W+1H / ADIKSIMBA)**:",
        "  • **Apa (What)**: Peristiwa apa yang terjadi?",
        "  • **Di mana (Where)**: Lokasi terjadinya peristiwa.",
        "  • **Kapan (When)**: Waktu terjadinya peristiwa.",
        "  • **Siapa (Who)**: Siapa subjek/pelaku/korban/tokoh yang terlibat?",
        "  • **Mengapa (Why)**: Latar belakang atau alasan penyebab peristiwa terjadi.",
        "  • **Bagaimana (How)**: Proses, kronologi, atau dampak akhir dari peristiwa tersebut.",
        "**Struktur Piramida Terbalik Teks Berita**:",
        "  1. **Judul Berita (Headline)**: Singkat, padat, dan memikat perhatian pembaca.",
        "  2. **Kepala Berita (Lead)**: Paragraf pembuka paling penting yang merangkum sebagian besar unsur 5W+1H (terutama apa, siapa, di mana, kapan).",
        "  3. **Tubuh Berita (Body)**: Penjelasan rinci tentang kronologi (bagaimana) dan alasan mendalam (mengapa), serta kutipan pernyataan saksi/narasumber.",
        "  4. **Ekor Berita (Tail)**: Informasi pelengkap/konteks tambahan yang tidak terlalu berpengaruh bila dipotong.",
        "**Kaidah Kebahasaan Teks Berita**:",
        "  • Bahasa baku, lugas, denotatif (makna sebenarnya), dan faktual (menghindari kata bersayap atau tafsiran subjektif).",
        "  • Kalimat fakta vs kalimat opini: Fakta dapat dibuktikan dengan data/angka/verifikasi lapangan, sedangkan opini adalah persepsi subjektif.",
        "  • Verba pewarta (*menyatakan, menegaskan, menjelaskan, menuturkan*)."
      ]
    },
    {
      category: "3. Cerpen & Cerpen Sejarah",
      points: [
        "**Unsur Intrinsik Cerpen**:",
        "  • **Tema**: Gagasan pokok yang menjiwai seluruh alur cerita.",
        "  • **Tokoh & Penokohan (Watak)**: Karakter tokoh digambarkan melalui metode analitik (langsung dijelaskan pengarang) atau dramatik (melalui tindakan/dialog/perilaku/pikiran tokoh).",
        "  • **Latar (Setting)**: Latar tempat (di mana), latar waktu (kapan), dan latar suasana (suasana hati/keadaan sekitar: genting, hening, riang).",
        "  • **Alur (Plot)**: Maju, mundur (flashback), atau campuran.",
        "  • **Konflik**: Pertentangan tokoh, baik konflik eksternal (tokoh vs tokoh lain / lingkungan) maupun **konflik batin** (pergumulan emosional dalam diri tokoh memilih dua pilihan sulit).",
        "  • **Sudut Pandang**: Orang pertama (*aku/saya*) atau orang ketiga (*dia/ia/mereka/nama tokoh*).",
        "  • **Amanat**: Pesan moral atau nilai kebijaksanaan yang dipetik pembaca.",
        "**Cerpen Sejarah (Karakteristik & Nilai)**:",
        "  • Menggunakan latar belakang peristiwa sejarah nyata (misal: masa Agresi Militer Belanda, perjuangan kemerdekaan 1945) yang dipadukan dengan tokoh fiksi imajinatif sastrawan.",
        "  • Memuat **Nilai Sejarah/Patriotisme**: Rasa cinta tanah air, pengorbanan jiwa raga, solidaritas kebangsaan, dan integritas moral.",
        "  • **Penggunaan Majas**: Sering menggunakan majas *personifikasi* (menginsankan benda mati), *metafora* (perbandingan langsung tanpa kata pembanding), dan *hiperbola* (ungkapan melebih-lebihkan keadaan) untuk memperkuat estetika emosi."
      ]
    }
  ]
};

const INDO_QUESTIONS = [
  {
    id: 1,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan gagasan utama teks tentang gotong royong",
    stimulus: "Budaya gotong royong di masyarakat pedesaan masih terjaga dengan baik hingga kini. Ketika ada warga yang membangun rumah atau membersihkan saluran irigasi, puluhan tetangga datang membantu secara sukarela tanpa mengharapkan imbalan materi. Kebersamaan ini tidak hanya mempercepat penyelesaian pekerjaan fisik, tetapi juga mempererat tali persaudaraan antarwarga.",
    question: "Gagasan utama paragraf tersebut adalah...",
    options: [
      { key: "A", text: "Warga pedesaan membangun rumah tanpa imbalan materi." },
      { key: "B", text: "Pekerjaan fisik cepat selesai jika dikerjakan bersama." },
      { key: "C", text: "Budaya gotong royong masih terjaga dengan baik di masyarakat pedesaan." },
      { key: "D", text: "Pembersihan saluran irigasi membutuhkan bantuan puluhan warga." }
    ],
    answer: "C",
    explanation: "Kalimat utama terletak di awal paragraf (paragraf deduktif): 'Budaya gotong royong di masyarakat pedesaan masih terjaga dengan baik hingga kini.' Kalimat-kalimat selanjutnya berfungsi sebagai kalimat penjelas."
  },
  {
    id: 2,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi kalimat argumentasi pendukung pendapat",
    stimulus: "Pemerintah daerah perlu mempercepat transisi menuju penggunaan energi terbarukan di sektor transportasi publik. Polusi udara akibat emisi gas buang kendaraan berbahan bakar fosil sudah melampaui batas ambang aman kesehatan. Menurut data Dinas Kesehatan, angka penderita infeksi saluran pernapasan akut (ISPA) meningkat sebesar 24% dalam kurun waktu satu tahun terakhir akibat tingginya konsentrasi partikel PM2.5 di udara perkotaan.",
    question: "Kalimat yang berfungsi sebagai argumen pendukung berbasis data faktual adalah...",
    options: [
      { key: "A", text: "Pemerintah daerah perlu mempercepat transisi menuju energi terbarukan di sektor transportasi." },
      { key: "B", text: "Transportasi publik merupakan sarana mobilitas utama bagi masyarakat perkotaan." },
      { key: "C", text: "Menurut data Dinas Kesehatan, penderita ISPA meningkat 24% dalam satu tahun terakhir akibat partikel PM2.5." },
      { key: "D", text: "Masyarakat perkotaan sebaiknya memilih berjalan kaki daripada menaiki kendaraan bermotor." }
    ],
    answer: "C",
    explanation: "Kalimat C memuat argumen yang kuat karena didasarkan pada data faktual dari lembaga resmi (Dinas Kesehatan) serta angka kenaikan 24% untuk memperkuat tesis tentang bahaya polusi udara."
  },
  {
    id: 3,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan kalimat persuasif yang tepat",
    stimulus: "Produksi sampah plastik di perkotaan kian hari kian tak terkendali. Sampah plastik membutuhkan waktu ratusan tahun untuk dapat terurai secara alami di tanah. Jika dibiarkan menumpuk di saluran air, bencana banjir tak terelakkan dan ekosistem laut akan rusak akibat mikroplastik. [...]",
    question: "Kalimat persuasif yang paling tepat untuk melengkapi bagian rumpang paragraf tersebut adalah...",
    options: [
      { key: "A", text: "Pabrik plastik harus dikenakan pajak yang berlipat ganda oleh pemerintah." },
      { key: "B", text: "Oleh karena itu, marilah kita mulai membiasakan diri membawa tas belanja mandiri dan membatasi pemakaian plastik sekali pakai." },
      { key: "C", text: "Sampah plastik memang menjadi musuh utama bagi kelestarian lingkungan hidup." },
      { key: "D", text: "Penanganan sampah plastik membutuhkan anggaran daerah yang sangat besar." }
    ],
    answer: "B",
    explanation: "Kalimat persuasif ditandai dengan kata ajakan seperti 'marilah', 'hendaknya', atau 'ayo' yang mengajak pembaca melakukan tindakan nyata mengurangi plastik sekali pakai."
  },
  {
    id: 4,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi pendapat atau tesis penulis",
    stimulus: "Perkembangan pesat teknologi kecerdasan buatan (Artificial Intelligence) mengharuskan kurikulum pendidikan berbenah. Menghafal teori kini tidak lagi memadai bagi generasi muda, sebab mesin dapat menyajikan data dalam hitungan detik. Keterampilan berpikir kritis, pemecahan masalah yang kompleks, serta integritas etis harus menjadi pilar utama pembelajaran di ruang-ruang kelas.",
    question: "Pendapat atau tesis yang diajukan oleh penulis dalam teks tersebut adalah...",
    options: [
      { key: "A", text: "Teknologi kecerdasan buatan akan segera menggantikan seluruh peran guru di sekolah." },
      { key: "B", text: "Kurikulum pendidikan harus segera berbenah dengan memprioritaskan keterampilan berpikir kritis dan etis di era AI." },
      { key: "C", text: "Menghafal teori adalah metode belajar terbaik untuk menghadapi era modern." },
      { key: "D", text: "Penggunaan komputer dan gawai di ruang kelas harus dibatasi secara ketat." }
    ],
    answer: "B",
    explanation: "Tesis penulis adalah gagasan sentral yang diperjuangkan: kurikulum pendidikan harus berbenah dan memprioritaskan kemampuan berpikir kritis di era pesatnya AI."
  },
  {
    id: 5,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan kalimat penjelas yang sesuai dengan kalimat utama",
    stimulus: "Kalimat Utama: 'Diversifikasi konsumsi pangan lokal berbasis umbi-umbian memiliki banyak keunggulan strategis bagi ketahanan nasional.'",
    question: "Kalimat penjelas yang paling padu dan relevan untuk mendukung kalimat utama tersebut adalah...",
    options: [
      { key: "A", text: "Beras impor memiliki rasa yang lebih disukai oleh sebagian besar masyarakat kota." },
      { key: "B", text: "Selain memiliki kandungan serat dan indeks glikemik rendah, komoditas singkong dan ubi jalar mampu tumbuh subur di lahan kritis tanpa pupuk kimia berlebih." },
      { key: "C", text: "Harga bahan pokok di pasar tradisional sering mengalami fluktuasi menjelang hari raya." },
      { key: "D", text: "Pemerintah terus memperluas jaringan irigasi persawahan teknis di luar Pulau Jawa." }
    ],
    answer: "B",
    explanation: "Kalimat B menjelaskan secara langsung keunggulan strategis umbi-umbian (gizi serat, indeks glikemik rendah, dan tahan di lahan kritis) yang mendukung kalimat utama."
  },
  {
    id: 6,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menentukan simpulan teks tentang pelestarian batik",
    stimulus: "Batik bukan sekadar selembar kain bermotif hias, melainkan mahakarya adiluhung yang sarat makna filosofis dan identitas jati diri bangsa Indonesia. Pengakuan UNESCO atas batik Indonesia sebagai warisan budaya takbenda semestinya tidak membuat kita berpuas diri. Pasalnya, minat generasi muda untuk mempelajari teknik membatik tulis tradisional semakin menurun drastis, terdesak oleh batik cetak pabrik yang murah.",
    question: "Simpulan yang paling tepat dari isi kutipan teks argumentasi tersebut adalah...",
    options: [
      { key: "A", text: "Batik cetak pabrik harus dilarang peredarannya di seluruh pasar tradisional." },
      { key: "B", text: "Pengakuan UNESCO sudah cukup membuktikan bahwa batik aman dari kepunahan." },
      { key: "C", text: "Pelestarian batik tulis warisan leluhur memerlukan regenerasi dan kepedulian nyata generasi muda agar tidak tergerus zaman." },
      { key: "D", text: "Batik tradisional hanya layak dipakai pada acara-acara kenegaraan resmi." }
    ],
    answer: "C",
    explanation: "Simpulan merangkum tesis pentingnya batik sebagai identitas bangsa dan urgensi regenerasi generasi muda perajin agar warisan adiluhung ini tetap lestari."
  },
  {
    id: 7,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Menyusun kalimat acak menjadi paragraf yang padu",
    stimulus: "Perhatikan kalimat-kalimat acak berikut:\n(1) Akibatnya, ketergantungan berlebihan pada beras membuat ketahanan pangan kita rentan terhadap krisis cuaca ekstrem.\n(2) Padahal, Indonesia dianugerahi keanekaragaman sumber karbohidrat alternatif seperti sagu, jagung, dan sorgum.\n(3) Saat ini, mayoritas pola konsumsi karbohidrat masyarakat Indonesia masih terpaku pada beras.\n(4) Oleh sebab itu, kampanye diversifikasi pangan lokal harus digencarkan secara masif ke seluruh lapisan masyarakat.",
    question: "Urutan kalimat yang tepat agar membentuk paragraf argumentasi yang padu dan logis adalah...",
    options: [
      { key: "A", text: "(3) - (1) - (2) - (4)" },
      { key: "B", text: "(2) - (3) - (1) - (4)" },
      { key: "C", text: "(3) - (2) - (1) - (4)" },
      { key: "D", text: "(4) - (3) - (2) - (1)" }
    ],
    answer: "C",
    explanation: "Urutan logis: (3) Pernyataan kondisi saat ini (terpaku pada beras) -> (2) Fakta pembanding (potensi pangan alternatif) -> (1) Akibat dari kondisi tersebut -> (4) Kesimpulan rekomendasi/persuasif."
  },
  {
    id: 8,
    category: "Teks Berita",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis perbedaan pola penyajian dua teks berita",
    stimulus: "Teks Berita 1:\nGempa bumi bermagnitudo 5,2 mengguncang wilayah pesisir barat Sumatra Barat pada Senin (15/10) dini hari. Badan Penanggulangan Bencana Daerah melaporkan ratusan warga sempat mengungsi ke bukit.\n\nTeks Berita 2:\nDi Kabupaten Agam, Sumatra Barat, ratusan warga berlarian keluar rumah menuju area perbukitan pada Senin (15/10) dini hari. Hal tersebut dipicu oleh guncangan gempa bumi tektonik berkekuatan 5,2 magnitudo.",
    question: "Perbedaan pola penyajian (urutan unsur berita) pada pembuka kedua teks berita tersebut adalah...",
    options: [
      { key: "A", text: "Teks 1 diawali unsur Apa, sedangkan Teks 2 diawali unsur Di mana." },
      { key: "B", text: "Teks 1 diawali unsur Kapan, sedangkan Teks 2 diawali unsur Siapa." },
      { key: "C", text: "Teks 1 diawali unsur Bagaimana, sedangkan Teks 2 diawali unsur Mengapa." },
      { key: "D", text: "Teks 1 diawali unsur Siapa, sedangkan Teks 2 diawali unsur Kapan." }
    ],
    answer: "A",
    explanation: "Teks 1 diawali dengan 'Gempa bumi bermagnitudo 5,2' (Unsur Apa/Peristiwa). Teks 2 diawali dengan 'Di Kabupaten Agam, Sumatra Barat' (Unsur Di mana/Tempat)."
  },
  {
    id: 9,
    category: "Teks Berita",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan informasi utama dalam teks berita",
    stimulus: "Tim robotika siswa madrasah aliyah berhasil menyabet medali emas dalam ajang International Youth Robot Competition (IYRC) yang diselenggarakan di Tokyo, Jepang. Prestasi ini diraih berkat inovasi robot pemadam kebakaran otomatis yang dirancang mandiri menggunakan sensor termal presisi tinggi.",
    question: "Informasi utama yang disampaikan dalam teks berita di atas adalah...",
    options: [
      { key: "A", text: "Penyelenggaraan ajang robotika tahunan di Kota Tokyo, Jepang." },
      { key: "B", text: "Keberhasilan tim robotika siswa madrasah meraih medali emas di kompetisi internasional Tokyo." },
      { key: "C", text: "Cara kerja sensor termal presisi tinggi pada robot masa kini." },
      { key: "D", text: "Tingginya angka kebakaran gedung di berbagai negara berkembang." }
    ],
    answer: "B",
    explanation: "Informasi pokok berita menjawab unsur Apa dan Siapa: Kemenangan tim siswa madrasah meraih medali emas dalam kompetisi robotika internasional di Tokyo."
  },
  {
    id: 10,
    category: "Cerpen",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi fenomena perubahan sikap tokoh",
    stimulus: "Selama bertahun-tahun, Pak Sastro dikenal sebagai pemilik toko kelontong yang sangat kikir dan enggan menyapa tetangga. Namun, sejak ia terbaring di rumah sakit dan para pemuda kampung bergiliran menjaga tokonya tanpa pamrih, matanya basah. Keesokan harinya setelah sembuh, ia mendatangi balai desa sambil membawa gerobak berisi sembako gratis untuk para lansia.",
    question: "Perubahan sikap tokoh Pak Sastro dalam kutipan cerpen tersebut ditunjukkan oleh...",
    options: [
      { key: "A", text: "Semula rajin bekerja berubah menjadi malas setelah sakit." },
      { key: "B", text: "Semula bersikap kikir dan menutup diri berubah menjadi dermawan dan peduli terhadap sesama." },
      { key: "C", text: "Semula ramah kepada tetangga berubah menjadi penyendiri di rumah sakit." },
      { key: "D", text: "Semula menyukai pemuda kampung berubah menjadi curiga terhadap mereka." }
    ],
    answer: "B",
    explanation: "Perubahan sikap tampak jelas dari sosok yang semula kikir dan dingin terhadap tetangga, berubah menjadi dermawan yang membagikan sembako cuma-cuma kepada lansia setelah terharu atas ketulusan warga."
  },
  {
    id: 11,
    category: "Teks Berita",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi kalimat fakta dalam berita",
    stimulus: "Perhatikan kalimat-kalimat berikut:\n(1) Pemerintah Kota meresmikan jembatan layang baru sepanjang 1,2 kilometer pada hari Rabu (12/8).\n(2) Jembatan tersebut diyakini akan mampu memangkas waktu tempuh hingga separuh perjalanan.\n(3) Pembangunan proyek strategis ini menelan anggaran sebesar Rp85 miliar yang bersumber dari APBD.\n(4) Keberadaan jembatan layang ini kemungkinan besar menjadi solusi terbaik mengatasi kemacetan.",
    question: "Kalimat yang merupakan fakta dalam kutipan berita tersebut ditandai dengan nomor...",
    options: [
      { key: "A", text: "(1) dan (2)" },
      { key: "B", text: "(1) dan (3)" },
      { key: "C", text: "(2) dan (4)" },
      { key: "D", text: "(3) dan (4)" }
    ],
    answer: "B",
    explanation: "Kalimat (1) dan (3) adalah fakta objektif dengan data angka dan tanggal pasti. Kalimat (2) ('diyakini') dan (4) ('kemungkinan besar') adalah kalimat opini/dugaan."
  },
  {
    id: 12,
    category: "Teks Berita",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi struktur kepala berita (lead)",
    stimulus: "Sebanyak lima belas hektare lahan gambut di Kecamatan Siak, Riau, terbakar hebat pada Minggu (20/9) sore akibat cuaca panas ekstrem dan tiupan angin kencang. Tim gabungan Manggala Agni dan TNI-Polri segera dikerahkan ke lokasi untuk memadamkan kobaran api.",
    question: "Kutipan teks berita di atas menempati bagian struktur berita, yaitu...",
    options: [
      { key: "A", text: "Judul Berita (Headline)" },
      { key: "B", text: "Kepala Berita (Lead)" },
      { key: "C", text: "Tubuh Berita (Body)" },
      { key: "D", text: "Ekor Berita (Tail)" }
    ],
    answer: "B",
    explanation: "Paragraf pembuka tersebut berfungsi sebagai Kepala Berita (Lead) karena memuat intisari penting peristiwa yang merangkum unsur apa, di mana, kapan, mengapa, dan siapa."
  },
  {
    id: 13,
    category: "Teks Berita",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menentukan simpulan isi berita",
    stimulus: "Dinas Lingkungan Hidup mulai memberlakukan uji emisi berkala bagi seluruh kendaraan bermotor yang melintasi jalan protokol ibu kota. Kendaraan yang tidak lulus uji emisi akan dikenakan sanksi tilang dan disinsentif tarif parkir tertinggi. Kebijakan tegas ini diambil menyusul penurunan kualitas udara kota yang mencapai kategori tidak sehat selama tiga pekan beruntun.",
    question: "Simpulan yang tepat dari isi teks berita tersebut adalah...",
    options: [
      { key: "A", text: "Seluruh kendaraan bermotor dilarang beroperasi di jalan protokol kota." },
      { key: "B", text: "Pemerintah memberlakukan uji emisi wajib bersanksi tegas guna menekan polusi udara perkotaan yang kian memburuk." },
      { key: "C", text: "Tarif parkir dinaikkan untuk menambah pendapatan asli daerah." },
      { key: "D", text: "Masyarakat menolak aturan uji emisi karena dianggap memberatkan." }
    ],
    answer: "B",
    explanation: "Simpulan merangkum peristiwa inti (pemberlakuan uji emisi bersanksi) dan alasan mendasar diterapkannya kebijakan tersebut (mengatasi polusi udara yang memburuk)."
  },
  {
    id: 14,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan ide pokok teks argumentasi",
    stimulus: "Pemberian sarapan bergizi seimbang sebelum memulai aktivitas belajar di sekolah memiliki korelasi erat dengan daya tangkap siswa. Nutrisi seperti glukosa kompleks dan protein membantu otak menjaga fokus dalam menyerap materi pelajaran yang rumit. Sebaliknya, anak yang melewatkan sarapan cenderung cepat lelah, mudah mengantuk, dan sulit berkonsentrasi saat guru menerangkan.",
    question: "Ide pokok paragraf argumentasi di atas adalah...",
    options: [
      { key: "A", text: "Pentingnya glukosa dan protein bagi kesehatan tubuh manusia." },
      { key: "B", text: "Penyebab utama siswa sering mengantuk dan lelah di kelas." },
      { key: "C", text: "Pengaruh positif sarapan bergizi seimbang terhadap daya konsentrasi belajar siswa." },
      { key: "D", text: "Metode penyajian materi pelajaran rumit di sekolah modern." }
    ],
    answer: "C",
    explanation: "Ide pokok paragraf berbicara mengenai hubungan erat dan pengaruh positif sarapan bergizi seimbang terhadap fokus dan daya konsentrasi siswa."
  },
  {
    id: 15,
    category: "Teks Berita",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan isi pokok teks berita",
    stimulus: "Menteri Kelautan dan Perikanan melepasliarkan 50.000 bibit lobster hasil sitaan penggagalan penyelundupan ilegal di perairan Pantai Pangandaran pada Jumat (18/11). Bibit lobster tersebut dikembalikan ke habitat aslinya guna menjaga keberlanjutan plasma nutfah laut Indonesia.",
    question: "Isi pokok berita tersebut adalah...",
    options: [
      { key: "A", text: "Penangkapan penyelundup benih lobster di Pantai Pangandaran." },
      { key: "B", text: "Pelepasliaran 50.000 bibit lobster sitaan di Pantai Pangandaran untuk menjaga kelestarian laut." },
      { key: "C", text: "Kenaikan harga ekspor bibit lobster di pasar mancanegara." },
      { key: "D", text: "Kunjungan kerja Menteri Kelautan ke kawasan pesisir Jawa Barat." }
    ],
    answer: "B",
    explanation: "Isi pokok berita merangkum peristiwa pelepasliaran puluhan ribu bibit lobster sitaan ke alam liar untuk menjaga kelestarian ekosistem laut."
  },
  {
    id: 16,
    category: "Teks Berita",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi unsur mengapa (why)",
    stimulus: "Jalan lintas provinsi di kawasan pegunungan terpaksa ditutup total selama tiga hari sejak Selasa (5/3). Penutupan ini dilakukan karena tebing setinggi dua puluh meter mengalami longsor susulan dan menimbun badan jalan dengan material batu besar yang membahayakan pengendara.",
    question: "Berdasarkan teks berita di atas, unsur 'mengapa' penutupan jalan lintas provinsi dilakukan adalah...",
    options: [
      { key: "A", text: "Karena sedang dilakukan proyek pengaspalan jalan rutin tahunan." },
      { key: "B", text: "Karena adanya aksi unjuk rasa warga yang memblokade akses kendaraan." },
      { key: "C", text: "Karena tebing setinggi 20 meter longsor dan menimbun badan jalan dengan material berbahaya." },
      { key: "D", text: "Karena cuaca berkabut tebal yang menghalangi jarak pandang pengendara." }
    ],
    answer: "C",
    explanation: "Unsur mengapa (why) menerangkan penyebab: tebing setinggi 20 meter mengalami longsor dan menimbun jalan dengan batu membahayakan."
  },
  {
    id: 17,
    category: "Cerpen",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan tema utama cerpen",
    stimulus: "Sejak fajar menyingsing hingga azan magrib berkumandang, Mak Inah tekun memilah pelepah mendong di teras rumahnya yang reyot. Jemarinya yang keriput dan sering tertusuk duri tak pernah berhenti menganyam tikar demi membiayai kuliah anak semata wayangnya di kota, agar kelak sang anak tak bernasib menjadi buruh tani miskin sepertinya.",
    question: "Tema utama kutipan cerpen di atas adalah...",
    options: [
      { key: "A", text: "Pengorbanan dan cinta tulus seorang ibu demi masa depan pendidikan anaknya." },
      { key: "B", text: "Teknik tradisional menganyam tikar mendong di pedesaan." },
      { key: "C", text: "Persaingan usaha industri kerajinan tikar di era modern." },
      { key: "D", text: "Kesenjangan gaya hidup antara masyarakat desa dan kota." }
    ],
    answer: "A",
    explanation: "Tema utama menggambarkan kebesaran kasih sayang, kerja keras, dan pengorbanan seorang ibu (Mak Inah) demi cita-cita pendidikan anaknya."
  },
  {
    id: 18,
    category: "Cerpen",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi watak tokoh berdasarkan tindakan",
    stimulus: "Hujan turun sangat deras ketika bel istirahat berbunyi. Di sudut koridor sekolah, Dimas melihat seorang adik kelas duduk termenung menatap kotak bekalnya yang terjatuh dan tumpah ke lantai becek. Tanpa banyak bicara, Dimas membuka tasnya, mengeluarkan separuh roti isi yang dibawanya dari rumah, lalu menyodorkannya sambil tersenyum hangat, 'Makanlah ini, kita bisa berbagi.'",
    question: "Watak tokoh Dimas dalam kutipan cerita tersebut adalah...",
    options: [
      { key: "A", text: "Pemberani dan percaya diri" },
      { key: "B", text: "Peduli, dermawan, dan berempati tinggi" },
      { key: "C", text: "Sederhana dan pendiam" },
      { key: "D", text: "Disiplin dan bertanggung jawab" }
    ],
    answer: "B",
    explanation: "Tindakan Dimas yang langsung membagikan bekal makanannya kepada anak yang kehilangan makanan menunjukkan sifat empati, kepedulian sosial, dan dermawan."
  },
  {
    id: 19,
    category: "Cerpen",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan amanat dalam kutipan cerpen",
    stimulus: "Saat membereskan meja perpustakaan sore itu, Arya menemukan sebuah amplop cokelat tebal berisikan uang tunai dalam jumlah besar milik bendahara sekolah yang tertinggal. Bisikan godaan untuk mengambil uang itu sempat terlintas di kepalanya demi melunasi seragam sekolahnya. Namun, ia teringat pesan ayahnya bahwa rezeki haram hanya membawa bencana. Tanpa ragu, ia langsung berlari ke ruang kepala sekolah untuk menyerahkan amplop utuh tersebut.",
    question: "Amanat yang dapat dipetik dari kutipan cerpen di atas adalah...",
    options: [
      { key: "A", text: "Jangan pernah meninggalkan barang berharga di tempat umum." },
      { key: "B", text: "Tetaplah menjunjung tinggi kejujuran meskipun sedang terhimpit kesulitan ekonomi." },
      { key: "C", text: "Setiap siswa harus segera melunasi tunggakan uang seragam tepat waktu." },
      { key: "D", text: "Bantulah pekerjaan penjaga perpustakaan saat jam sekolah berakhir." }
    ],
    answer: "B",
    explanation: "Amanat cerita adalah memegang teguh nilai kejujuran dan integritas moral sekalipun berada dalam keadaan sulit dan penuh godaan."
  },
  {
    id: 20,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Menilai kesesuaian gagasan utama tentang ketahanan pangan lokal",
    stimulus: "Ketergantungan bangsa kita pada konsumsi beras sebagai satu-satunya makanan pokok telah menciptakan kerentanan pangan. Padahal, setiap daerah di Indonesia memiliki kekayaan pangan karbohidrat lokal yang sangat adaptif terhadap iklim setempat, seperti sagu di Maluku-Papua, jagung di Nusa Tenggara, serta ubi dan singkong di Jawa. Mengoptimalkan konsumsi pangan lokal bukan hanya memperkokoh ketahanan pangan, melainkan juga memberdayakan petani daerah.",
    question: "Pernyataan yang paling sesuai dengan gagasan utama kutipan teks di atas adalah...",
    options: [
      { key: "A", text: "Beras harus sepenuhnya digantikan oleh ubi kayu di seluruh wilayah Indonesia." },
      { key: "B", text: "Pemanfaatan pangan lokal berbasis potensi daerah krusial untuk mengatasi kerentanan akibat ketergantungan beras." },
      { key: "C", text: "Masyarakat perkotaan menolak mengonsumsi komoditas sagu dan jagung." },
      { key: "D", text: "Petani daerah hanya mampu memproduksi beras berkualitas rendah." }
    ],
    answer: "B",
    explanation: "Gagasan utama teks berpusat pada perlunya memperkuat diversifikasi pangan berbasis potensi pangan lokal setiap daerah untuk menanggulangi ketergantungan pada beras."
  },
  {
    id: 21,
    category: "Teks Berita",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis kelengkapan unsur siapa dalam berita",
    stimulus: "Gubernur didampingi Kepala Dinas Kesehatan dan perwakilan Organisasi Kesehatan Dunia (WHO) meresmikan laboratorium riset genomik pertama di wilayah timur Indonesia. Dalam sambutannya, Ketua Tim Peneliti, Prof. Hendra, menyatakan bahwa fasilitas ini dirancang untuk mendeteksi varian virus baru secara cepat.",
    question: "Pihak-pihak yang menjadi subjek unsur 'siapa' (Who) dalam teks berita tersebut secara lengkap adalah...",
    options: [
      { key: "A", text: "Gubernur dan masyarakat umum di wilayah timur Indonesia." },
      { key: "B", text: "Gubernur, Kepala Dinas Kesehatan, perwakilan WHO, dan Ketua Tim Peneliti (Prof. Hendra)." },
      { key: "C", text: "Pasien penderita virus dan tenaga medis rumah sakit daerah." },
      { key: "D", text: "Petugas laboratorium dan kontraktor pembangunan gedung." }
    ],
    answer: "B",
    explanation: "Unsur 'siapa' merujuk pada seluruh tokoh/aktor yang terlibat dalam teks: Gubernur, Kepala Dinas Kesehatan, perwakilan WHO, dan Prof. Hendra."
  },
  {
    id: 22,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi informasi tentang manfaat vitamin D",
    stimulus: "Sinar matahari pagi merupakan sumber stimulan alami terbaik bagi tubuh manusia untuk memproduksi vitamin D secara mandiri. Vitamin D memegang peranan krusial dalam memfasilitasi penyerapan kalsium dan fosfor di dalam usus, yang sangat esensial untuk menjaga kepadatan tulang serta mencegah osteoporosis. Selain itu, riset imunologi mutakhir membuktikan bahwa kecukupan vitamin D memperkuat respons limfosit T dalam menangkal infeksi virus patogen.",
    question: "Berdasarkan teks di atas, informasi yang tepat mengenai manfaat vitamin D adalah...",
    options: [
      { key: "A", text: "Membantu penyerapan kalsium dan fosfor untuk tulang serta mengoptimalkan sistem imun tubuh." },
      { key: "B", text: "Menurunkan kebutuhan kalsium harian tubuh secara drastis." },
      { key: "C", text: "Mencegah paparan sinar ultraviolet berlebih ke lapisan dermis kulit." },
      { key: "D", text: "Menggantikan peran seluruh nutrisi dan mineral makanan lainnya." }
    ],
    answer: "A",
    explanation: "Teks secara eksplisit menyatakan vitamin D berperan menyerap kalsium & fosfor untuk kepadatan tulang dan menguatkan daya tahan tubuh (imunitas) terhadap infeksi virus."
  },
  {
    id: 23,
    category: "Cerpen Sejarah",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Menganalisis watak tokoh berdasarkan tindakan",
    stimulus: "Ketika desing peluru senapan mesin Belanda menghujani parit pertahanan di tepi Kali Jagir pada November 1945, Danu, pemuda berusia delapan belas tahun itu, tidak gentar sedikit pun. Dengan merayap di atas lumpur berbau anyir dan menahan perih luka gores di lengannya, ia terus merangsek maju untuk mengantarkan surat sandi komando kepada pejuang laskar di gardu depan.",
    question: "Watak tokoh Danu dalam cuplikan cerpen sejarah tersebut adalah...",
    options: [
      { key: "A", text: "Pemberani, tangguh, dan rela berkorban demi perjuangan." },
      { key: "B", text: "Keras kepala dan suka membangkang perintah atasan." },
      { key: "C", text: "Pendendam dan mudah emosi saat menghadapi lawan." },
      { key: "D", text: "Penyendiri dan enggan bekerja sama dengan orang lain." }
    ],
    answer: "A",
    explanation: "Tindakan Danu yang merayap di lumpur di bawah desingan peluru musuh demi mengantarkan sandi komando mencerminkan jiwa pemberani, patriotik, dan rela berkorban."
  },
  {
    id: 24,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis karakteristik teks argumentasi berdasarkan alasan pendukung",
    stimulus: "Pemberlakuan kantong plastik berbayar di pasar swalayan terbukti efektif mereduksi timbulan sampah anorganik. Laporan Kementerian Lingkungan Hidup menunjukkan penurunan penggunaan kantong plastik sekali pakai sebesar 30% pada tahun pertama penerapan regulasi tersebut di sepuluh kota besar. Fakta ini menegaskan bahwa instrumen kebijakan ekonomi mampu mengubah perilaku konsumen ke arah yang lebih ramah lingkungan.",
    question: "Karakteristik teks argumentasi yang menonjol dari kutipan di atas adalah...",
    options: [
      { key: "A", text: "Menyajikan khayalan imajinatif untuk menghibur pembaca." },
      { key: "B", text: "Menjelaskan fakta empiris dan data statistik resmi guna memperkuat kebenaran opini/tesis." },
      { key: "C", text: "Mendeskripsikan keindahan fisik alam secara detail dan puitis." },
      { key: "D", text: "Menuturkan urutan peristiwa fiksi melalui dialog antartokoh." }
    ],
    answer: "B",
    explanation: "Ciri khas utama teks argumentasi adalah pembuktian tesis menggunakan argumen logis yang ditopang data empiris/statistik (penurunan 30% dari laporan resmi KLHK)."
  },
  {
    id: 25,
    category: "Teks Argumentasi",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi alasan logis dalam teks argumentasi",
    stimulus: "Pembangunan jalur pedestrian (trotoar) yang lebar dan teduh di pusat kota harus menjadi prioritas pemerintah daerah. Ruang pejalan kaki yang aman dan nyaman terbukti mampu memotivasi masyarakat untuk beralih dari penggunaan kendaraan pribadi ke transportasi umum. Dengan berkurangnya volume kendaraan pribadi di jalan raya, kemacetan lalu lintas akan terurai secara bertahap dan emisi karbon perkotaan dapat ditekan.",
    question: "Alasan logis mengapa penataan trotoar yang nyaman dapat mengurangi kemacetan kota adalah...",
    options: [
      { key: "A", text: "Karena trotoar dapat dialihfungsikan sebagai jalur sepeda motor saat jam sibuk." },
      { key: "B", text: "Karena fasilitas trotoar yang memadai mendorong warga berjalan kaki menuju halte/stasiun transportasi umum sehingga pemakaian mobil/motor pribadi berkurang." },
      { key: "C", text: "Karena trotoar yang lebar memperindah pemandangan gedung-gedung pencakar langit." },
      { key: "D", text: "Karena pembangunan trotoar memakan separuh badan jalan kendaraan bermotor." }
    ],
    answer: "B",
    explanation: "Hubungan sebab-akibat logisnya: trotoar yang nyaman -> warga terdorong berjalan kaki mengakses transportasi umum -> kendaraan pribadi di jalan berkurang -> kemacetan terurai."
  },
  {
    id: 26,
    category: "Teks Berita",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi unsur apa dan siapa dalam berita",
    stimulus: "Para peneliti muda dari Badan Riset dan Inovasi Nasional (BRIN) berhasil menciptakan prototipe alat penjernih air limbah industri berbasis membran nanokarbon kelapa sawit.",
    question: "Unsur 'apa' (peristiwa) dan 'siapa' (pelaku) dalam kutipan teks berita tersebut secara berurutan adalah...",
    options: [
      { key: "A", text: "Penciptaan membran nanokarbon dan para pemilik industri kelapa sawit." },
      { key: "B", text: "Penciptaan prototipe alat penjernih air limbah dan para peneliti muda BRIN." },
      { key: "C", text: "Pencemaran air limbah industri dan masyarakat sekitar pabrik." },
      { key: "D", text: "Pemberian penghargaan inovasi dan jajaran pejabat kementerian." }
    ],
    answer: "B",
    explanation: "Unsur apa = penciptaan prototipe penjernih air limbah berbahan membran nanokarbon; unsur siapa = para peneliti muda dari BRIN."
  },
  {
    id: 27,
    category: "Teks Berita",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Menganalisis penggunaan bahasa faktual dan lugas",
    stimulus: "Bahasa dalam teks berita harus bersifat faktual, denotatif (makna lugas/sebenarnya), serta menghindari penggunaan majas atau kata sifat yang mengandung emosi subjektif berlebihan.",
    question: "Di antara kalimat-kalimat berikut, manakah kalimat yang memenuhi kaidah bahasa berita paling faktual dan lugas?",
    options: [
      { key: "A", text: "Si jago merah dengan beringas melalap puluhan rumah tak berdaya dalam sekejap mata." },
      { key: "B", text: "Kebakaran menghanguskan 24 unit rumah petak di permukiman padat penduduk RT 04/RW 02 pada pukul 03.15 WIB." },
      { key: "C", text: "Tragedi memilukan kembali menyayat hati kita semua di pagi yang dingin itu." },
      { key: "D", text: "Kobaran api menari-nari di udara menyisakan tangisan pilu para korban." }
    ],
    answer: "B",
    explanation: "Kalimat B menggunakan bahasa lugas, denotatif, dan mencantumkan data terukur (24 unit rumah, lokasi spesifik, jam 03.15 WIB) tanpa kiasan sastra/majas seperti 'si jago merah' atau 'menyayat hati'."
  },
  {
    id: 28,
    category: "Cerpen",
    type: "PG",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Menganalisis watak tokoh berdasarkan perilakunya",
    stimulus: "Meskipun telah meraih gelar dokter spesialis terbaik di ibu kota, dr. Farhan selalu menyempatkan diri pulang ke desanya setiap akhir pekan. Di sana, ia menggelar pengobatan gratis di serambi musala tua. Ketika seorang warga hendak mencium tangannya tanda terima kasih, dr. Farhan segera menarik tangannya dengan lembut sambil berkata santun, 'Jangan, Pak. Saya hanya perantara, kesembuhan datangnya murni dari Allah.'",
    question: "Watak tokoh dr. Farhan berdasarkan perilakunya dalam kutipan cerpen di atas adalah...",
    options: [
      { key: "A", text: "Ambisius dan pencari pujian" },
      { key: "B", text: "Rendah hati, santun, dan berbakti kepada masyarakat" },
      { key: "C", text: "Tertutup dan pemalu" },
      { key: "D", text: "Acuh tak acuh terhadap status sosialnya" }
    ],
    answer: "B",
    explanation: "Sikap dr. Farhan yang melayani warga desa secara cuma-cuma dan menolak diagung-agungkan menunjukkan sifat rendah hati (*tawadhu*), berbudi luhur, dan mengabdi."
  },
  {
    id: 29,
    category: "Teks Argumentasi",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Mengidentifikasi gagasan utama dan informasi pendukung tentang mangrove",
    stimulus: "Hutan mangrove memiliki peran vital sebagai benteng pertahanan alami di wilayah pesisir nusantara. Akar tunjang bakau yang rapat dan kokoh mampu meredam energi gelombang pasang tsunami serta mencegah abrasi pantai akibat gerusan ombak laut. Tidak hanya itu, ekosistem mangrove diyakini sebagai salah satu penyerap karbon biru (blue carbon) paling efektif di dunia, dengan daya serap karbon hingga lima kali lebih besar dibandingkan hutan tropis daratan. Hutan mangrove juga menjadi tempat pemijahan dan habitat pembibitan alami aneka biota laut seperti ikan, udang, dan kepiting bakau.",
    question: "Berdasarkan kutipan teks di atas, pilihlah pernyataan-pernyataan yang BENAR mengenai gagasan utama dan informasi pendukung tentang mangrove! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Gagasan utama paragraf adalah peran vital hutan mangrove sebagai benteng pertahanan alami di pesisir nusantara." },
      { key: "B", text: "Akar tunjang mangrove mampu meredam energi gelombang laut dan mencegah terjadinya abrasi pantai." },
      { key: "C", text: "Daya serap karbon hutan mangrove lima kali lebih rendah jika dibandingkan dengan vegetasi hutan tropis daratan." },
      { key: "D", text: "Ekosistem hutan mangrove berfungsi sebagai habitat pemijahan dan pembibitan aneka biota laut seperti ikan dan kepiting." }
    ],
    answer: ["A", "B", "D"],
    explanation: "Pernyataan A, B, dan D tepat sesuai isi teks. Pernyataan C salah karena teks menyebut daya serap karbon mangrove lima kali lebih besar (bukan lebih rendah) dibanding hutan daratan."
  },
  {
    id: 30,
    category: "Teks Argumentasi",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menentukan gagasan pendukung tentang perubahan iklim",
    stimulus: "Dampak perubahan iklim global kini bukan lagi sekadar ancaman masa depan, melainkan kenyataan pahit yang sedang kita hadapi bersama. Anomali cuaca yang ekstrem memicu kekeringan berkepanjangan di sektor pertanian yang berdampak pada gagal panen massal. Di sisi lain, peningkatan suhu laut menyebabkan pemutihan terumbu karang (coral bleaching) serta mencairnya gletser kutub yang memicu kenaikan permukaan air laut.",
    question: "Manakah pernyataan di bawah ini yang merupakan gagasan pendukung yang relevan tentang dampak perubahan iklim sesuai teks? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Kekeringan ekstrem memicu gagal panen massal di sektor pertanian akibat anomali cuaca." },
      { key: "B", text: "Peningkatan suhu laut mengakibatkan pemutihan terumbu karang (coral bleaching)." },
      { key: "C", text: "Kenaikan permukaan air laut dipicu oleh mencairnya gletser di wilayah kutub." },
      { key: "D", text: "Perubahan iklim hanya berdampak pada negara-negara di kawasan kutub utara saja." }
    ],
    answer: ["A", "B", "C"],
    explanation: "Pernyataan A, B, dan C didukung secara eksplisit oleh teks sebagai bukti konkret dampak perubahan iklim. Pernyataan D salah."
  },
  {
    id: 31,
    category: "Cerpen",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis relevansi isi cerita dengan kehidupan sehari-hari",
    stimulus: "Pak Karto tetap tersenyum ramah meski seharian mangkal di perempatan jalan dan becaknya hanya ditumpangi satu pelanggan. Ia tidak pernah mematok tarif tinggi kepada para pedagang sayur yang menjadi penumpangnya. Ketika sang istri menyajikan sepiring singkong rebus di rumah kontrakan mereka, ia berucap khusyuk, 'Alhamdulillah, rezeki halal hari ini cukup untuk kita berdua. Jangan mengeluh, Bu, kejujuran jauh lebih berharga daripada timbunan harta.'",
    question: "Nilai-nilai moral dalam kutipan cerpen di atas yang sangat relevan untuk diteladani dalam kehidupan sehari-hari adalah... (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Selalu bersyukur atas berapapun rezeki halal yang diperoleh tanpa mengeluh." },
      { key: "B", text: "Menjaga kejujuran dan integritas dalam mencari nafkah keluarga." },
      { key: "C", text: "Memanfaatkan kesulitan orang lain untuk meraup keuntungan pribadi sebanyak-banyaknya." },
      { key: "D", text: "Tetap bersikap ramah dan menjaga keharmonisan rumah tangga dalam kesederhanaan." }
    ],
    answer: ["A", "B", "D"],
    explanation: "Nilai luhur yang relevan adalah rasa syukur (A), integritas mencari nafkah halal (B), dan sikap ramah serta keharmonisan dalam kesederhanaan (D). Pilihan C bertentangan dengan amanat cerita."
  },
  {
    id: 32,
    category: "Cerpen",
    type: "PGK",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi bagian cerita yang menggambarkan watak rendah hati",
    stimulus: "Perhatikan cuplikan dialog dan narasi berikut:\n(1) 'Bukan karena kepintaran saya proyek jembatan desa ini berhasil, melainkan kerja keras seluruh warga yang bergotong royong,' ucap insinyur muda itu di depan kepala desa.\n(2) Saat diberi amplop tanda terima kasih dari dana swadaya warga, ia dengan sopan menolaknya dan meminta dana itu dibelikan semen tambahan.\n(3) Ia sering memamerkan piagam penghargaan dari universitas luar negeri di media sosial pribadinya.\n(4) Ia duduk bersila di atas tikar pandan bersama warga desa sambil menikmati teh hangat tanpa merasa risi.",
    question: "Bagian nomor berapakah yang secara tepat menggambarkan watak tokoh yang rendah hati? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Kutipan nomor (1)" },
      { key: "B", text: "Kutipan nomor (2)" },
      { key: "C", text: "Kutipan nomor (3)" },
      { key: "D", text: "Kutipan nomor (4)" }
    ],
    answer: ["A", "B", "D"],
    explanation: "Nomor (1), (2), dan (4) mencerminkan sifat rendah hati (mengakui peran orang lain, menolak imbalan untuk kepentingan umum, bersahaja membaur dengan warga). Nomor (3) mencerminkan sifat menyombongkan diri."
  },
  {
    id: 33,
    category: "Teks Argumentasi",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Mengidentifikasi pernyataan argumentasi dalam teks",
    stimulus: "Pendidikan vokasi harus diperkuat untuk menjawab tingginya angka pengangguran usia muda. Data BPS menunjukkan bahwa 32% lulusan belum memiliki keterampilan yang sesuai dengan kebutuhan dunia industri. Kurikulum yang terlalu teoritis tanpa diimbangi praktik lapangan menyebabkan lulusan gagap menghadapi teknologi industri modern. Oleh karena itu, kolaborasi langsung antara sekolah vokasi dan dunia industri adalah langkah imperatif yang mendesak diterapkan.",
    question: "Manakah di antara kalimat berikut yang tergolong sebagai kalimat argumen (alasan/bukti logis yang mendukung tesis)? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Data BPS menunjukkan bahwa 32% lulusan belum memiliki keterampilan yang sesuai dengan kebutuhan industri." },
      { key: "B", text: "Kurikulum yang terlalu teoritis tanpa praktik kerja menyebabkan lulusan gagap teknologi industri modern." },
      { key: "C", text: "Pendidikan vokasi harus diperkuat untuk menjawab tingginya angka pengangguran muda." },
      { key: "D", text: "Sekolah vokasi adalah satu-satunya institusi pendidikan formal di Indonesia." }
    ],
    answer: ["A", "B"],
    explanation: "Kalimat A (data statistik) dan B (analisis kausal kurikulum teoritis) merupakan argumen pendukung. Kalimat C adalah tesis/pendapat awal, sedangkan D adalah pernyataan faktual yang keliru."
  },
  {
    id: 34,
    category: "Teks Argumentasi",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Mengidentifikasi pendapat utama penulis tentang perubahan iklim",
    stimulus: "Krisis iklim bukan hanya urusan negosiasi diplomatik para pemimpin di konferensi global, melainkan tanggung jawab moral kolektif setiap individu. Mengurangi penggunaan kendaraan bermotor pribadi dan meminimalkan sampah rumah tangga adalah aksi nyata yang dapat dilakukan oleh setiap keluarga. Tanpa adanya kesadaran akar rumput untuk mengubah gaya hidup konsumtif, target penurunan emisi karbon dunia mustahil tercapai.",
    question: "Pilihlah poin-poin yang mencerminkan pendapat atau pandangan utama penulis dalam teks di atas! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Krisis iklim merupakan tanggung jawab moral bersama setiap individu di tingkat akar rumput." },
      { key: "B", text: "Aksi nyata mitigasi iklim dapat dimulai dari lingkup keluarga seperti membatasi kendaraan pribadi dan sampah." },
      { key: "C", text: "Perubahan gaya hidup masyarakat sangat penting untuk mencapai target penurunan emisi global." },
      { key: "D", text: "Masyarakat umum tidak perlu peduli karena urusan iklim sepenuhnya beban para diplomat." }
    ],
    answer: ["A", "B", "C"],
    explanation: "Pernyataan A, B, dan C merefleksikan pendapat inti penulis mengenai pentingnya aksi individu dan keluarga dalam mengatasi krisis iklim. Pernyataan D bertolak belakang dengan isi teks."
  },
  {
    id: 35,
    category: "Teks Berita",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Mengidentifikasi informasi aktual dan akurat dalam berita",
    stimulus: "Kementerian Perhubungan mengumumkan bahwa Kereta Cepat Whoosh telah mengangkut lebih dari 5 juta penumpang sejak resmi beroperasi secara komersial pada Oktober 2023 hingga September 2024. Tingkat keterisian kursi (okupansi) rata-rata mencapai 80% pada hari kerja dan melonjak hingga 98% saat akhir pekan. Pihak operator juga mencatat ketepatan waktu keberangkatan dan kedatangan kereta mencapai 99,6%.",
    question: "Pilihlah informasi yang tergolong aktual dan akurat berdasarkan fakta data angka pada kutipan berita tersebut! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Kereta Cepat Whoosh telah mengangkut lebih dari 5 juta penumpang dalam kurun waktu satu tahun pengoperasian." },
      { key: "B", text: "Tingkat okupansi kursi rata-rata mencapai 80% pada hari kerja dan mencapai 98% pada akhir pekan." },
      { key: "C", text: "Ketepatan waktu perjalanan kereta cepat Whoosh tercatat mencapai 99,6%." },
      { key: "D", text: "Seluruh tiket kereta cepat Whoosh selalu dibagikan secara gratis kepada seluruh warga Jawa Barat." }
    ],
    answer: ["A", "B", "C"],
    explanation: "Pernyataan A, B, dan C memuat data angka faktual dan akurat yang tercantum dalam teks berita resmi Kemenhub. Pernyataan D salah."
  },
  {
    id: 36,
    category: "Cerpen Sejarah",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis konflik batin tokoh dalam cerita sejarah",
    stimulus: "Surat panggilan darurat dari markas komando gerilya telah terselip di saku baju Sersan Wahyu. Fajar ini pasukannya harus segera menyusup ke wilayah perbukitan Ambarawa. Namun, di pembaringan bilik bambu, istrinya terbaring lemah diterpa demam tinggi sambil mendekap bayi mereka yang baru berusia tiga hari. Hatinya terbelah antara naluri melindungi anak istri tercinta dan panggilan suci mempertahankan kemerdekaan republik dari cengkeraman serdadu Sekutu.",
    question: "Pilihlah pernyataan yang menggambarkan analisis konflik batin tokoh Sersan Wahyu dalam kutipan cerpen sejarah di atas! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Dilema emosional antara kewajiban membela negara dan tanggung jawab menjaga istri serta bayinya yang sedang sakit." },
      { key: "B", text: "Pergulatan batin memilih antara cinta kasih keluarga dan kesetiaan pada janji patriotik prajurit gerilya." },
      { key: "C", text: "Pertengkaran fisik antara Sersan Wahyu dan komandan pasukannya di pos markas komando." },
      { key: "D", text: "Tekanan psikologis menghadapi situasi genting di mana keselamatan tanah air berbenturan dengan kondisi keluarga rapuh." }
    ],
    answer: ["A", "B", "D"],
    explanation: "Pilihan A, B, dan D menganalisis konflik batin (psikologis internal tokoh) yang terbelah antara keluarga dan tugas bangsa. Pilihan C salah karena tidak ada pertengkaran fisik antarprajurit."
  },
  {
    id: 37,
    category: "Cerpen Sejarah",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Mengidentifikasi nilai sejarah dalam kutipan cerpen",
    stimulus: "Di bawah temaram lampu teplok di pedalaman desa Karanganyar, para pemuda desa dari berbagai suku bangsa duduk melingkar. Ada pemuda Jawa, Sunda, Madura, dan Minang. Mereka tidak memedulikan perbedaan logat bahasa daerah masing-masing saat menyanyikan lagu Indonesia Raya dengan suara bergetar. Malam itu, di hadapan bendera merah putih yang dijahit tangan oleh para ibu desa, mereka bersumpah sehidup semati mengusir penjajah hingga titik darah penghabisan.",
    question: "Nilai-nilai sejarah yang terkandung dalam kutipan cerpen sejarah tersebut adalah... (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Nilai persatuan dan kesatuan bangsa tanpa membedakan latar belakang suku bangsa." },
      { key: "B", text: "Nilai patriotisme dan cinta tanah air yang mendalam terhadap kemerdekaan Republik Indonesia." },
      { key: "C", text: "Nilai primordialisme sempit yang mengutamakan kepentingan suku sendiri di atas kepentingan nasional." },
      { key: "D", text: "Nilai kerelaan berkorban jiwa raga demi kedaulatan bangsa dari penjajahan." }
    ],
    answer: ["A", "B", "D"],
    explanation: "Kutipan sarat akan nilai persatuan lintas suku (A), patriotisme cinta tanah air (B), dan rela berkorban (D). Nilai primordialisme sempit (C) bertentangan dengan isi cerita."
  },
  {
    id: 38,
    category: "Cerpen Sejarah",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis penggunaan majas dalam kutipan cerpen",
    stimulus: "Perhatikan kalimat-kalimat kutipan cerpen berikut:\n(1) Raungan peluru meriam musuh membelah kebisuan malam yang mencekam di tepi benteng.\n(2) Kapten Sudirman adalah benteng karang tempat para prajurit muda bertumpu dan berlindung.\n(3) Pasukan bergerak maju dengan membawa persenjataan senapan laras panjang pada pukul lima pagi.\n(4) Semangat membara para pejuang berkobar laksana lautan api yang tak mampu dipadamkan oleh badai.",
    question: "Kalimat manakah yang memanfaatkan gaya bahasa (majas) secara puitis untuk membangun suasana cerita? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Kalimat (1) yang memuat majas personifikasi ('raungan peluru membelah kebisuan')." },
      { key: "B", text: "Kalimat (2) yang memuat majas metafora ('adalah benteng karang tempat prajurit bertumpu')." },
      { key: "C", text: "Kalimat (3) yang mendeskripsikan waktu dan persenjataan secara lugas." },
      { key: "D", text: "Kalimat (4) yang memuat majas simile / asosiasi perumpamaan ('laksana lautan api')." }
    ],
    answer: ["A", "B", "D"],
    explanation: "Kalimat 1 (personifikasi), kalimat 2 (metafora), dan kalimat 4 (simile/asosiasi) adalah kalimat bermajas. Kalimat 3 adalah kalimat denotatif lugas tanpa majas."
  },
  {
    id: 39,
    category: "Cerpen Sejarah",
    type: "PGK",
    level: "C3 (Aplikasi)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi latar tempat, waktu, dan suasana",
    stimulus: "Gerimis tipis membasahi peron Stasiun Tugu Yogyakarta pada dini hari menjelang subuh bulan Desember 1948. Lampu stasiun padam total untuk menyamarkan kedatangan kereta luar biasa pengangkut rombongan kabinet. Di kejauhan, sayup-sayup terdengar deru mesin pesawat Mustang musuh melintasi langit kelam, menciptakan ketegangan yang membuat setiap pejuang menggenggam erat gagang granat di pinggangnya.",
    question: "Identifikasi latar (setting) yang akurat berdasarkan kutipan cerpen di atas adalah... (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Latar tempat: Peron Stasiun Tugu Yogyakarta." },
      { key: "B", text: "Latar waktu: Dini hari menjelang subuh, Desember 1948." },
      { key: "C", text: "Latar suasana: Riang gembira dan penuh gelak tawa perayaan kemenangan." },
      { key: "D", text: "Latar suasana: Tegang, genting, dan waspada di tengah ancaman serangan udara musuh." }
    ],
    answer: ["A", "B", "D"],
    explanation: "Latar tempat Stasiun Tugu Yogyakarta (A), waktu dini hari Desember 1948 (B), dan suasana mencekam/tegang di tengah ancaman pesawat tempur musuh (D). Pilihan C keliru."
  },
  {
    id: 40,
    category: "Teks Argumentasi",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Mengidentifikasi informasi dan pendapat tentang kearifan lokal dalam ketahanan pangan",
    stimulus: "Kearifan lokal masyarakat adat nusantara telah terbukti mampu menjaga ketahanan pangan keluarga selama ratusan tahun tanpa bergantung pada pasokan pasar modern. Tradisi lumbung padi tradisional 'Leuit' pada masyarakat Baduy dan Kasepuhan Ciptagelar, misalnya, mampu menyimpan gabah kering hingga puluhan tahun tanpa membusuk berkat sirkulasi udara dan konstruksi kayu yang cerdas. Demikian pula pola tanam tumpang sari 'Subak' di Bali yang mengintegrasikan padi dengan palawija guna mencegah ledakan hama dan menjaga kesuburan tanah. Revitalisasi kearifan lokal ini sangat relevan untuk diadopsi dalam kebijakan ketahanan pangan nasional di era krisis iklim saat ini.",
    question: "Pernyataan manakah yang sesuai dengan informasi dan pendapat penulis mengenai kearifan lokal dalam ketahanan pangan? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Lumbung tradisional 'Leuit' merupakan bukti kearifan lokal dalam mengawetkan dan menyimpan cadangan pangan untuk jangka panjang." },
      { key: "B", text: "Sistem tanam tumpang sari pada tradisi Subak membantu menjaga kesuburan tanah dan memutus siklus hama pertanian." },
      { key: "C", text: "Kearifan lokal pertanian adat sudah usang dan sama sekali tidak relevan diterapkan dalam dunia modern." },
      { key: "D", text: "Revitalisasi kearifan lokal pangan bernilai strategis sebagai solusi berkelanjutan menghadapi ancaman krisis iklim." }
    ],
    answer: ["A", "B", "D"],
    explanation: "Pernyataan A, B, dan D tepat dan selaras dengan opini serta paparan faktual penulis dalam teks. Pernyataan C bertolak belakang dengan gagasan teks."
  }
];

// ==========================================
// DATA KISI-KISI & SOAL BAHASA INGGRIS KELAS XI (PAS MAN 2 GRESIK 2026-2027)
// Units: Unit 1 Digital Literacies | Unit 2 Love Your Environment | Unit 3 Healthy Life for a Healthy Future

const INGGRIS_SUMMARY = {
  title: "Ringkasan Kilat Bahasa Inggris Kelas XI (PAS MAN 2 Gresik)",
  sections: [
    {
      category: "Unit 1: Digital Literacies and My Identities",
      points: [
        "**Digital Footprints (Jejak Digital)**:",
        "  • **Active Digital Footprint**: Jejak data yang sengaja ditinggalkan pengguna di dunia maya, seperti mengunggah foto/video, menulis komentar, memperbarui status, dan mengisi formulir online.",
        "  • **Passive Digital Footprint**: Jejak data yang terekam secara otomatis tanpa tindakan aktif atau tanpa disadari pengguna, seperti alamat IP (*IP address*), riwayat penelusuran (*browsing history*), kuki web (*cookies*), dan data geolokasi perangkat.",
        "  • **Dampak terhadap Citra Diri (*Self-Image & Personal Branding*)**: Unggahan di masa lalu dapat diakses kembali oleh universitas atau calon perekrut kerja. Perilaku digital yang ceroboh dapat merusak reputasi jangka panjang.",
        "**Unverified Information & Hoax Detection**:",
        "  • Ciri informasi belum terverifikasi: Judul provokatif/sensasional (huruf kapital berlebih, tanda seru ganda), tidak mencantumkan nama penulis atau lembaga kredibel, mendesak pembaca membagikan segera (*'Sebarkan sebelum dihapus!'*), serta tautan sumber yang mencurigakan.",
        "  • Tindakan tepat: Lakukan *fact-checking* melalui situs resmi/rujukan terpercaya dan jangan menyebarkan informasi sebelum diverifikasi kebenarannya.",
        "**Grammar & Language Features**:",
        "  • **Connectors for Sequencing**: Kata hubung urutan kronologis/prosedur (*First, Second, Then, Next, After that, Finally*) untuk menyusun panduan keamanan privasi atau tahapan kerja secara logis.",
        "  • **Subject Questions**: Kalimat tanya yang menanyakan **pelaku / subjek** kalimat (*Who posted this? What caused the error? Which app consumed the most data?*). Rumus: **Question Word + Main Verb + Object/Complement** (TIDAK memakai kata bantu *did/do/does* pada kalimat lampau/present sederhana). Bandingkan dengan Object Question (*Who did you call?*).",
        "  • **Adjective Clauses (Relative Pronouns)**: Menggabungkan dua kalimat penjelas. Gunakan **who** (orang/subjek), **whom** (orang/objek), **whose** (kepemilikan), **which** (benda/hewan), dan **that** (orang/benda)."
      ]
    },
    {
      category: "Unit 2: Love Your Environment",
      points: [
        "**Pengelolaan Sampah & Kelestarian Lingkungan**:",
        "  • **Sampah Plastik**: Membutuhkan ratusan tahun untuk terurai. Plastik di laut terfragmentasi menjadi **mikroplastik** yang tertelan biota laut (zooplankton, ikan) dan akhirnya terakumulasi dalam rantai makanan manusia.",
        "  • **Sampah Kertas**: Pengurangan sampah kertas di sekolah dapat dilakukan dengan pemanfaatan kertas bekas (sisi belakang kosong sebagai kertas buram), beralih ke ujian digital, serta bank sampah kertas.",
        "  • **Pencegahan Sampah Sekali Pakai (*Single-Use Plastics*)**: Membawa tumbler dan wadah makan sendiri (*bring your own bottle/container*), menyediakan dispenser air minum isi ulang, dan menghindari sedotan plastik.",
        "**Literasi Numerasi & Analisis Data Lingkungan**:",
        "  • Membaca tabel timbulan sampah: Mengidentifikasi penyumbang sampah terbesar (*highest volume*), menghitung persentase ($(\\text{bagian} / \\text{total}) \\times 100\\%$), serta mengevaluasi efektivitas biaya program pengurangan sampah.",
        "  • Menentukan hubungan antardata: Korelasi negatif (misal: makin sedikit botol sekali pakai yang dikonsumsi per siswa, makin tinggi kepedulian memilah sampah).",
        "**Language Functions (Expressing Opinions & Counterarguments)**:",
        "  • **Stating Facts vs Opinions**: Fakta (*facts*) berbasis data objektif yang terbukti terukur; opini (*opinions*) memuat kata sifat subjektif (*best, stylish, should, undoubtedly*).",
        "  • **Expressing Disagreement**: *I disagree with that idea, I am afraid I have to disagree, I see your point but..., I don't think that is the best approach*.",
        "  • **Evaluating Counterarguments**: Menimbang sisi positif dan negatif dari suatu kebijakan (misal dampak larangan plastik total terhadap UMKM, atau kesiapan gawai siswa dalam program *paperless*)."
      ]
    },
    {
      category: "Unit 3: Healthy Life for a Healthy Future",
      points: [
        "**Teks Eksposisi Analitis (*Analytical Exposition Text*)**:",
        "  • **Social Function / Purpose**: Meyakinkan pembaca bahwa topik/isu yang dibahas adalah hal penting dan pandangan penulis didukung oleh argumen logis (*to persuade the reader that an issue is important and that the writer's thesis is well-supported*).",
        "  • **Generic Structure**:",
        "    1. **Thesis**: Memperkenalkan topik dan menyatakan sudut pandang/posisi penulis secara jelas.",
        "    2. **Arguments**: Rangkaian alasan, bukti empiris, data statistik, atau pendapat ahli yang memperkuat tesis.",
        "    3. **Reiteration / Conclusion**: Menegaskan kembali tesis/posisi penulis atau merangkum kesimpulan akhir.",
        "  • **Language Features**: Simple present tense, konjungsi kausatif (*because, consequently, therefore*), kata emotif/evaluatif (*essential, detrimental, crucial*).",
        "**Healthy Lifestyle Habits & Evidence Evaluation**:",
        "  • **Minuman Manis (*Sugary Beverages*) vs Kualitas Tidur**: Asupan gula tinggi dan kafein berkorelasi negatif dengan durasi tidur lelap (*inverse relationship*).",
        "  • **Paparan Layar (*Screen Time & Blue Light*)**: Cahaya biru dari gawai di malam hari menekan produksi hormon melatonin, menyebabkan insomnia dan penurunan konsentrasi belajar.",
        "  • **Kekuatan Bukti (*Evaluating Evidential Strength*)**: Riset klinis dengan sampel besar dan metode ilmiah jauh lebih kuat dan objektif dibandingkan klaim anekdotal/pengalaman pribadi."
      ]
    }
  ]
};

const INGGRIS_QUESTIONS = [
  {
    id: 1,
    category: "Unit 2: Love Your Environment",
    type: "True/False",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Membandingkan dua data dalam tabel dan menilai kesimpulan yang tidak didukung data",
    stimulus: "A school environmental audit team recorded the monthly volume of plastic waste collected from four distinct zones on campus:\n\n| Zone | Location | Monthly Plastic Waste (kg) |\n| :--- | :--- | :---: |\n| A | School Canteen | 45 |\n| B | Classrooms (Grades 10-12) | 25 |\n| C | Teachers' Lounge | 15 |\n| D | School Courtyard & Field | 35 |\n\nStatement: Based on the table, it can be concluded that teachers generate more plastic waste per person than students because teachers purchase more bottled drinks in the teachers' lounge.",
    question: "State whether the statement is TRUE or FALSE based on the data provided.",
    options: [
      { key: "True", text: "True" },
      { key: "False", text: "False" }
    ],
    answer: "False",
    explanation: "The conclusion is FALSE. The table shows the Teachers' Lounge produced only 15 kg of plastic waste, which is less than the Classrooms (25 kg). Furthermore, the table provides aggregate zone weights, not per-person rates or individual purchasing motives, making the conclusion unsupported by the data."
  },
  {
    id: 2,
    category: "Unit 2: Love Your Environment",
    type: "True/False",
    level: "Understanding (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Membaca tabel untuk menemukan nilai terbesar",
    stimulus: "The table below illustrates the total mass of recyclable plastic collected by five eleventh-grade classes during a two-week environmental competition:\n\n| Class | Recyclable Plastic (kg) |\n| :--- | :---: |\n| 11-A | 32 |\n| 11-B | 48 |\n| 11-C | 29 |\n| 11-D | 55 |\n| 11-E | 41 |\n\nStatement: Class 11-D collected the largest amount of recyclable plastic waste among all competing classes.",
    question: "State whether the statement is TRUE or FALSE based on the table.",
    options: [
      { key: "True", text: "True" },
      { key: "False", text: "False" }
    ],
    answer: "True",
    explanation: "The statement is TRUE. Looking directly at the figures in the table: 11-D collected 55 kg, which is higher than 11-B (48 kg), 11-E (41 kg), 11-A (32 kg), and 11-C (29 kg)."
  },
  {
    id: 3,
    category: "Unit 2: Love Your Environment",
    type: "True/False",
    level: "Applying (Sulit)",
    kategori_kisi: "Sulit",
    indikator: "Menghitung persentase sederhana dari data dan membandingkannya dengan pernyataan",
    stimulus: "During a waste characterization survey at MAN 2 Gresik, a total of 200 kg of daily waste was collected and sorted into four categories:\n• Organic waste: 80 kg\n• Plastic packaging: 70 kg\n• Paper and cardboard: 30 kg\n• Glass and metal: 20 kg\n\nStatement: Plastic packaging constitutes more than 40% of the total daily waste collected at the school.",
    question: "State whether the statement is TRUE or FALSE.",
    options: [
      { key: "True", text: "True" },
      { key: "False", text: "False" }
    ],
    answer: "False",
    explanation: "The statement is FALSE. The percentage of plastic packaging is (70 kg / 200 kg) × 100% = 35%. Since 35% is less than 40%, the claim that it constitutes more than 40% is incorrect."
  },
  {
    id: 4,
    category: "Unit 2: Love Your Environment",
    type: "True/False",
    level: "Applying (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menjumlahkan data tabel untuk menilai pernyataan tentang total",
    stimulus: "The following table records the weekly collection of discarded paper drink cartons in the school library recycle bin over a four-week trial:\n\n| Week | Cartons Collected |\n| :--- | :---: |\n| Week 1 | 120 |\n| Week 2 | 145 |\n| Week 3 | 135 |\n| Week 4 | 110 |\n\nStatement: The total number of paper drink cartons collected over the entire four-week period is 510 cartons.",
    question: "State whether the statement is TRUE or FALSE.",
    options: [
      { key: "True", text: "True" },
      { key: "False", text: "False" }
    ],
    answer: "True",
    explanation: "The statement is TRUE. Summing the weekly data: 120 + 145 + 135 + 110 = 510 cartons."
  },
  {
    id: 5,
    category: "Unit 2: Love Your Environment",
    type: "True/False",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan kecenderungan dan hubungan antardata (jumlah botol per siswa dan kebiasaan memilah sampah)",
    stimulus: "A school green-club survey examined 4 student sample groups regarding daily disposable bottle usage and regular waste-sorting habits:\n\n| Group | Average Disposable Bottles/Day per Student | Regular Waste Sorting Habit (%) |\n| :--- | :---: | :---: |\n| Group A | 1 bottle | 85% |\n| Group B | 2 bottles | 65% |\n| Group C | 3 bottles | 40% |\n| Group D | 4 bottles | 20% |\n\nStatement: The data demonstrates an inverse relationship: students who use fewer disposable plastic bottles per day tend to show a significantly higher compliance in sorting their waste.",
    question: "State whether the statement is TRUE or FALSE based on the observed trend.",
    options: [
      { key: "True", text: "True" },
      { key: "False", text: "False" }
    ],
    answer: "True",
    explanation: "The statement is TRUE. As bottle usage per student decreases (4 → 3 → 2 → 1), the percentage of regular waste sorting increases consistently (20% → 40% → 65% → 85%). This indicates a clear inverse trend between bottle waste generation and sorting awareness."
  },
  {
    id: 6,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "True/False",
    level: "Understanding (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Membaca tabel penggunaan media sosial untuk menemukan nilai terbesar",
    stimulus: "A survey investigated the average daily active duration spent on various social media platforms by eleventh-grade high school students:\n\n| Platform | Average Daily Screen Time (minutes) |\n| :--- | :---: |\n| Instagram | 95 |\n| TikTok | 130 |\n| YouTube | 80 |\n| X (Twitter) | 35 |\n| WhatsApp | 60 |\n\nStatement: TikTok is the social media platform with the highest average daily screen time among the surveyed students.",
    question: "State whether the statement is TRUE or FALSE.",
    options: [
      { key: "True", text: "True" },
      { key: "False", text: "False" }
    ],
    answer: "True",
    explanation: "The statement is TRUE. The highest value in the table is TikTok with 130 minutes per day, compared to Instagram (95 mins), YouTube (80 mins), WhatsApp (60 mins), and X (35 mins)."
  },
  {
    id: 7,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "True/False",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Membandingkan data dua kelompok (akun publik dan privat)",
    stimulus: "A school digital security study compared cybersecurity incidents between 100 students maintaining Public accounts and 100 students maintaining Private accounts:\n\n| Incident Category | Public Account Group (n=100) | Private Account Group (n=100) |\n| :--- | :---: | :---: |\n| Received unsolicited messages from strangers | 42 students | 8 students |\n| Experienced unauthorized photo reposting | 35 students | 4 students |\n| Targeted by phishing or suspicious links | 28 students | 6 students |\n\nStatement: Students who set their social media accounts to private experience substantially lower rates of privacy infringements and unauthorized interactions compared to those with public accounts.",
    question: "State whether the statement is TRUE or FALSE based on the comparative data.",
    options: [
      { key: "True", text: "True" },
      { key: "False", text: "False" }
    ],
    answer: "True",
    explanation: "The statement is TRUE. Across all three metrics, the Private Account Group had dramatically fewer incidents (8 vs 42, 4 vs 35, and 6 vs 28), validating that private settings significantly mitigate online privacy threats."
  },
  {
    id: 8,
    category: "Unit 3: Healthy Life for a Healthy Future",
    type: "True/False",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan kecenderungan hubungan dua data (minuman manis dan lama tidur)",
    stimulus: "A youth health report tracked daily sugary beverage consumption (glasses of boba, soda, sweet tea) and average nighttime sleep duration among adolescents:\n\n| Daily Sugary Drink Intake | Average Night Sleep Duration |\n| :--- | :---: |\n| 0 glass / day | 7.8 hours |\n| 1 glass / day | 7.2 hours |\n| 2 glasses / day | 6.1 hours |\n| 3 or more glasses / day | 5.0 hours |\n\nStatement: Higher consumption of daily sugary drinks displays a direct positive correlation with longer sleep duration at night.",
    question: "State whether the statement is TRUE or FALSE.",
    options: [
      { key: "True", text: "True" },
      { key: "False", text: "False" }
    ],
    answer: "False",
    explanation: "The statement is FALSE. The data exhibits a negative (inverse) correlation, where increased consumption of sugary drinks corresponds to shorter sleep duration (from 7.8 hours down to 5.0 hours), not longer."
  },
  {
    id: 9,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Choice",
    level: "Understanding (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Mengidentifikasi contoh jejak digital pasif dari teks",
    stimulus: "Whenever individuals navigate the online world, they continuously generate digital footprints. These footprints are generally categorized into active and passive types. An active digital footprint is created when a user deliberately shares personal information, such as writing blog reviews, publishing status updates, or uploading photos. In contrast, a passive digital footprint is created invisibly without the user's explicit action or direct awareness...",
    question: "Which of the following represents an example of a passive digital footprint based on the text?",
    options: [
      { key: "A", text: "Writing a product review on an online shopping portal" },
      { key: "B", text: "Posting an outfit-of-the-day photo on your public Instagram feed" },
      { key: "C", text: "An IP address, browsing cookies, and device geolocation automatically logged by a web server" },
      { key: "D", text: "Sending a text message in a WhatsApp study group" }
    ],
    answer: "C",
    explanation: "Passive digital footprints are recorded automatically in the background without deliberate user upload, such as IP addresses, web cookies, search histories, and geolocations. Options A, B, and D are active digital footprints."
  },
  {
    id: 10,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Choice",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menganalisis fungsi connectors for sequencing dalam menjelaskan urutan proses",
    stimulus: "\"To protect your personal data online, adhere to the following procedure: First, create a complex password combining letters, numbers, and symbols. Second, activate two-factor authentication (2FA) on all primary accounts. Next, carefully review third-party app permissions connected to your profile. Finally, turn on private mode to restrict visibility to approved contacts only.\"",
    question: "What is the primary communicative function of the words 'First', 'Second', 'Next', and 'Finally' in the text above?",
    options: [
      { key: "A", text: "To express the author's personal emotional sentiment" },
      { key: "B", text: "To connect and structure steps in a clear, logical, and chronological sequence" },
      { key: "C", text: "To present conflicting arguments against cybersecurity measures" },
      { key: "D", text: "To provide contrasting hypothetical examples of hacking incidents" }
    ],
    answer: "B",
    explanation: "Connectors for sequencing (First, Second, Next, Finally) guide the reader through procedural steps in a chronological and logical progression."
  },
  {
    id: 11,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Choice",
    level: "Reasoning and Inference (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menyimpulkan informasi tersirat tentang dampak unggahan terhadap citra diri",
    stimulus: "Raka, an accomplished college graduate, reached the final interview stage for a prestigious internship. However, during a routine background check, the company's human resources team discovered aggressive, offensive rants Raka had posted on a public forum four years earlier as a high school sophomore. Despite his stellar academic resume, his application was promptly rejected due to concerns regarding his professional character.",
    question: "What can be inferred from Raka's case regarding the impact of online posts on self-image?",
    options: [
      { key: "A", text: "Online activities have no bearing on future professional opportunities once deleted" },
      { key: "B", text: "Digital uploads leave lasting traces that can permanently shape public perception and affect future career prospects" },
      { key: "C", text: "Employers exclusively evaluate academic transcripts and ignore social media reputations" },
      { key: "D", text: "Creating multiple accounts guarantees total immunity from personal reputation risks" }
    ],
    answer: "B",
    explanation: "The passage implies that digital footprints are enduring and public posts leave permanent records that can re-emerge and directly affect future professional reputation."
  },
  {
    id: 12,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Choice",
    level: "Applying (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Menentukan tindakan yang tepat terhadap informasi yang belum terverifikasi",
    stimulus: "Nadia receives a forwarded chain message on WhatsApp claiming that the Ministry of Education is distributing free 50 GB internet quotas to all students who immediately click a strange shortened link (bit.ly/free-quota-now) and forward the text to ten contacts.",
    question: "What is the most responsible action Nadia should take regarding this unverified message?",
    options: [
      { key: "A", text: "Forward the message immediately to ten classmates so they can also claim the quota" },
      { key: "B", text: "Click the shortened link quickly and submit her personal registration credentials" },
      { key: "C", text: "Cross-check the announcement through official government websites or social media channels and avoid clicking or sharing suspicious links" },
      { key: "D", text: "Post screenshots of the link on her public Instagram story with the caption 'Hurry up!'" }
    ],
    answer: "C",
    explanation: "When encountering unverified viral messages, responsible digital citizens verify facts via authoritative official sources and refrain from clicking or forwarding unverified/phishing links."
  },
  {
    id: 13,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Choice",
    level: "Applying (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi subject question dalam konteks percakapan",
    stimulus: "Dina: \"I noticed that our school green club Instagram bio was suddenly changed yesterday afternoon.\"\nFahri: \"Really? ______\"\nDina: \"Reza did. He updated our upcoming coastal cleanup date.\"",
    question: "Which of the following questions correctly completes the dialogue as a grammatically sound SUBJECT QUESTION?",
    options: [
      { key: "A", text: "Who did change the bio information?" },
      { key: "B", text: "Who changed the bio information?" },
      { key: "C", text: "Whom did you see changing the bio?" },
      { key: "D", text: "What did happen to the bio yesterday?" }
    ],
    answer: "B",
    explanation: "In subject questions inquiring about the agent performing the action, auxiliary 'did' is omitted in the simple past. The past verb follows directly after the question word: 'Who changed the bio information?' (Option A is incorrect due to 'did change', and D is ungrammatical)."
  },
  {
    id: 14,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Choice",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menganalisis identitas diri yang dibangun melalui profil media sosial",
    stimulus: "Sociologists observe that teenagers often construct a 'curated identity' on social media platforms. Users tend to post carefully staged photographs, aesthetic travel reels, and celebratory achievements while omitting everyday struggles, mundane routines, and failures. This selective digital curation creates an idealized persona aimed at gaining peer validation through likes and shares.",
    question: "Based on the text, why do many adolescents develop a curated identity on their social media profiles?",
    options: [
      { key: "A", text: "To present an accurate, unvarnished mirror of their daily offline difficulties" },
      { key: "B", text: "To showcase exclusively idealized highlights that secure social approval and project a desirable persona" },
      { key: "C", text: "To conceal their true names from official government telecommunication censors" },
      { key: "D", text: "To discourage friends from interacting with their posts" }
    ],
    answer: "B",
    explanation: "The text explains that individuals curate their profiles to display selected, idealized moments to obtain peer validation and build an attractive persona."
  },
  {
    id: 15,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Choice",
    level: "Applying (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Menyusun penjelasan berurutan menggunakan connectors untuk pengaturan privasi",
    stimulus: "Consider these jumbled instructional steps for updating privacy settings:\n(1) Next, tap on the 'Privacy' section to manage who can view your activity.\n(2) Finally, review and block unauthorized third-party apps connected to your profile.\n(3) First, launch the application and click on your profile icon in the bottom right corner.\n(4) Then, select 'Account Settings' from the drop-down menu.",
    question: "What is the correct logical sequence of the instructions using sequencing connectors?",
    options: [
      { key: "A", text: "(3) - (4) - (1) - (2)" },
      { key: "B", text: "(1) - (3) - (4) - (2)" },
      { key: "C", text: "(3) - (1) - (4) - (2)" },
      { key: "D", text: "(4) - (3) - (1) - (2)" }
    ],
    answer: "A",
    explanation: "The logical order starts with launching the app (3: First), proceeding to Account Settings (4: Then), accessing Privacy (1: Next), and concluding with blocking apps (2: Finally)."
  },
  {
    id: 16,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Choice",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menginterpretasikan data kebiasaan bermedia sosial dan menghitung jumlah siswa untuk menentukan fokus kampanye",
    stimulus: "A school surveyed 300 students regarding their digital privacy habits:\n• 60% use simple, predictable passwords across multiple platforms.\n• 25% share their real-time geographical location publicly on stories.\n• 15% frequently accept friend requests from unknown profiles.",
    question: "How many students publicly share their real-time location, and what should be the primary priority of the school's upcoming digital literacy workshop?",
    options: [
      { key: "A", text: "45 students; focusing exclusively on creating graphic design content" },
      { key: "B", text: "75 students; focusing primarily on password security enhancement and location privacy awareness" },
      { key: "C", text: "180 students; focusing solely on e-commerce trading techniques" },
      { key: "D", text: "25 students; focusing on buying high-spec smartphones" }
    ],
    answer: "B",
    explanation: "25% of 300 students = 0.25 × 300 = 75 students. The workshop must address password security (affecting 60% or 180 students) and location privacy (75 students)."
  },
  {
    id: 17,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Choice",
    level: "Understanding (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Mengidentifikasi informasi utama dari tabel data sampah",
    stimulus: "The following data shows the composition of solid waste generated by a school cafeteria each week:\n\n| Waste Category | Proportion (%) |\n| :--- | :---: |\n| Food leftovers (organic) | 48% |\n| Disposable plastic cups & straws | 28% |\n| Paper food wrappers & napkins | 14% |\n| Aluminium foil & cans | 10% |",
    question: "What is the primary information revealed by the table?",
    options: [
      { key: "A", text: "Aluminium cans represent the largest portion of school cafeteria waste" },
      { key: "B", text: "Organic food waste forms the largest component, closely followed by disposable plastics" },
      { key: "C", text: "The cafeteria produces no non-biodegradable synthetic waste" },
      { key: "D", text: "Paper napkins are generated three times more than organic food leftovers" }
    ],
    answer: "B",
    explanation: "Food leftovers account for the largest proportion at 48%, with disposable plastic cups and straws taking second place at 28%."
  },
  {
    id: 18,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Choice",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menafsirkan data tabel untuk menentukan pernyataan yang didukung data",
    stimulus: "The table below displays paper waste recycling outcomes across three school grades over one semester:\n\n| Grade Level | Paper Waste Recycled (kg) |\n| :--- | :---: |\n| Grade 10 | 140 |\n| Grade 11 | 275 |\n| Grade 12 | 185 |",
    question: "Which of the following statements is directly supported by the data in the table?",
    options: [
      { key: "A", text: "Grade 10 recycled the highest volume of paper among all cohorts" },
      { key: "B", text: "Grade 11 recycled nearly double the amount of paper collected by Grade 10" },
      { key: "C", text: "Grade 12 recycled more paper than Grade 10 and Grade 11 combined" },
      { key: "D", text: "All grades recycled identical quantities of paper waste" }
    ],
    answer: "B",
    explanation: "Grade 11 collected 275 kg, which is nearly double Grade 10's 140 kg (140 × 2 = 280 kg ≈ 275 kg). The other options contradict the data."
  },
  {
    id: 19,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Choice",
    level: "Evaluating (Sulit)",
    kategori_kisi: "Sulit",
    indikator: "Mengevaluasi program paling efektif berdasarkan perhitungan data sampah",
    stimulus: "The student council evaluated three waste reduction pilot programs executed over a 3-month term:\n• Program Alpha (Bring Your Own Tumbler): Reduced plastic bottle waste by 450 kg at a total cost of Rp900,000.\n• Program Beta (Digital Worksheet Portal): Reduced paper waste by 120 kg at a total cost of Rp600,000.\n• Program Gamma (Campus Composting Bin): Processed 200 kg of food waste at a total cost of Rp800,000.",
    question: "Which program demonstrated the highest cost-effectiveness (greatest waste reduction per Rp1,000 invested)?",
    options: [
      { key: "A", text: "Program Alpha (0.50 kg reduction per Rp1,000)" },
      { key: "B", text: "Program Beta (0.20 kg reduction per Rp1,000)" },
      { key: "C", text: "Program Gamma (0.25 kg reduction per Rp1,000)" },
      { key: "D", text: "All three programs yielded identical cost-effectiveness rates" }
    ],
    answer: "A",
    explanation: "Calculate efficiency (kg / thousands of Rp):\n- Alpha: 450 kg / 900 = 0.50 kg per Rp1,000.\n- Beta: 120 kg / 600 = 0.20 kg per Rp1,000.\n- Gamma: 200 kg / 800 = 0.25 kg per Rp1,000.\nProgram Alpha is the most cost-effective."
  },
  {
    id: 20,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Choice",
    level: "Analyzing (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Membedakan fakta dan opini dalam teks tentang kantong plastik",
    stimulus: "Read the statements below regarding plastic usage:\n(1) In 2023, Indonesia generated approximately 4.8 million tons of mismanaged plastic waste according to the Ministry of Environment.\n(2) Plastic grocery bags can persist in terrestrial environments for hundreds of years before fragmenting into microplastics.\n(3) Carrying colorful canvas tote bags is without question the most fashionable trend for high schoolers today.\n(4) Every single citizen ought to be ashamed if they ever touch a plastic wrapper.",
    question: "Which of the sentences above are objective FACTS rather than subjective OPINIONS?",
    options: [
      { key: "A", text: "(1) and (2)" },
      { key: "B", text: "(2) and (3)" },
      { key: "C", text: "(3) and (4)" },
      { key: "D", text: "(1) and (4)" }
    ],
    answer: "A",
    explanation: "Sentences (1) and (2) contain verifiable statistical and scientific facts. Sentences (3) and (4) express subjective value judgments ('most fashionable', 'ought to be ashamed')."
  },
  {
    id: 21,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Choice",
    level: "Evaluating (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan bukti tambahan yang paling memperkuat opini penulis",
    stimulus: "Author's Opinion: \"Instituting a complete ban on single-use plastic beverage cups in our school canteen will dramatically decrease drainage blockages and prevent foul odors around the cafeteria area.\"",
    question: "Which of the following additional pieces of evidence would most strongly reinforce the author's opinion?",
    options: [
      { key: "A", text: "An interview with a food vendor stating that iced drinks look prettier in transparent cups" },
      { key: "B", text: "A maintenance department report showing that 70% of physical debris cleared from clogged campus storm drains consists of crushed plastic cups and beverage seal film" },
      { key: "C", text: "A magazine article discussing the history of plastic manufacturing in the 20th century" },
      { key: "D", text: "A social media poll indicating that students prefer sweet iced tea over warm water" }
    ],
    answer: "B",
    explanation: "Direct empirical data from the maintenance department linking 70% of drain clogs to plastic cups directly substantiates the author's causal claim."
  },
  {
    id: 22,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Choice",
    level: "Understanding (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Mengidentifikasi fungsi bahasa untuk menyatakan ketidaksetujuan (expressing opinions)",
    stimulus: "Maya: \"I believe dumping dry leaves and discarded plastic snack wrappers into the backyard pit and burning them is the quickest, most practical solution to clean the yard.\"\nBagas: \"I am afraid I have to disagree with you, Maya. Burning synthetic plastics releases hazardous dioxins and particulate matter that trigger respiratory illnesses.\"",
    question: "The underlined phrase used by Bagas serves the function of...",
    options: [
      { key: "A", text: "expressing polite disagreement supported by a reasoned justification" },
      { key: "B", text: "requesting permission to leave the discussion" },
      { key: "C", text: "showing enthusiastic agreement with Maya's proposition" },
      { key: "D", text: "apologizing for causing smoke pollution" }
    ],
    answer: "A",
    explanation: "\"I am afraid I have to disagree with you\" is a standard formal expression used to indicate polite disagreement before offering a counter-explanation."
  },
  {
    id: 23,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Choice",
    level: "Evaluating (Sulit)",
    kategori_kisi: "Sulit",
    indikator: "Mengevaluasi argumen tandingan yang paling logis terhadap suatu solusi",
    stimulus: "Proposed Solution: \"The school administration should immediately confiscate all paper notebooks and mandate that every student purchase and bring an expensive tablet to achieve a 100% paperless campus next Monday.\"",
    question: "Which of the following represents the most logically sound and constructive COUNTERARGUMENT to this proposal?",
    options: [
      { key: "A", text: "\"Traditional paper smells wonderful and looks classic on wooden desks.\"" },
      { key: "B", text: "\"An immediate mandatory tablet requirement places an unfair financial burden on underprivileged students and overlooks device access disparities, potential eye strain, and electronic waste.\"" },
      { key: "C", text: "\"Paper mills do not cut down trees anymore anywhere in the world.\"" },
      { key: "D", text: "\"Students will never learn how to write using digital styluses.\"" }
    ],
    answer: "B",
    explanation: "Option B provides a comprehensive, logical counterargument addressing socioeconomic equity, digital divide, health concerns, and e-waste, whereas the other options are trivial or factually false."
  },
  {
    id: 24,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Choice",
    level: "Applying (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan saran yang didukung alasan relevan untuk masalah sampah kertas",
    stimulus: "Context: Each semester, high school classrooms discard hundreds of single-sided printed worksheets and assignment drafts into wastebaskets, contributing significantly to landfill volume.",
    question: "Which recommendation provides the most practical solution accompanied by a relevant environmental reason?",
    options: [
      { key: "A", text: "Burn all discarded papers in the school yard to sanitize the campus" },
      { key: "B", text: "Set up a designated 'Draft Scrap Box' in every classroom to reuse blank reverse sides for calculations and notes, thereby curbing raw paper consumption" },
      { key: "C", text: "Toss paper sheets into local waterways to allow rapid natural dissolution" },
      { key: "D", text: "Prohibit all classroom writing assignments and homework forever" }
    ],
    answer: "B",
    explanation: "Reusing single-sided paper drafts in a dedicated box is a practical, eco-friendly conservation practice that reduces demand for virgin paper."
  },
  {
    id: 25,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Choice",
    level: "Reasoning and Inference (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menyimpulkan informasi tersirat tentang dampak sampah plastik",
    stimulus: "Scientific research reveals that synthetic plastics in marine environments weather down into microscopic fragments measuring less than 5 millimeters, known as microplastics. These particles attract toxic chemical pollutants and are inadvertently ingested by plankton, crustaceans, and small fish. Consequently, predatory fish consume these organisms, allowing synthetic toxins to bioaccumulate upward through the marine trophic web onto human dinner tables.",
    question: "What implicit conclusion can be inferred from the passage?",
    options: [
      { key: "A", text: "Marine plastic debris remains localized and carries zero biological consequences for terrestrial humans" },
      { key: "B", text: "By polluting oceanic ecosystems with non-biodegradable plastics, humans inadvertently contaminate their own food supply and endanger their health" },
      { key: "C", text: "Microplastics provide essential synthetic minerals that nourish marine biodiversity" },
      { key: "D", text: "Fish have developed evolutionary enzymes that metabolize plastic polymers into nutrients" }
    ],
    answer: "B",
    explanation: "The passage illustrates biomagnification through the marine food chain, implicitly showing that human plastic disposal boomerangs back into the human food chain."
  },
  {
    id: 26,
    category: "Unit 3: Healthy Life for a Healthy Future",
    type: "Multiple Choice",
    level: "Understanding (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Mengidentifikasi tujuan komunikatif analytical exposition text",
    stimulus: "Read the introductory excerpt of an essay:\n\"Maintaining consistent hydration by consuming at least eight glasses of clean water daily is fundamental for adolescent health. In this essay, I will present key arguments demonstrating how adequate water intake optimizes cognitive alertness, regulates body temperature, and prevents metabolic fatigue.\"",
    question: "What is the primary communicative purpose of an analytical exposition text?",
    options: [
      { key: "A", text: "To entertain readers with an engaging fictional adventure" },
      { key: "B", text: "To persuade the reader that a given topic or viewpoint is important and substantiated by logical arguments" },
      { key: "C", text: "To describe the artistic appearance of a water fountain in vivid poetic detail" },
      { key: "D", text: "To instruct the reader on how to assemble a commercial water filtration machine step by step" }
    ],
    answer: "B",
    explanation: "The communicative purpose of an analytical exposition is to convince or persuade readers that the presented thesis is important and valid through reasoned arguments."
  },
  {
    id: 27,
    category: "Unit 3: Healthy Life for a Healthy Future",
    type: "Multiple Choice",
    level: "Understanding (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Mengidentifikasi bagian reiteration dalam analytical exposition",
    stimulus: "Examine the following essay outline:\n• Paragraph 1: Introduces the rising prevalence of sedentary habits and states that regular physical exercise is vital for adolescent well-being.\n• Paragraph 2: Discusses cardiovascular health benefits and stamina enhancement.\n• Paragraph 3: Explains the release of endorphins and stress reduction.\n• Paragraph 4: \"In conclusion, engaging in at least 30 minutes of daily physical exercise is unquestionably indispensable for mental and physical fitness. Therefore, every student should make daily movement an uncompromised habit.\"",
    question: "Which paragraph functions as the REITERATION (conclusion/restatement of thesis) of the analytical exposition text?",
    options: [
      { key: "A", text: "Paragraph 1" },
      { key: "B", text: "Paragraph 2" },
      { key: "C", text: "Paragraph 3" },
      { key: "D", text: "Paragraph 4" }
    ],
    answer: "D",
    explanation: "Paragraph 4 synthesizes the findings and restates the thesis ('In conclusion... is unquestionably indispensable...'), which characterizes the Reiteration section."
  },
  {
    id: 28,
    category: "Unit 3: Healthy Life for a Healthy Future",
    type: "Multiple Choice",
    level: "Evaluating (Sulit)",
    kategori_kisi: "Sulit",
    indikator: "Mengevaluasi kekuatan bukti pada dua teks yang dibandingkan",
    stimulus: "Text 1: \"I drink two cans of energy drinks every evening while gaming, and I always feel energetic without any problems. Therefore, energy drinks are completely harmless for all adolescents.\"\n\nText 2: \"A longitudinal study conducted by the Pediatric Health Association involving 1,500 adolescents over two years revealed that high daily consumption of caffeinated energy drinks is associated with a 42% increase in heart palpitations, elevated blood pressure, and chronic insomnia.\"",
    question: "When evaluating the evidential strength of the two texts, which assessment is most accurate?",
    options: [
      { key: "A", text: "Text 1 is more credible because it presents direct personal experience" },
      { key: "B", text: "Text 2 provides much stronger and reliable evidence because it is based on a large-scale, controlled scientific study rather than subjective anecdotal claims" },
      { key: "C", text: "Both texts possess identical scientific validity" },
      { key: "D", text: "Text 2 is invalid because medical studies cannot generalize individual biology" }
    ],
    answer: "B",
    explanation: "Text 2 relies on empirical, peer-reviewed clinical research with a 1,500-participant sample size, making its evidential strength vastly superior to Text 1's isolated anecdotal claim."
  },
  {
    id: 29,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Choice",
    level: "Applying (Mudah)",
    kategori_kisi: "Mudah",
    indikator: "Adjective clause: menentukan kata hubung (relative pronoun) yang tepat untuk menggabungkan dua kalimat tentang unggahan media sosial",
    stimulus: "Sentence 1: \"The student received a cyber safety ambassador award.\"\nSentence 2: \"Her essay about digital footprint awareness won first prize in the national competition.\"",
    question: "Which relative pronoun correctly joins the two sentences into a cohesive adjective clause?",
    options: [
      { key: "A", text: "who" },
      { key: "B", text: "whom" },
      { key: "C", text: "whose" },
      { key: "D", text: "which" }
    ],
    answer: "C",
    explanation: "Because Sentence 2 indicates possession ('Her essay'), the possessive relative pronoun 'whose' is required: 'The student whose essay about digital footprint awareness won first prize received a cyber safety ambassador award.'"
  },
  {
    id: 30,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Choice",
    level: "Applying (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Subject question: menentukan pertanyaan yang menanyakan pelaku dari kalimat tentang kegiatan lingkungan",
    stimulus: "Statement: \"The MAN 2 Gresik environmental volunteers planted three hundred mangrove saplings along Ujungpangkah beach last Sunday.\"",
    question: "Which question correctly asks for the SUBJECT (the agent performing the action) of the sentence above?",
    options: [
      { key: "A", text: "What did the environmental volunteers plant along the beach?" },
      { key: "B", text: "Where did the volunteers plant the three hundred mangrove saplings?" },
      { key: "C", text: "Who planted three hundred mangrove saplings along Ujungpangkah beach last Sunday?" },
      { key: "D", text: "When did the volunteers plant the mangrove saplings?" }
    ],
    answer: "C",
    explanation: "Option C ('Who planted...') correctly targets the subject ('The MAN 2 Gresik environmental volunteers'). Option A asks for the object, B asks for location, and D asks for time."
  },
  {
    id: 31,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Respond",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menganalisis risiko jejak digital dan privasi dari sebuah unggahan",
    stimulus: "Case Scenario: An excited student posts an unedited photo of her international flight boarding pass and new national student identity card on her public Instagram story. The image clearly displays her full legal name, barcode, date of birth, identity card number, and home address.",
    question: "Select ALL potential cybersecurity and privacy risks associated with this online post. (Answers may be more than one)",
    options: [
      { key: "A", text: "Identity theft through the fraudulent exploitation of her full name, birthdate, and ID number" },
      { key: "B", text: "Unauthorized airline ticket modification, cancellation, or frequent flyer account takeover via the boarding pass barcode" },
      { key: "C", text: "Doxxing, physical tracking, or real-world stalking due to the visible exposure of her residential address" },
      { key: "D", text: "Automatic entitlement to complimentary airline flight upgrades" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Options A, B, and C are real, well-documented privacy hazards: barcodes contain booking codes that hackers can extract, and exposed PII (Personally Identifiable Information) facilitates identity theft and doxxing. Option D is absurd."
  },
  {
    id: 32,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Respond",
    level: "Evaluating (Sulit)",
    kategori_kisi: "Sulit",
    indikator: "Mengevaluasi ciri-ciri informasi yang belum terverifikasi",
    stimulus: "Evaluating viral digital content across chat groups and social networks.",
    question: "Select ALL common characteristics indicative of UNVERIFIED information, misleading content, or online hoaxes. (Answers may be more than one)",
    options: [
      { key: "A", text: "Sensationalized, clickbait headlines laden with excessive capital letters and alarming punctuation (e.g., 'VIRAL & DANGEROUS!!!')" },
      { key: "B", text: "Total absence of credible author credentials, publication timestamps, or verifiable official sources" },
      { key: "C", text: "High-pressure calls to action urging immediate forwarding (e.g., 'Share this with 10 groups right now before it is taken down!')" },
      { key: "D", text: "Direct hyperlinks leading to peer-reviewed academic journals with named institutional authors" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Sensationalism (A), lack of source/author verification (B), and coercive urgency to reshare (C) are classic hallmarks of digital disinformation and hoaxes. Option D is a marker of reliable information."
  },
  {
    id: 33,
    category: "Unit 1: Digital Literacies and My Identities",
    type: "Multiple Respond",
    level: "Applying (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi subject questions yang sesuai dengan kalimat",
    stimulus: "Examine the following sentences inquiring about different elements of an event.",
    question: "Select ALL sentences that are grammatically valid SUBJECT QUESTIONS (inquiring about the performer of the action or the primary cause). (Answers may be more than one)",
    options: [
      { key: "A", text: "Who designed this interactive anti-cyberbullying poster?" },
      { key: "B", text: "What triggered the sudden internet router shutdown in the computer lab?" },
      { key: "C", text: "Which student submitted the winning environmental essay yesterday?" },
      { key: "D", text: "Who did you consult regarding your social media privacy settings?" }
    ],
    answer: ["A", "B", "C"],
    explanation: "In A, B, and C, the question words (Who, What, Which student) inquire about the subject performing the action and take the main verb directly without auxiliary 'did'. In contrast, D is an object question inquiring about the object of 'you consulted' (using auxiliary 'did')."
  },
  {
    id: 34,
    category: "Unit 3: Healthy Life for a Healthy Future",
    type: "Multiple Respond",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menginterpretasikan data kebiasaan hidup sehat dan menentukan kesimpulan yang didukung data",
    stimulus: "A school wellness research project surveyed 200 teenagers over a four-month period:\n• Cohort X (Active Lifestyle: ≥ 45 mins daily sports/exercise, < 2 hours leisure screen time): 91% maintained a normal BMI; 86% reported consistent high daytime academic focus.\n• Cohort Y (Sedentary Lifestyle: < 15 mins exercise, ≥ 6 hours leisure screen time): 38% maintained a normal BMI; 32% reported consistent daytime academic focus.",
    question: "Select ALL conclusions that are directly substantiated by the research data. (Answers may be more than one)",
    options: [
      { key: "A", text: "Regular daily physical exercise is positively correlated with maintaining a healthy body mass index (BMI)" },
      { key: "B", text: "Students engaged in active physical habits demonstrate significantly higher daytime concentration levels" },
      { key: "C", text: "Excessive sedentary screen time correlates with lower proportions of healthy BMI and diminished academic focus" },
      { key: "D", text: "Sedentary screen time guarantees immediate mathematical genius among teenagers" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Options A, B, and C accurately reflect the empirical comparisons in the survey data. Option D is completely baseless."
  },
  {
    id: 35,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Respond",
    level: "Applying (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan tindakan yang efektif untuk mengurangi sampah plastik",
    stimulus: "Developing practical, actionable strategies to eliminate single-use plastics across school campuses.",
    question: "Select ALL effective, sustainable actions that genuinely reduce plastic waste in school environments. (Answers may be more than one)",
    options: [
      { key: "A", text: "Encouraging students and staff to bring durable, reusable food containers and water tumblers from home" },
      { key: "B", text: "Installing accessible, clean filtered water refill stations throughout academic corridors" },
      { key: "C", text: "Replacing single-use plastic straws and plastic cutlery with washable stainless steel or bamboo utensils" },
      { key: "D", text: "Incinerating plastic trash behind the classrooms so that plastic waste is completely removed from sight" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A, B, and C are proven reduction strategies. D (open burning) is environmentally destructive because it emits toxic carcinogenic dioxins and greenhouse gases."
  },
  {
    id: 36,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Respond",
    level: "Evaluating (Sulit)",
    kategori_kisi: "Sulit",
    indikator: "Mengevaluasi dua opini beserta alasan yang mendukungnya",
    stimulus: "Opinion 1: \"Plastic bags should never be taxed because taxation slightly inconveniences grocery shoppers.\"\n\nOpinion 2: \"Governments should impose a mandatory tariff on single-use plastic carrier bags because economic disincentives effectively shift consumer habits toward reusable bags, leading to measurable reductions in municipal waterway pollution as evidenced in over twenty countries.\"",
    question: "Select ALL valid evaluative statements regarding Opinion 2. (Answers may be more than one)",
    options: [
      { key: "A", text: "Opinion 2 provides a compelling environmental rationale backed by empirical evidence from international implementations" },
      { key: "B", text: "Opinion 2 recognizes that economic policy can serve as a catalyst for sustainable behavioural change among consumers" },
      { key: "C", text: "Opinion 2 focuses on long-term ecological preservation rather than mere momentary consumer convenience" },
      { key: "D", text: "Opinion 2 denies that plastic pollution causes any ecological degradation" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Opinion 2 uses sound reasoning linking economic disincentives to environmental benefits (A, B, and C). Option D contradicts Opinion 2."
  },
  {
    id: 37,
    category: "Unit 2: Love Your Environment",
    type: "Multiple Respond",
    level: "Analyzing (Sulit)",
    kategori_kisi: "Sulit",
    indikator: "Menafsirkan data tren dan menarik kesimpulan yang didukung data",
    stimulus: "A school environmental committee tracked waste management performance over a five-year timeline (2022 to 2026):\n\n| Year | Total Waste Generated (Tons) | Proportion Recycled (%) |\n| :--- | :---: | :---: |\n| 2022 | 14.0 | 15% |\n| 2023 | 12.5 | 28% |\n| 2024 | 10.0 | 45% |\n| 2025 | 8.2 | 60% |\n| 2026 | 6.5 | 74% |",
    question: "Select ALL conclusions that are accurately derived from the five-year trend data. (Answers may be more than one)",
    options: [
      { key: "A", text: "Total annual waste generation underwent a steady, uninterrupted decline from 14.0 tons down to 6.5 tons" },
      { key: "B", text: "The percentage of recycled waste experienced a consistent increase, peaking at 74% in 2026" },
      { key: "C", text: "The school's eco-campaign successfully combined waste reduction at the source with improved waste recycling efficiency" },
      { key: "D", text: "Waste generation reached its highest recorded peak in 2026" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A, B, and C are directly verified by the downward trend in total waste (14.0 → 6.5 tons) and the upward trend in recycling rate (15% → 74%). D is false (2026 had the lowest waste)."
  },
  {
    id: 38,
    category: "Unit 3: Healthy Life for a Healthy Future",
    type: "Multiple Respond",
    level: "Analyzing (Sedang)",
    kategori_kisi: "Sedang",
    indikator: "Menganalisis struktur thesis, arguments, dan reiteration",
    stimulus: "Analyzing the structural anatomy of an analytical exposition text.",
    question: "Select ALL true statements regarding the components of an Analytical Exposition Text. (Answers may be more than one)",
    options: [
      { key: "A", text: "The 'Thesis' introduces the topic and explicitly states the writer's stance or point of view" },
      { key: "B", text: "The 'Arguments' present reasoned claims supported by factual evidence, statistics, or elaboration" },
      { key: "C", text: "The 'Reiteration' restates the writer's thesis and summarizes the conclusive position" },
      { key: "D", text: "The 'Resolution' depicts how the hero resolves a dramatic conflict in an adventure narrative" }
    ],
    answer: ["A", "B", "C"],
    explanation: "The three core stages of an analytical exposition are Thesis, Arguments, and Reiteration (A, B, C). 'Resolution' is an element of narrative text (D)."
  },
  {
    id: 39,
    category: "Unit 3: Healthy Life for a Healthy Future",
    type: "Multiple Respond",
    level: "Applying (Sulit)",
    kategori_kisi: "Sulit",
    indikator: "Menentukan rekomendasi kesehatan yang relevan berdasarkan dua teks",
    stimulus: "Text 1 explains that chronic sleep deprivation in adolescents impairs immune cell activity, elevates cortisol stress hormones, and hampers memory consolidation.\n\nText 2 explains that artificial blue light emitted by smartphone screens within one hour before sleep suppresses the brain's pineal gland from secreting melatonin, thereby delaying sleep onset and degrading deep sleep quality.",
    question: "Based on the synthesis of both texts, select ALL relevant, scientifically grounded health recommendations. (Answers may be more than one)",
    options: [
      { key: "A", text: "Power down smartphones and digital displays at least 30 to 60 minutes before bedtime" },
      { key: "B", text: "Maintain a consistent sleep duration of 7 to 9 hours nightly to safeguard immune and cognitive functions" },
      { key: "C", text: "Establish a dark, screen-free bedroom environment to facilitate natural melatonin secretion" },
      { key: "D", text: "Consume large amounts of high-caffeine energy drinks immediately before going to sleep" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A, B, and C address the root causes identified in both texts (blue light mitigation and adequate sleep for immunity/memory). D is detrimental to sleep."
  },
  {
    id: 40,
    category: "Unit 3: Healthy Life for a Healthy Future",
    type: "Multiple Respond",
    level: "Reasoning and Inference (Sulit)",
    kategori_kisi: "Sulit",
    indikator: "Menyimpulkan pesan dan sikap penulis",
    stimulus: "\"While individual choices matter, schools cannot remain passive spectators as adolescent lifestyle diseases escalate. When school cafeterias are dominated by ultra-processed snacks and high-sugar drinks, we send a contradictory message to youth. Educational institutions must proactively enforce nutritious cafeteria standards and integrate physical literacy into campus daily life. Our children's future depends on the environment we construct today.\"",
    question: "Select ALL statements that accurately capture the author's message and attitude in the passage. (Answers may be more than one)",
    options: [
      { key: "A", text: "The author displays a concerned, urgent attitude toward the growing prevalence of adolescent lifestyle health risks" },
      { key: "B", text: "The author advocates that schools bear an institutional responsibility to create supportive, healthy food environments" },
      { key: "C", text: "The author emphasizes that systemic institutional reform must complement individual awareness to foster genuine youth wellness" },
      { key: "D", text: "The author opposes all forms of school intervention and believes canteens should operate without any health guidelines" }
    ],
    answer: ["A", "B", "C"],
    explanation: "The author is clearly urgent and advocates institutional accountability alongside individual habits (A, B, C). Option D is the exact opposite of the author's position."
  }
];

// ==========================================
// DATA KISI-KISI & SOAL FIKIH KELAS XI (JINAYAH DAN PERADILAN ISLAM)
const FIKIH_SUMMARY = {
  title: "Ringkasan Kilat Fikih Kelas XI - Jinayah & Peradilan Islam",
  sections: [
    {
      category: "1. Pembunuhan, Qishash, dan Diyat",
      points: [
        "**Tiga Macam Pembunuhan**:",
        "  • **Pembunuhan Sengaja (*Qatl al-'Amd*)**: Menggunakan alat yang lazimnya mematikan disertai niat. Hukuman: **Qishash** (hukum mati). Jika dimaafkan ahli waris, wajib membayar **Diyat Mughallazah** secara tunai dari harta pelaku sendiri.",
        "  • **Pembunuhan Mirip Sengaja (*Qatl Syibh al-'Amd*)**: Menggunakan alat yang lazimnya tidak mematikan (seperti kayu kecil/tamparan), berniat menganiaya tetapi korban tewas. Hukuman: **Diyat Mughallazah** yang ditanggung oleh keluarga pelaku (*'aqilah*) dicicil selama 3 tahun + **Kaffarah** (puasa 2 bulan berturut-turut). Tidak ada qishash.",
        "  • **Pembunuhan Tersalah/Kelalaian (*Qatl al-Khata'*)**: Tidak berniat membunuh dan tidak berniat menganiaya (misal: kecelakaan lalu lintas/kelalaian). Hukuman: **Diyat Mukhaffafah** yang ditanggung *'aqilah* dicicil 3 tahun + **Kaffarah**.",
        "**Diyat (Denda Darah)**:",
        "  • **Diyat Mughallazah (Berat)**: 100 ekor unta (30 hiqqah, 30 jadz'ah, 40 khalifah/unta bunting).",
        "  • **Diyat Mukhaffafah (Ringan)**: 100 ekor unta dibagi 5 kategori (masing-masing 20 ekor: hiqqah, jadz'ah, binta makhadh, binta labun, ibna labun).",
        "  • **Arsy**: Diyat pengganti untuk luka/rusaknya anggota tubuh selain nyawa.",
        "**Difa'un 'an Nafs (Bela Diri)**: Seseorang yang terpaksa membunuh penyerang demi menyelamatkan nyawa, harta, atau kehormatannya yang sah, darah penyerang adalah *hadar* (sia-sia) sehingga pemilik rumah bebas dari qishash, diyat, dan kaffarah.",
        "**Orang Tua Membunuh Anak**: Orang tua tidak diqishash atas pembunuhan anak kandungnya ('*la yuqtalu walidun bi waladihi*'), namun wajib membayar diyat mughallazah dan dihukum ta'zir berat."
      ]
    },
    {
      category: "2. Jarimah Hudud (Zina, Qadzaf, Sariqah, Hirabah, Bughat)",
      points: [
        "**Zina**:",
        "  • **Muhshan** (pernah menikah sah): Dihukum **Rajam** (dilempar batu sampai mati).",
        "  • **Ghairu Muhshan** (lajang): Dicambuk **100 kali** dan menurut Mazhab Syafi'i ditambah **diasingkan (*taghrib*) selama 1 tahun** sejauh jarak qashar shalat.",
        "  • **Alat Bukti Zina**: Pengakuan 4 kali atau kesaksian **4 orang laki-laki adil** yang melihat langsung. Foto/video dan kehamilan saja tidak cukup menjatuhkan had zina karena mengandung unsur *syubhat*.",
        "  • **Pencabutan Pengakuan (*Ar-ruju' 'anil iqrar*)**: Hakim wajib menerima pencabutan pengakuan sebelum had selesai dilaksanakan, dan hukuman had otomatis gugur.",
        "**Qadzaf & Li'an**:",
        "  • **Qadzaf**: Menuduh orang mukhsan berzina tanpa menghadirkan 4 saksi adil. Sanksi: **80 kali cambuk**, **ditolak kesaksiannya selamanya**, dan **dinyatakan fasik**.",
        "  • Jika saksi pelapor kurang dari 4 (misal hanya 3 orang), maka ketiga saksi tersebut yang dijatuhi had qadzaf 80 cambuk.",
        "  • **Li'an**: Prosedur bagi suami yang menuduh istrinya berzina tanpa 4 saksi. Suami bersumpah 4 kali atas nama Allah dan ke-5 melaknat diri jika dusta; istri membalas sumpah agar terbebas dari had rajam.",
        "**Sariqah (Pencurian)**:",
        "  • **Syarat Had Potong Tangan**: Pelaku mukallaf, barang milik orang lain secara sah, diambil diam-diam dari tempat penyimpanan yang semestinya (**Hirz**), dan nilainya mencapai batas minimal (**Nishab**, yaitu 1/4 dinar emas atau 3 dirham perak).",
        "  • **Penggugur Had Sariqah**: Barang kurang dari nishab, pencurian dalam kondisi darurat kelaparan (*amur ramadah*), pencurian oleh anak belum baligh, pencurian harta orang tua/anak (ada *syubhat* kepemilikan), atau barang bukan harta bernilai syariat (*ghair mutaqawwam* seperti khamr). Pelaku hanya dikenai ta'zir.",
        "  • **Khiyanah (Penggelapan Amanah)**: Tidak dipotong tangan karena barang sudah berada di tangannya, hukumannya adalah sanksi ta'zir.",
        "**Hirabah (Perampokan Bersenjata / Terorisme Jalanan)**:",
        "  • Merampas harta + membunuh = Dihukum mati lalu disalib.",
        "  • Membunuh tanpa mengambil harta = Dihukum mati (qishash).",
        "  • Mengambil harta tanpa membunuh = Dipotong tangan dan kaki secara silang (tangan kanan & kaki kiri).",
        "  • Hanya menakut-nakuti/teror = Diasingkan (*nafy*) atau dipenjara.",
        "  • Jika tobat sebelum tertangkap: Had hirabah gugur, namun hak korban atas harta dan darah tetap berlaku.",
        "**Bughat (Pemberontakan)**:",
        "  • Syarat bughat: Memiliki kekuatan bersenjata, memiliki alasan penafsiran politis (*ta'wil*), dan memiliki pemimpin (*amir*).",
        "  • Tindakan pertama pemerintah yang sah: Mengirim utusan nasihat/dialog damai (*tabayyun*).",
        "  • Perlakuan saat perang: Tawanan tidak boleh dibunuh, yang luka dirawat, yang lari tidak boleh dikejar, dan harta mereka bukan ghanimah (harus dikembalikan)."
      ]
    },
    {
      category: "3. Peradilan Islam (Al-Qadha') & Ta'zir",
      points: [
        "**Prinsip Etika Hakim (*Adab al-Qadhi*)**: Hakim dilarang mengadili saat marah, lapar berat, haus, atau mengantuk; wajib memperlakukan kedua pihak secara adil dan setara dalam pandangan, ucapan, dan tempat duduk.",
        "**Menyidangkan Kerabat**: Hakim dilarang menyidangkan perkara anak kandung, istri, atau kerabat dekatnya sendiri untuk menghindari praduga keberpihakan (*tuhmah*); hakim wajib menolak atau mengundurkan diri.",
        "**Hukum Acara Pembuktian**: *'Al-bayyinatu 'ala al-mudda'i wal yaminu 'ala man ankara'* (Beban bukti ada pada penggugat, sedangkan sumpah dibebankan pada tergugat yang mengingkari). Jika penggugat tidak punya saksi/bukti, hakim meminta tergugat bersumpah.",
        "**Pembatalan Putusan (*Naqdh al-Hukm*)**: Putusan hakim batal demi hukum jika bertentangan secara nyata dengan *nash qath'i* (Al-Qur'an/Sunnah Mutawatir) atau *Ijma'*.",
        "**Macam-Macam Hakim**:",
        "  • **Qadhi**: Hakim peradilan umum menangani perkara perdata dan pidana.",
        "  • **Muhtasib**: Hakim pengawas ketertiban umum, timbangan pasar, dan moralitas sosial (wilayatul hisbah).",
        "  • **Wali al-Mazalim**: Mahkamah tinggi yang menangani pengaduan rakyat atas kesewenang-wenangan penguasa, pejabat, atau perwira militer.",
        "  • **Muhakkam**: Hakim wasit/arbitrase yang dipilih atas kerelaan kedua pihak yang bersengketa.",
        "**Ta'zir**: Sanksi atas tindak pidana yang jenis dan batas hukumannya tidak ditentukan secara tegas dalam Al-Qur'an atau Hadis. Bentuk dan kadarnya diserahkan kepada ijtihad hakim / ulil amri demi kemaslahatan umum."
      ]
    }
  ]
};

const FIKIH_QUESTIONS = [
  {
    id: 1,
    category: "Pembunuhan & Diyat",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis akibat hukum (qishash, diyat, kaffarah) atas kematian penyerang yang terjadi saat pemilik rumah membela diri",
    stimulus: "Seorang pemilik rumah terbangun di malam hari karena mendengar kegaduhan. Ia mendapati seorang pencuri bersenjata parang yang langsung mengayunkan senjata hendak menebas kepalanya. Dalam keadaan terdesak dan membela jiwanya (difa'un 'an nafs), pemilik rumah memukul kepala penyerang menggunakan balok kayu hingga penyerang tewas di tempat.",
    question: "Berdasarkan prinsip fikih jinayah, akibat hukum yang berlaku bagi pemilik rumah tersebut adalah...",
    options: [
      { key: "A", text: "Dikenai hukuman qishash karena menghilangkan nyawa manusia secara sengaja" },
      { key: "B", text: "Bebas dari hukuman qishash, tetapi wajib membayar diyat mukhaffafah kepada keluarga penyerang" },
      { key: "C", text: "Bebas dari tuntutan qishash, diyat, dan kaffarah karena darah penyerang berstatus hadar (tidak dijamin syariat)" },
      { key: "D", text: "Wajib membayar kaffarah berupa puasa dua bulan berturut-turut tanpa diyat" }
    ],
    answer: "C",
    explanation: "Dalam konsep 'difa'un 'an nafs' (pembelaan diri yang sah dari ancaman pembunuhan), darah penyerang dihukumi hadar (gugur kehormatannya). Maka pihak yang membela diri bebas murni dari qishash, diyat, maupun kaffarah."
  },
  {
    id: 2,
    category: "Pembunuhan & Diyat",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Mengklasifikasikan jenis pembunuhan dan menentukan sanksinya pada kasus kematian akibat kelalaian pengemudi",
    stimulus: "Seorang sopir truk mengantuk berat saat mengemudi di jalan raya antarprovinsi hingga menabrak pengendara sepeda motor hingga tewas seketika. Sopir tersebut sama sekali tidak mengenal korban dan tidak memiliki niat untuk melukai siapa pun.",
    question: "Kasus tersebut diklasifikasikan sebagai jenis pembunuhan apa dan bagaimana ketentuan sanksi syariatnya?",
    options: [
      { key: "A", text: "Pembunuhan sengaja (qatl al-'amd); dikenai qishash hukuman mati" },
      { key: "B", text: "Pembunuhan mirip sengaja (qatl syibh al-'amd); diyat mughallazah tunai oleh sopir" },
      { key: "C", text: "Pembunuhan tersalah/kelalaian (qatl al-khata'); dikenai diyat mukhaffafah yang ditanggung 'aqilah (keluarga) dicicil 3 tahun ditambah kaffarah" },
      { key: "D", text: "Bebas dari sanksi syariat karena murni faktor musibah takdir" }
    ],
    answer: "C",
    explanation: "Kecelakaan lalu lintas akibat kelalaian tanpa niat membunuh tergolong pembunuhan tersalah (qatl al-khata'). Sanksinya adalah diyat mukhaffafah yang dibebankan kepada 'aqilah (kerabat pihak ayah) dicicil selama 3 tahun, disertai kaffarah (memerdekakan budak atau puasa 2 bulan berturut-turut)."
  },
  {
    id: 3,
    category: "Penganiayaan",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan penyelesaian hukum atas penganiayaan sengaja yang merusak anggota tubuh korban tanpa menimbulkan kematian",
    stimulus: "Dalam suatu perkelahian, Arman dengan sengaja memotong jari telunjuk tangan kanan Budi hingga putus menggunakan pisau dapur, namun korban tetap selamat dan tidak meninggal dunia.",
    question: "Penyelesaian hukum jinayah yang paling tepat atas perbuatan penganiayaan sengaja tersebut adalah...",
    options: [
      { key: "A", text: "Pelaku wajib dijatuhi hukuman mati secara mutlak" },
      { key: "B", text: "Berlaku qishash anggota tubuh (dipotong jari yang sama pada pelaku) jika memungkinkan tanpa melampaui batas, atau membayar diyat khusus anggota tubuh (arsy) bila dimaafkan" },
      { key: "C", text: "Pelaku hanya dihukum teguran lisan tanpa ganti rugi materiil" },
      { key: "D", text: "Wajib membayar diyat penuh sebesar seratus ekor unta" }
    ],
    answer: "B",
    explanation: "Pada penganiayaan sengaja terhadap anggota badan (jarh al-'amd), berlaku qishash seimbang pada anggota tubuh yang sama asalkan aman dari bahaya kematian. Jika korban memaafkan qishash, pelaku wajib membayar ganti rugi (arsy/diyat anggota badan)."
  },
  {
    id: 4,
    category: "Qadzaf",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menentukan konsekuensi hukum tuduhan zina tanpa saksi yang disampaikan melalui media digital",
    stimulus: "Seseorang membuat unggahan video viral di media sosial yang secara terang-terangan menuduh seorang perempuan muslimah terhormat berbuat zina dengan pria lain. Ketika dipanggil ke pengadilan, pengunggah tidak mampu menghadirkan empat orang saksi pria yang adil.",
    question: "Konsekuensi hukum had qadzaf yang dijatuhkan kepada pelaku penyebar tuduhan tersebut adalah...",
    options: [
      { key: "A", text: "Dicambuk 100 kali dan dipenjara seumur hidup" },
      { key: "B", text: "Dicambuk 80 kali, gugur hak kesaksiannya selamanya, dan dicap sebagai orang fasik" },
      { key: "C", text: "Hanya dikenakan denda uang tanpa sanksi fisik" },
      { key: "D", text: "Dihukum buang selama satu tahun penuh" }
    ],
    answer: "B",
    explanation: "Berdasarkan QS. An-Nur ayat 4, pelaku qadzaf (menuduh wanita baik-baik berzina tanpa 4 saksi) dijatuhi tiga hukuman: dicambuk 80 kali, ditolak kesaksiannya untuk selama-lamanya, dan dinilai sebagai orang fasik."
  },
  {
    id: 5,
    category: "Zina",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan langkah hakim ketika pelaku zina mencabut pengakuan sebelum had dilaksanakan",
    stimulus: "Seorang pria mendatangi pengadilan dan empat kali mengaku bahwa dirinya telah berzina. Hakim memutuskan sanksi had atas dasar pengakuan tersebut. Namun sesaat sebelum eksekusi hukuman dimulai, pria tersebut mencabut kembali pengakuannya (ar-ruju' 'anil iqrar) dan menyatakan dirinya tidak berzina.",
    question: "Langkah syar'i yang wajib diambil oleh hakim dalam situasi tersebut adalah...",
    options: [
      { key: "A", text: "Tetap melaksanakan had karena pengakuan di awal sudah sah empat kali" },
      { key: "B", text: "Menerima pencabutan pengakuan dan menggugurkan sanksi had demi menghindari keraguan (syubhat)" },
      { key: "C", text: "Menghukum mati pelaku karena dianggap mempermainkan peradilan" },
      { key: "D", text: "Menghukum cambuk keluarga pelaku sebagai pengganti" }
    ],
    answer: "B",
    explanation: "Dalam jinayah hudud yang murni hak Allah (seperti zina), pencabutan pengakuan (ar-ruju' 'anil iqrar) wajib diterima hakim dan menggugurkan had, berdasarkan kaidah 'idra'ul hudud bisy-syubuhat' (hindarilah hukuman had karena adanya kesamaran/keraguan)."
  },
  {
    id: 6,
    category: "Zina",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan sanksi had bagi pelaku zina berstatus muhshan yang terbukti oleh empat saksi",
    stimulus: "Seorang pria yang telah memiliki istri sah terbukti secara meyakinkan melakukan perzinaan di hadapan sidang mahkamah melalui kesaksian empat orang laki-laki muslim yang adil.",
    question: "Bentuk sanksi had yang wajib dijatuhkan kepada pelaku zina muhshan tersebut adalah...",
    options: [
      { key: "A", text: "Dicambuk seratus kali lalu diasingkan satu tahun" },
      { key: "B", text: "Dihukum rajam (dilempar batu) hingga meninggal dunia" },
      { key: "C", text: "Dipotong tangan kanannya dan diasingkan" },
      { key: "D", text: "Membayar diyat mughallazah kepada masyarakat" }
    ],
    answer: "B",
    explanation: "Pelaku zina berstatus muhshan (sudah baligh, berakal, merdeka, dan pernah berhubungan intim dalam pernikahan sah) dijatuhi sanksi had rajam (dilempar batu sampai mati)."
  },
  {
    id: 7,
    category: "Zina",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan penyelesaian kasus kehamilan di luar nikah yang tidak disertai saksi maupun pengakuan",
    stimulus: "Seorang wanita lajang ditemukan dalam kondisi hamil di luar nikah. Di pengadilan, tidak ada empat saksi yang melihat perzinaan, dan wanita tersebut bungkam serta tidak membuat pengakuan bahwa dirinya berzina (bisa jadi korban pemerkosaan atau syubhat).",
    question: "Menurut mayoritas ulama fikih (jumhur), penyelesaian hukum had zina terhadap wanita tersebut adalah...",
    options: [
      { key: "A", text: "Wajib langsung dirajam saat itu juga" },
      { key: "B", text: "Tidak dapat dijatuhi had zina semata-mata karena kehamilan, sebab ada syubhat kemungkinan pemaksaan/perkosaan" },
      { key: "C", text: "Dikenai hukuman potong tangan dan kaki bersilang" },
      { key: "D", text: "Keluarga wanita tersebut yang wajib dijatuhi hukuman cambuk" }
    ],
    answer: "B",
    explanation: "Menurut jumhur ulama (Syafi'iyah, Hanafiyah, Hanabilah), kehamilan saja bukanlah bukti mutlak zina karena terdapat syubhat pemerkosaan atau ketidaksadaran. Sanksi had zina tidak boleh dijatuhkan tanpa 4 saksi atau pengakuan sukarela."
  },
  {
    id: 8,
    category: "Qadzaf & Li'an",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan penyelesaian tuduhan zina suami kepada istri yang tidak disertai empat saksi",
    stimulus: "Fahri menuduh istrinya telah berselingkuh dan berzina dengan laki-laki lain hingga melahirkan anak yang diyakini bukan darah dagingnya. Namun Fahri tidak memiliki empat orang saksi untuk membuktikannya di pengadilan.",
    question: "Prosedur hukum syariat yang harus ditempuh agar suami terhindar dari had qadzaf adalah...",
    options: [
      { key: "A", text: "Melakukan proses Li'an (bersumpah 5 kali di hadapan hakim)" },
      { key: "B", text: "Membayar diyat mukhaffafah kepada mertuanya" },
      { key: "C", text: "Menyerahkan separuh hartanya sebagai tebusan talaq" },
      { key: "D", text: "Menjalani hukuman penjara selama 3 tahun" }
    ],
    answer: "A",
    explanation: "Jika suami menuduh istrinya berzina dan tidak sanggup mendatangkan 4 saksi, solusinya adalah proses Li'an (sumpah saling melaknat 5 kali). Dengan li'an, suami terbebas dari had qadzaf dan pasangan tersebut dipisahkan untuk selamanya."
  },
  {
    id: 9,
    category: "Qadzaf & Li'an",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis akibat hukum tuduhan zina terhadap orang yang belum memenuhi syarat ihshan",
    stimulus: "Seseorang menuduh seorang anak yang belum baligh atau orang yang dikenal terang-terangan sebagai pelaku maksiat (bukan orang yang 'afif / terpelihara kehormatannya) telah berzina.",
    question: "Akibat hukum jinayah bagi penuduh dalam kasus tersebut adalah...",
    options: [
      { key: "A", text: "Tetap dijatuhi had qadzaf delapan puluh kali cambukan" },
      { key: "B", text: "Tidak dijatuhi had qadzaf 80 cambuk karena korban belum memenuhi syarat ihshan, namun penuduh dijatuhi sanksi ta'zir" },
      { key: "C", text: "Penuduh dibebaskan tanpa sanksi apa pun karena tuduhannya dianggap sah" },
      { key: "D", text: "Penuduh wajib membayar arsy sebesar sepertiga diyat" }
    ],
    answer: "B",
    explanation: "Salah satu syarat berlakunya had qadzaf (80 cambuk) adalah orang yang dituduh harus berstatus muhshan (baligh, berakal, muslim, dan dikenal menjaga kehormatan). Jika syarat ini tidak terpenuhi, had qadzaf gugur dan diganti sanksi ta'zir atas perbuatan mencela."
  },
  {
    id: 10,
    category: "Qadzaf & Li'an",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis akibat hukum ucapan sindiran (kinayah) yang ditafsirkan sebagai tuduhan zina",
    stimulus: "Saat bertengkar di balai desa, Hasan berkata kepada Zaid, 'Aku bukan orang yang suka tidur sembarangan di luar rumah seperti keluargamu!' Ucapan tersebut merupakan lafaz sindiran (kinayah) yang tidak secara tegas menyebut kata zina.",
    question: "Kedudukan hukum atas tuduhan dengan lafaz kinayah tersebut adalah...",
    options: [
      { key: "A", text: "Langsung dijatuhi had qadzaf 80 kali cambukan tanpa perlu memeriksa niat" },
      { key: "B", text: "Tidak dijatuhi had qadzaf kecuali jika pelaku mengakui niatnya menuduh zina, namun jika tidak berniat zina maka dikenakan sanksi ta'zir karena menyakiti sesama" },
      { key: "C", text: "Pelaku wajib melakukan sujud sahwi di hadapan hakim" },
      { key: "D", text: "Gugur seluruh hak waris pelaku di keluarganya" }
    ],
    answer: "B",
    explanation: "Lafaz kinayah (sindiran/samar) tidak otomatis menjatuhkan had qadzaf, melainkan bergantung pada niat penutur. Jika penutur bersumpah tidak berniat menuduh zina, had qadzaf gugur, namun ia tetap dapat dita'zir karena perkataan buruk."
  },
  {
    id: 11,
    category: "Qadzaf & Li'an",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan akibat hukum bagi para pelapor zina yang jumlah saksinya kurang dari empat orang",
    stimulus: "Tiga orang pria mendatangi pengadilan memberi kesaksian bahwa mereka melihat Pak Lurah melakukan zina. Namun ketika diminta menghadirkan saksi keempat, mereka tidak mampu menemukannya.",
    question: "Berdasarkan ketetapan syariat Islam, akibat hukum bagi ketiga orang saksi tersebut adalah...",
    options: [
      { key: "A", text: "Kesaksiannya diterima sebagian dan ditunda sidangnya" },
      { key: "B", text: "Ketiga saksi tersebut dihukumi sebagai pelaku qadzaf dan dijatuhi hukuman 80 kali cambukan" },
      { key: "C", text: "Ketiga saksi diberikan penghargaan karena berani melapor" },
      { key: "D", text: "Ketiganya hanya diminta membayar kafarat sumpah" }
    ],
    answer: "B",
    explanation: "Dalam hukum acara jinayah Islam, jika saksi zina kurang dari 4 orang pria adil (misalnya hanya 3 orang), maka kesaksian mereka batal dan ketiga saksi tersebut secara hukum dianggap sebagai penuduh zina palsu (qadzaf), sehingga masing-masing dijatuhi cambuk 80 kali."
  },
  {
    id: 12,
    category: "Sariqah",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis apakah had sariqah dapat dijatuhkan pada pengambilan barang yang diletakkan di tempat terbuka",
    stimulus: "Seseorang mengambil laptop mahal milik pengunjung kafe yang ditinggalkan tergeletak begitu saja di atas bangku taman umum tanpa ada yang menjaga.",
    question: "Apakah pelaku pengambilan laptop tersebut dijatuhi hukuman had potong tangan?",
    options: [
      { key: "A", text: "Ya, karena harga laptop melebihi nishab seperempat dinar emas" },
      { key: "B", text: "Tidak, karena barang diambil di tempat terbuka dan tidak memenuhi syarat hirz (tempat penyimpanan yang aman); hukumannya adalah ta'zir" },
      { key: "C", text: "Ya, karena setiap barang yang diambil tanpa izin pemiliknya wajib dipotong tangan" },
      { key: "D", text: "Tidak, karena barang yang berada di tempat terbuka otomatis menjadi harta temuan (luqathah)" }
    ],
    answer: "B",
    explanation: "Syarat utama penerapan had potong tangan pencurian (sariqah) adalah barang harus diambil dari hirz (tempat penyimpanan yang layak/aman). Barang yang tergeletak di tempat terbuka bukan di dalam hirz, sehingga had potong tangan gugur dan diganti ta'zir."
  },
  {
    id: 13,
    category: "Sariqah",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis pengaruh hubungan keluarga (orang tua dan anak) terhadap penerapan had pencurian",
    stimulus: "Seorang ayah mengambil uang tunai dalam jumlah besar di dalam brankas terkunci milik anak kandungnya secara diam-diam tanpa izin sang anak untuk kebutuhan pribadinya.",
    question: "Bagaimanakah kedudukan hukum had sariqah (potong tangan) terhadap ayah tersebut?",
    options: [
      { key: "A", text: "Ayah wajib dipotong tangan kanannya karena mencuri dari brankas terkunci" },
      { key: "B", text: "Had potong tangan gugur bagi ayah karena adanya syubhat kepemilikan ('anta wa maluka li-abika'), namun tetap berkewajiban mengembalikan dan bisa dita'zir" },
      { key: "C", text: "Sang anak yang dijatuhi hukuman cambuk karena melaporkan ayahnya" },
      { key: "D", text: "Ayah dihukum buang selama dua tahun di luar kota" }
    ],
    answer: "B",
    explanation: "Had potong tangan tidak diberlakukan atas orang tua yang mengambil harta anaknya berdasarkan sabda Nabi: 'Engkau dan hartamu adalah milik ayahmu'. Adanya syubhat hak nafkah dan kepemilikan menggugurkan had hudud."
  },
  {
    id: 14,
    category: "Sariqah",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis pengaruh keadaan darurat dan maqashid syariah terhadap penerapan had pencurian",
    stimulus: "Pada masa paceklik kelaparan yang dahsyat, seorang kepala keluarga yang anak-anaknya sekarat karena tidak makan tiga hari terpaksa mencuri sekarung gandum dari gudang saudagar kaya.",
    question: "Berdasarkan prinsip maqashid syariah dan keteladanan Khalifah Umar bin Khattab, keputusan hukum yang tepat adalah...",
    options: [
      { key: "A", text: "Had potong tangan tetap dijalankan secara mutlak tanpa memandang kondisi kelaparan" },
      { key: "B", text: "Had potong tangan digugurkan demi memelihara jiwa (hifdz an-nafs) dalam kondisi darurat, dan pelaku hanya diwajibkan mengganti harga gandum saat sudah mampu" },
      { key: "C", text: "Pelaku dihukum mati karena mencuri dalam jumlah banyak" },
      { key: "D", text: "Pemilik gudang yang dipotong tangannya karena menimbun bahan pangan" }
    ],
    answer: "B",
    explanation: "Keadaan darurat kelaparan menggugurkan had potong tangan, sebagaimana ijtihad Umar bin Khattab pada tahun paceklik (amur ramadah). Menjaga kelangsungan jiwa (hifdz an-nafs) lebih didahulukan daripada menjaga harta (hifdz al-mal)."
  },
  {
    id: 15,
    category: "Sariqah",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis kedudukan hukum pencurian benda yang tidak bernilai menurut syariat",
    stimulus: "Seseorang menyelinap ke gudang dan mencuri sepuluh botol minuman keras (khamr) impor berharga puluhan juta rupiah milik seorang pedagang.",
    question: "Kedudukan hukum penerapan had sariqah (potong tangan) pada kasus tersebut adalah...",
    options: [
      { key: "A", text: "Wajib dipotong tangan karena nilainya puluhan juta rupiah" },
      { key: "B", text: "Tidak dijatuhi had potong tangan karena khamr bukan harta yang bernilai secara syar'i (bukan mal mutaqawwam), namun pelaku dikenai ta'zir" },
      { key: "C", text: "Pelaku dihukum qishash karena membawa barang berbahaya" },
      { key: "D", text: "Pelaku dan pemilik khamr wajib dirajam bersama-sama" }
    ],
    answer: "B",
    explanation: "Syarat barang yang dicuri agar terkena had potong tangan harus berupa 'mal mutaqawwam' (harta bernilai sah menurut syariat). Khamr, bangkai, dan babi tidak bernilai dalam pandangan syariat Islam, sehingga had sariqah tidak berlaku."
  },
  {
    id: 16,
    category: "Sariqah",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan putusan atas pencurian yang nilainya tidak mencapai batas minimal (nishab)",
    stimulus: "Seorang pemuda tertangkap basah mencuri seekor ayam seharga Rp50.000 dari kandang tertutup milik tetangganya. Nilai tersebut jauh di bawah nishab pencurian (1/4 dinar emas atau setara kira-kira 1 gram emas murni).",
    question: "Putusan hakim peradilan Islam terhadap pemuda tersebut adalah...",
    options: [
      { key: "A", text: "Dijatuhi hukuman potong tangan kanan" },
      { key: "B", text: "Bebas dari had potong tangan, tetapi dikenai hukuman ta'zir yang mendidik dan wajib mengembalikan ayam tersebut" },
      { key: "C", text: "Dikenai hukuman cambuk 80 kali" },
      { key: "D", text: "Dikenai denda sebesar diyat unta" }
    ],
    answer: "B",
    explanation: "Pencurian barang yang nilainya tidak mencapai nishab (1/4 dinar emas) tidak dikenai had potong tangan, melainkan dikenai sanksi ta'zir dan kewajiban mengembalikan barang curian atau mengganti nilainya."
  },
  {
    id: 17,
    category: "Sariqah & Khiyanah",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Membedakan sariqah dan penggelapan amanah (khiyanah) pada pengurus yang menguasai barang",
    stimulus: "Bendahara panitia pembangunan masjid membawa kabur uang kas kasir sebesar Rp20 juta yang dipercayakan kepadanya untuk dibelanjakan semen.",
    question: "Perbuatan bendahara tersebut dikategorikan sebagai apa dan bagaimana sanksinya dalam fikih?",
    options: [
      { key: "A", text: "Sariqah (pencurian); dikenai sanksi had potong tangan kanan" },
      { key: "B", text: "Khiyanah (penggelapan amanah); tidak dipotong tangan, melainkan dikenai sanksi ta'zir dan kewajiban mengembalikan uang kas" },
      { key: "C", text: "Hirabah (perampokan); dikenai hukuman potong tangan dan kaki bersilang" },
      { key: "D", text: "Bughat; diperangi oleh masyarakat umum" }
    ],
    answer: "B",
    explanation: "Khiyanah adalah penggelapan barang yang sudah berada di bawah kekuasaan atau titipan pelaku secara sah. Karena barang tidak diambil dari hirz orang lain secara sembunyi-sembunyi, had potong tangan tidak berlaku, melainkan dihukum ta'zir."
  },
  {
    id: 18,
    category: "Hirabah",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Mengklasifikasikan jarimah dan menentukan sanksi pada perampokan bersenjata di jalan tanpa pembunuhan",
    stimulus: "Sekelompok pembegal bersenjata tajam mencegat mobil pedagang di jalan tol sepi, menodong korban, dan merampas perhiasan serta uang tunai ratusan juta rupiah tanpa melukai atau membunuh korbannya.",
    question: "Berdasarkan QS. Al-Ma'idah ayat 33, sanksi had hirabah yang tepat bagi para pembegal tersebut adalah...",
    options: [
      { key: "A", text: "Dihukum mati dan disalib" },
      { key: "B", text: "Dipotong tangan dan kaki mereka secara bersilang (tangan kanan dan kaki kiri)" },
      { key: "C", text: "Hanya dipenjara selama enam bulan" },
      { key: "D", text: "Dicambuk 100 kali dan diasingkan" }
    ],
    answer: "B",
    explanation: "Ketentuan hukuman hirabah: jika merampas harta tanpa membunuh, sanksinya adalah dipotong tangan dan kakinya secara bertimbal balik/silang (tangan kanan dan kaki kiri)."
  },
  {
    id: 19,
    category: "Hirabah",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan sanksi had hirabah yang disertai pembunuhan dan perampasan harta",
    stimulus: "Kawanan bajak laut bersenjata api menyerbu kapal nelayan, membunuh nakhoda kapal secara kejam, lalu menjarah seluruh muatan ikan dan mesin perahu.",
    question: "Sanksi had hirabah yang dijatuhkan bagi kawanan yang membunuh sekaligus menjarah harta tersebut adalah...",
    options: [
      { key: "A", text: "Dipotong tangan dan kakinya secara bersilang" },
      { key: "B", text: "Dihukum mati kemudian disalib di tempat terbuka" },
      { key: "C", text: "Diasingkan ke pulau terpencil" },
      { key: "D", text: "Wajib membayar diyat mughallazah tanpa hukuman fisik" }
    ],
    answer: "B",
    explanation: "Pelaku hirabah yang membunuh sekaligus mengambil harta korbannya dijatuhi sanksi terberat: dihukum mati lalu disalib di tempat umum sebagai peringatan keras bagi masyarakat."
  },
  {
    id: 20,
    category: "Hirabah",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis status hukum teror di jalan yang tidak disertai pengambilan harta",
    stimulus: "Sekelompok geng motor bersenjata pedang melakukan aksi teror dengan mengacungkan senjata di jalan umum, memecahkan kaca kendaraan, dan menakut-nakuti warga yang lewat tanpa mengambil harta sepeser pun dan tanpa menewaskan korban.",
    question: "Bentuk sanksi had hirabah yang diterapkan atas perbuatan teror tersebut adalah...",
    options: [
      { key: "A", text: "Dihukum mati" },
      { key: "B", text: "Dipotong tangan kanannya" },
      { key: "C", text: "Diasingkan dari wilayah tempat tinggalnya (nafy) atau dipenjarakan" },
      { key: "D", text: "Dikenai kewajiban kaffarah puasa" }
    ],
    answer: "C",
    explanation: "Pelaku hirabah yang hanya menakut-nakuti orang yang lewat di jalan tanpa merampas harta dan tanpa membunuh, hukumannya adalah diasingkan (an yunfaw min al-ardh) atau dipenjarakan sampai bertaubat."
  },
  {
    id: 21,
    category: "Bughat",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi status kelompok bersenjata penentang pemerintah dan menentukan langkah pertama pemerintah yang sah",
    stimulus: "Sebuah faksi bersenjata mendeklarasikan penolakan terhadap kepemimpinan kepala negara yang sah dengan alasan salah tafsir ayat Al-Qur'an (ta'wil bathil) dan telah menguasai satu markas distrik militer.",
    question: "Langkah pertama yang wajib dilakukan oleh pemerintah yang sah sebelum melancarkan tindakan militer adalah...",
    options: [
      { key: "A", text: "Langsung menjatuhkan bom udara tanpa peringatan" },
      { key: "B", text: "Mengirim utusan ahli ilmu untuk berdialog, meneliti tuntutan, dan menasihati mereka agar kembali taat" },
      { key: "C", text: "Menghukum mati seluruh keluarga anggota kelompok tersebut" },
      { key: "D", text: "Menyita seluruh harta kekayaan warga sipil di wilayah itu" }
    ],
    answer: "B",
    explanation: "Tahapan menghadapi kelompok bughat (pemberontak): pertama mengirim utusan untuk mencari tahu sebab pembangkangan, berdialog meluruskan kesalahpahaman ta'wil, serta mengajak kembali taat secara damai."
  },
  {
    id: 22,
    category: "Bughat",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan perlakuan terhadap tawanan, yang terluka, yang melarikan diri, dan harta kelompok bughat",
    stimulus: "Setelah pertempuran sengit melawan kelompok bughat usai, pasukan pemerintah berhasil mengamankan medan pertempuran.",
    question: "Perlakuan syar'i yang benar terhadap tawanan, korban luka, buronan, dan harta kelompok bughat adalah...",
    options: [
      { key: "A", text: "Tawanan dieksekusi mati dan harta mereka dibagi sebagai ghanimah" },
      { key: "B", text: "Tawanan tidak boleh dibunuh, yang terluka dirawat, yang melarikan diri tidak dikejar, dan harta benda mereka tidak boleh dijadikan rampasan perang (harus dikembalikan)" },
      { key: "C", text: "Seluruh anggota bughat dijadikan budak sahaya" },
      { key: "D", text: "Harta benda bughat dibakar habis di lapangan terbuka" }
    ],
    answer: "B",
    explanation: "Prinsip perang melawan bughat berbeda dengan orang kafir harbi: memerangi bughat tujuannya menyadarkan bukan membinasakan. Maka tawanan tak boleh dibunuh, korban luka tak boleh dihabisi, buronan tak dikejar, dan hartanya bukan ghanimah."
  },
  {
    id: 23,
    category: "Peradilan Islam",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan sikap hakim yang menyidangkan perkara kerabatnya sesuai etika peradilan",
    stimulus: "Hakim Ahmad ditugaskan memimpin sidang sengketa warisan yang salah satu pihak tergugatnya adalah anak kandungnya sendiri.",
    question: "Sikap etis yang wajib diambil oleh Hakim Ahmad sesuai prinsip adab al-qadha' adalah...",
    options: [
      { key: "A", text: "Tetap menyidangkan perkara tersebut agar cepat selesai" },
      { key: "B", text: "Menolak atau mengundurkan diri dari memeriksa perkara tersebut demi menjaga objektivitas dan menghindari prasangka keberpihakan (tuhmah)" },
      { key: "C", text: "Memenangkan pihak lawannya agar dianggap hakim yang adil oleh masyarakat" },
      { key: "D", text: "Menyerahkan perkara kepada panitera tanpa sidang" }
    ],
    answer: "B",
    explanation: "Hakim dilarang menyidangkan perkara yang melibatkan orang tua, anak kandung, atau istrinya, karena adanya tuduhan keberpihakan (tuhmah). Hakim wajib mengundurkan diri dan mendelegasikan ke hakim lain."
  },
  {
    id: 24,
    category: "Peradilan Islam",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan cara mengambil putusan majelis hakim yang berbeda ijtihad",
    stimulus: "Dalam sebuah perkara perdata syariah rumit yang ditangani oleh tiga hakim majelis, terjadi perbedaan ijtihad hukum antara hakim satu dengan lainnya.",
    question: "Bagaimanakah mekanisme syar'i pengambilan putusan peradilan dalam majelis hakim yang berbeda pendapat?",
    options: [
      { key: "A", text: "Mengundi nomor koin untuk memilih salah satu pendapat" },
      { key: "B", text: "Musyawarah mufakat, dan jika tidak tercapai diambil berdasarkan suara terbanyak (mayoritas) majelis hakim" },
      { key: "C", text: "Membatalkan seluruh perkara dan membiarkan para pihak bersengketa selamanya" },
      { key: "D", text: "Meminta pendapat saksi ahli yang bukan muslim" }
    ],
    answer: "B",
    explanation: "Dalam majelis hakim, putusan diambil melalui musyawarah mufakat. Apabila terdapat silang pendapat, keputusan diambil berdasarkan suara mayoritas (suara terbanyak) anggota majelis hakim."
  },
  {
    id: 25,
    category: "Peradilan Islam",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis keabsahan putusan hakim yang bertentangan dengan nash qath'i",
    stimulus: "Seorang hakim menjatuhkan vonis bahwa seorang anak perempuan berhak menerima warisan dua kali lipat lebih banyak daripada anak laki-laki kandung dengan alasan emansipasi modern.",
    question: "Analisis terhadap keabsahan putusan hakim yang bertentangan secara eksplisit dengan nash Al-Qur'an (nash qath'i) adalah...",
    options: [
      { key: "A", text: "Putusan hakim tetap sah dan berkekuatan hukum tetap karena ijtihad hakim tidak boleh dibatalkan" },
      { key: "B", text: "Putusan hakim tersebut batal demi hukum (naqdh al-hukm) dan wajib dianulir karena bertentangan dengan nash yang qath'i" },
      { key: "C", text: "Putusan ditunda pelaksanaannya sampai lima tahun" },
      { key: "D", text: "Hakim hanya didenda membayar diyat kepada ahli waris" }
    ],
    answer: "B",
    explanation: "Putusan hakim wajib dibatalkan (naqdh al-hukm) apabila bertentangan dengan nash qath'i (Al-Qur'an/Sunnah Shahihah) atau bertentangan dengan Ijma' ulama."
  },
  {
    id: 26,
    category: "Jarimah Ta'zir",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Mengklasifikasikan jarimah yang sanksinya tidak ditetapkan tegas dalam nash dan menentukan bentuk sanksinya",
    stimulus: "Seseorang tertangkap mengedarkan video konten pornografi di lingkungan sekolah dan melakukan penipuan daring (online). Kedua perbuatan tersebut tidak memiliki sanksi batasan fisik tertentu dalam Al-Qur'an maupun Hadis.",
    question: "Klasifikasi tindak pidana dan penentuan sanksi hukum atas perbuatan tersebut adalah...",
    options: [
      { key: "A", text: "Jarimah Hudud; dikenai hukum potong tangan" },
      { key: "B", text: "Jarimah Qishash; pelaku wajib dibunuh" },
      { key: "C", text: "Jarimah Ta'zir; bentuk dan kadar hukumannya diserahkan kepada ketetapan hakim / penguasa demi kemaslahatan umum" },
      { key: "D", text: "Jarimah Kaffarah; pelaku hanya wajib berpuasa tiga hari" }
    ],
    answer: "C",
    explanation: "Tindak pidana yang sanksinya tidak ditentukan secara pasti oleh nash disebut Jarimah Ta'zir. Hakim atau pemerintah (ulil amri) berhak menentukan sanksi yang proporsional (penjara, denda, kerja sosial, cambuk ringan) sesuai kemaslahatan."
  },
  {
    id: 27,
    category: "Pembunuhan & Qishash",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan putusan atas pembunuhan sengaja yang dilakukan orang tua terhadap anak kandungnya",
    stimulus: "Seorang ayah yang emosi memukul kepala anak kandungnya hingga tewas seketika menggunakan senjata tajam.",
    question: "Berdasarkan hadis Rasulullah SAW mengenai kedudukan orang tua terhadap anak, putusan hukum yang dijatuhkan kepada ayah tersebut adalah...",
    options: [
      { key: "A", text: "Ayah dijatuhi hukuman mati (qishash)" },
      { key: "B", text: "Ayah tidak diqishash ('la yuqtalu walidun bi waladihi'), tetapi wajib membayar diyat mughallazah kepada ahli waris korban lainnya dan dijatuhi hukuman ta'zir berat" },
      { key: "C", text: "Ayah dibebaskan tanpa sanksi apa pun" },
      { key: "D", text: "Ayah hanya disuruh istighfar seratus kali" }
    ],
    answer: "B",
    explanation: "Rasulullah SAW bersabda: 'Orang tua tidak dibunuh (diqishash) karena membunuh anaknya'. Sebagai gantinya, ayah wajib membayar diyat mughallazah kepada ahli waris korban (selain dirinya) dan dipenjara/dita'zir berat."
  },
  {
    id: 28,
    category: "Sariqah",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan putusan atas pencurian yang dilakukan pelaku yang belum baligh",
    stimulus: "Seorang anak berusia sepuluh tahun mencuri perhiasan emas senilai 50 juta rupiah dari etalase toko perhiasan.",
    question: "Bagaimanakah putusan hukum syariat terhadap anak tersebut?",
    options: [
      { key: "A", text: "Dipenjara seumur hidup" },
      { key: "B", text: "Dipotong tangan kanannya karena telah mencapai nishab" },
      { key: "C", text: "Gugur sanksi had potong tangan karena belum baligh (belum mukallaf), namun diberi sanksi edukatif (ta'zir pembinaan) dan walinya wajib mengembalikan barang curian" },
      { key: "D", text: "Dikenai hukuman cambuk 100 kali" }
    ],
    answer: "C",
    explanation: "Anak yang belum baligh belum terkena taklif hukum pidana had ('rufi'al qalamu 'an tsalatsin'). Had potong tangan tidak berlaku bagi anak-anak, melainkan pembinaan edukatif serta ganti rugi ditanggung oleh walinya."
  },
  {
    id: 29,
    category: "Peradilan Islam",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan langkah hakim pada gugatan yang penggugatnya tidak memiliki alat bukti",
    stimulus: "Rudi menggugat Anton di hadapan hakim bahwa Anton memiliki utang Rp10 juta yang belum dibayar. Namun Rudi sama sekali tidak memiliki kuitansi, saksi, maupun bukti transfer. Anton membantah tuduhan utang tersebut.",
    question: "Sesuai kaidah hukum acara peradilan Islam, langkah yang harus diambil hakim adalah...",
    options: [
      { key: "A", text: "Langsung memenjarakan tergugat Anton" },
      { key: "B", text: "Meminta tergugat (Anton) untuk bersumpah; jika Anton bersumpah bahwa ia tidak berutang, maka gugatan Rudi ditolak" },
      { key: "C", text: "Menghukum cambuk penggugat Rudi karena menuduh" },
      { key: "D", text: "Membagi dua uang Rp10 juta tersebut kepada keduanya" }
    ],
    answer: "B",
    explanation: "Kaidah peradilan: 'Al-bayyinatu 'ala al-mudda'i wal yaminu 'ala man ankara' (Bukti wajib bagi penggugat, dan sumpah wajib bagi yang mengingkari/tergugat). Bila penggugat nihil bukti, tergugat diminta bersumpah untuk mematahkan gugatan."
  },
  {
    id: 30,
    category: "Pembunuhan & Diyat",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Membedakan bentuk diyat dan pihak yang menanggungnya pada pembunuhan sengaja yang dimaafkan serta pembunuhan karena kelalaian",
    stimulus: "Dalam fikih jinayah, bentuk diyat dan pihak penanggungnya dibedakan secara tegas sesuai tingkat kesalahan pelaku.",
    question: "Perbedaan yang tepat antara diyat pembunuhan sengaja yang dimaafkan dan pembunuhan karena kelalaian adalah...",
    options: [
      { key: "A", text: "Pembunuhan sengaja dikenai diyat mukhaffafah dicicil keluarga; pembunuhan kelalaian dikenai diyat mughallazah tunai" },
      { key: "B", text: "Pembunuhan sengaja yang dimaafkan dikenai Diyat Mughallazah yang dibayar tunai oleh pelaku sendiri; sedangkan pembunuhan kelalaian dikenai Diyat Mukhaffafah yang ditanggung 'aqilah (keluarga) dicicil 3 tahun" },
      { key: "C", text: "Keduanya sama-sama ditanggung oleh kas negara (Baitul Mal)" },
      { key: "D", text: "Pembunuhan kelalaian tidak memiliki kewajiban diyat sama sekali" }
    ],
    answer: "B",
    explanation: "Diyat pembunuhan sengaja yang dimaafkan bersifat mughallazah (berat) dan wajib dibayar tunai dari harta pelaku sendiri. Sedangkan pembunuhan kelalaian bersifat mukhaffafah (ringan) dan ditanggung oleh 'aqilah dicicil selama 3 tahun."
  },
  {
    id: 31,
    category: "Pembunuhan & Diyat",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis akibat pemaafan ahli waris terhadap qishash dan diyat pada pembunuhan sengaja",
    stimulus: "Dalam kasus pembunuhan sengaja, keluarga korban (wali darah) memiliki otoritas penuh terhadap hukuman qishash.",
    question: "Pernyataan manakah yang BENAR mengenai akibat hukum dari pemaafan wali darah korban? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Jika seluruh ahli waris memaafkan qishash tanpa menuntut diyat, pelaku bebas murni dari qishash dan diyat" },
      { key: "B", text: "Jika ahli waris memaafkan qishash dengan menuntut diyat, maka hukuman qishash gugur dan berubah menjadi kewajiban Diyat Mughallazah" },
      { key: "C", text: "Jika salah satu saja dari beberapa ahli waris memaafkan qishash, maka hukuman qishash otomatis gugur bagi pelaku" },
      { key: "D", text: "Pemaafan ahli waris tidak memiliki pengaruh apa pun terhadap pelaksanaan eksekusi qishash" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Pernyataan A, B, dan C benar. Pemaafan wali darah menggugurkan qishash menjadi diyat mughallazah. Jika dimaafkan total tanpa diyat, pelaku bebas dari sanksi perdata. Jika ada beberapa ahli waris dan satu orang saja memaafkan, hak qishash langsung gugur demi menghargai pemaafan."
  },
  {
    id: 32,
    category: "Zina",
    type: "PGK",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Menyebutkan sanksi pezina ghairu muhshan menurut mazhab Syafi'i",
    stimulus: "Fikih Mazhab Syafi'i merumuskan rincian hukuman bagi pelaku zina berstatus ghairu muhshan (belum pernah menikah sah) secara komprehensif berdasarkan nash hadis shahih.",
    question: "Sanksi apa sajakah yang dijatuhkan kepada pelaku zina ghairu muhshan menurut Mazhab Syafi'i? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Didera (dicambuk) sebanyak 100 kali" },
      { key: "B", text: "Diasingkan (taghrib) selama 1 tahun penuh" },
      { key: "C", text: "Jarak pengasingan sekurang-kurangnya mencapai jarak masafatul qashr (jarak boleh qashar shalat, sekitar 80 km)" },
      { key: "D", text: "Dilempari batu hingga meninggal dunia (rajam)" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Menurut Mazhab Syafi'i, had zina ghairu muhshan ada dua: didera 100 kali dan diasingkan (taghrib) selama 1 tahun ke tempat yang jaraknya minimal jarak boleh meng-qashar shalat. Pilihan D adalah hukuman untuk muhshan."
  },
  {
    id: 33,
    category: "Zina",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Mengidentifikasi alat bukti sah zina dan menilai kecukupan foto serta kehamilan sebagai bukti",
    stimulus: "Penerapan hukum had zina menuntut kehati-hatian tingkat tinggi untuk melindungi kehormatan kaum muslimin dari fitnah.",
    question: "Pernyataan manakah yang TEPAT mengenai pembuktian tindak pidana zina dalam fikih Islam? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Zina dapat terbukti secara sah melalui kesaksian empat orang laki-laki muslim yang adil dan melihat langsung kejadiannya" },
      { key: "B", text: "Pengakuan sukarela dari pelaku zina yang dinyatakan sebanyak empat kali di hadapan hakim dapat menjadi alat bukti sah" },
      { key: "C", text: "Foto atau rekaman video digital serta kehamilan saja tidak cukup kuat untuk menjatuhkan had zina karena mengandung syubhat pemalsuan atau paksaan" },
      { key: "D", text: "Kesaksian satu orang wanita sudah cukup untuk menjatuhkan had rajam bagi pelaku zina muhshan" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A, B, dan C benar. Bukti zina yang diakui secara qath'i adalah 4 saksi pria adil atau pengakuan 4 kali. Bukti elektronik dan kehamilan mengandung syubhat sehingga tidak bisa dipakai menjatuhkan had rajam/cambuk."
  },
  {
    id: 34,
    category: "Qadzaf & Li'an",
    type: "PGK",
    level: "C3 (Menerapkan)",
    kategori_kisi: "LOTS",
    indikator: "Menentukan sanksi qadzaf dan cara penuduh terbebas dari had",
    stimulus: "Tuduhan zina terhadap seorang muslim yang baik memiliki ancaman sanksi yang sangat keras dalam Al-Qur'an.",
    question: "Manakah pernyataan yang BENAR mengenai sanksi qadzaf dan hal yang membebaskan penuduh dari had? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Penuduh terbebas dari had qadzaf jika berhasil menghadirkan empat orang saksi pria yang adil" },
      { key: "B", text: "Penuduh terbebas dari had qadzaf jika pihak tertuduh mengakui kebenaran perzinaan tersebut" },
      { key: "C", text: "Suami yang menuduh istrinya berzina dapat terbebas dari had qadzaf dengan melakukan sumpah Li'an" },
      { key: "D", text: "Sanksi qadzaf adalah dipotong tangan dan membayar diyat penuh" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A, B, dan C adalah sebab-sebab penggugur had qadzaf bagi penuduh. Pilihan D salah karena sanksi qadzaf adalah 80 cambukan, penolakan kesaksian, dan dicap fasik."
  },
  {
    id: 35,
    category: "Sariqah",
    type: "PGK",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi syarat penerapan had sariqah",
    stimulus: "Hukuman potong tangan bagi pencuri (sariqah) memiliki syarat-syarat yang sangat ketat agar tidak terjadi kezaliman hukum.",
    question: "Syarat-syarat apa sajakah yang harus dipenuhi agar had potong tangan dapat dijatuhkan? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Pelaku pencurian sudah berstatus mukallaf (baligh dan berakal sehat)" },
      { key: "B", text: "Barang yang dicuri mencapai nishab (senilai minimal seperempat dinar emas)" },
      { key: "C", text: "Barang diambil secara sembunyi-sembunyi dari tempat penyimpanan yang aman (hirz)" },
      { key: "D", text: "Barang yang dicuri berstatus milik bersama antara pelaku dan korban" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A, B, dan C adalah syarat sah had sariqah. Jika barang milik bersama (pilihan D), terdapat syubhat kepemilikan yang menggugurkan had potong tangan."
  },
  {
    id: 36,
    category: "Sariqah",
    type: "PGK",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi hal-hal yang menggugurkan had sariqah",
    stimulus: "Dalam kondisi tertentu, hukuman had potong tangan bagi pencuri bisa gugur dan beralih ke hukuman ta'zir.",
    question: "Hal-hal apa sajakah yang dapat menggugurkan pelaksanaan had potong tangan? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Nilai barang yang dicuri kurang dari nishab seperempat dinar emas" },
      { key: "B", text: "Pencurian dilakukan dalam kondisi bencana darurat kelaparan demi mempertahankan hidup" },
      { key: "C", text: "Barang yang dicuri merupakan benda yang tidak bernilai syariat (misal khamr atau babi)" },
      { key: "D", text: "Pencuri mengaku bertaubat saat barang bukti sudah disita di pengadilan" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A, B, dan C menggugurkan had potong tangan. Pilihan D salah karena tobat setelah tertangkap dan diadili tidak menggugurkan had sariqah."
  },
  {
    id: 37,
    category: "Hirabah",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "HOTS",
    indikator: "Menganalisis pengaruh tobat sebelum tertangkap terhadap had hirabah dan hak korban",
    stimulus: "Al-Qur'an surat Al-Ma'idah ayat 34 memberikan pengecualian istimewa bagi para perampok/pembegal yang bertaubat dengan sungguh-sungguh sebelum mereka tertangkap oleh aparat.",
    question: "Bagaimanakah kedudukan hukum bagi pelaku hirabah yang bertaubat sebelum tertangkap? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Gugur sanksi had hirabah (seperti hukuman mati, disalib, potong silang, dan pengasingan)" },
      { key: "B", text: "Hak adami korban (tuntutan qishash atas pembunuhan dan ganti rugi harta yang dirampas) tetap berlaku kecuali dimaafkan oleh korban/ahli waris" },
      { key: "C", text: "Tobat sebelum tertangkap secara otomatis menghapus seluruh hak ganti rugi materiil korban" },
      { key: "D", text: "Pelaku wajib menyerahkan diri kepada penguasa dan berdamai dengan masyarakat" }
    ],
    answer: ["A", "B", "D"],
    explanation: "A, B, dan D tepat. Berdasarkan QS. Al-Ma'idah: 34, tobat sebelum tertangkap menggugurkan hak Allah (had hirabah), namun hak adami (qishash dan pengembalian harta korban) tetap melekat pada pelaku sampai diselesaikan dengan korban."
  },
  {
    id: 38,
    category: "Bughat & Hirabah",
    type: "PGK",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Membedakan bughat dan hirabah dari segi tujuan dan unsurnya",
    stimulus: "Meskipun sama-sama menggunakan kekuatan senjata, bughat dan hirabah memiliki klasifikasi dan penanganan hukum yang sangat berlainan dalam fikih.",
    question: "Pernyataan manakah yang BENAR membedakan antara bughat dan hirabah? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Kelompok bughat memiliki alasan penafsiran politis/agama (ta'wil) yang melandasi pembangkangannya terhadap pemerintah" },
      { key: "B", text: "Pelaku hirabah murni bertujuan kriminal untuk merampas harta atau menimbulkan teror di jalan tanpa ta'wil" },
      { key: "C", text: "Bughat dipimpin oleh seorang pemimpin/amir dan memiliki kekuatan terorganisir untuk menggulingkan kekuasaan sah" },
      { key: "D", text: "Harta kelompok bughat yang dirampas dalam perang otomatis berstatus sebagai harta rampasan perang (ghanimah)" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A, B, dan C adalah perbedaan mendasar. Pilihan D salah karena harta bughat haram dijadikan ghanimah dan wajib dikembalikan kepada pemiliknya."
  },
  {
    id: 39,
    category: "Peradilan Islam",
    type: "PGK",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi prinsip etika hakim (adab al-qadhi)",
    stimulus: "Seorang hakim (qadhi) memegang amanah menegakkan keadilan Ilahi di muka bumi, sehingga dituntut mematuhi kode etik yang luhur.",
    question: "Prinsip-prinsip etika manakah yang wajib dipatuhi oleh seorang hakim muslim? (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Memperlakukan kedua belah pihak yang bersengketa secara adil dan setara dalam pandangan mata, cara berbicara, dan tempat duduk di persidangan" },
      { key: "B", text: "Dilarang memutus perkara saat berada dalam kondisi emosi marah, lapar yang sangat, mengantuk, atau cemas berlebih" },
      { key: "C", text: "Haram menerima hadiah atau suap (risywah) dari pihak-pihak yang sedang berperkara" },
      { key: "D", text: "Boleh menerima jamuan makan khusus dari salah satu pihak yang berperkara secara rahasia" }
    ],
    answer: ["A", "B", "C"],
    explanation: "A, B, dan C adalah kode etik fundamental (adab al-qadhi). Pilihan D adalah larangan keras karena mengarah pada suap/gratifikasi (risywah)."
  },
  {
    id: 40,
    category: "Peradilan Islam",
    type: "PGK",
    level: "C2 (Memahami)",
    kategori_kisi: "LOTS",
    indikator: "Mengidentifikasi macam-macam hakim dalam peradilan Islam dan wewenangnya",
    stimulus: "Sistem peradilan Islam klasik memiliki berbagai tingkatan dan kekhususan lembaga peradilan untuk melayani kebutuhan masyarakat.",
    question: "Identifikasi jenis hakim dan wewenangnya yang BENAR dalam sejarah peradilan Islam adalah... (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Qadhi: Hakim peradilan umum yang menangani sengketa perdata, pidana jinayah, dan keluarga" },
      { key: "B", text: "Muhtasib: Hakim pengawas ketertiban umum, takaran/timbangan di pasar, dan moralitas sosial (hisbah)" },
      { key: "C", text: "Wali al-Mazalim: Mahkamah tinggi untuk mengadili penyalahgunaan wewenang dan kezaliman yang dilakukan oleh pejabat negara atau aparat militer" },
      { key: "D", text: "Muhakkam: Hakim penengah (arbitrase) yang dipilih sukarela oleh kedua pihak yang bersengketa untuk menyelesaikan urusan perdata" }
    ],
    answer: ["A", "B", "C", "D"],
    explanation: "Semua pilihan A, B, C, dan D benar! Qadhi (peradilan umum), Muhtasib (wilayatul hisbah/pasar & ketertiban), Wali Mazalim (pengadilan kesewenang-wenangan penguasa), dan Muhakkam (wasit arbitrase)."
  }
];

// ==========================================
// DATA KISI-KISI & SOAL BIOLOGI KELAS XI (PAS GANJIL 2026-2027)
// Topik: Sel & Transpor Membran, Jaringan Tumbuhan & Hewan, Sistem Peredaran Darah, Sistem Pernapasan, Sistem Pencernaan, Sistem Ekskresi

const BIOLOGI_SUMMARY = {
  title: "Ringkasan Kilat Biologi Kelas XI (PAS Ganjil)",
  sections: [
    {
      category: "1. Sel & Transpor Membran",
      points: [
        "**Organel Sel & Fungsinya**:",
        "  • **Mitokondria**: Tempat respirasi seluler pembentuk energi (ATP), memiliki membran ganda dan krista.",
        "  • **Ribosom**: Tempat sintesis protein; dapat menempel pada RE kasar atau melayang bebas di sitosol.",
        "  • **Retikulum Endoplasma (RE)**: RE Kasar (ditempeli ribosom) untuk sintesis dan transportasi protein sekresi; RE Halus untuk sintesis lipid, metabolisme karbohidrat, dan detoksifikasi racun.",
        "  • **Badan Golgi (Aparatus Golgi)**: Modifikasi, pengemasan (glikosilasi), dan sekresi makromolekul, serta pembentukan lisosom.",
        "  • **Lisosom**: Kantong enzim hidrolitik untuk pencernaan intraseluler, autofagi, dan autolisis (hanya pada sel hewan).",
        "  • **Perbedaan Sel Hewan vs Tumbuhan**: Sel tumbuhan memiliki dinding sel (selulosa), plastida/kloroplas, dan vakuola sentral besar; sel hewan memiliki sentriol/sentrosom dan lisosom.",
        "**Komponen Membran Sel (Model Mosaik Fluida)**:",
        "  • **Fosfolipid Bilayer**: Kepala hidrofilik (polar menghadap luar/dalam) dan ekor asam lemak hidrofobik (nonpolar menghadap ke dalam).",
        "  • **Protein Membran**: Protein Integral (menembus lapisan lipid) sebagai kanal/pompa transport; Protein Perifer (menempel di permukaan).",
        "  • **Karbohidrat**: Glikolipid (berikatan dengan lipid) dan Glikoprotein (berikatan dengan protein) sebagai penanda pengenal sel (*cell recognition*).",
        "  • **Kolesterol**: Mengatur fluiditas membran pada berbagai suhu.",
        "**Transpor Membran**:",
        "  • **Transpor Pasif** (tanpa ATP, menuruni gradien konsentrasi): Difusi Sederhana (gas O2, CO2), Difusi Terfasilitasi (bantuan protein kanal/carrier, misal glukosa), dan Osmosis.",
        "  • **Osmosis**: Perpindahan pelarut (air) dari hipotonik (konsentrasi zat terlarut rendah/pelarut tinggi) ke hipertonik melalui membran semipermeabel.",
        "    - Sel tumbuhan di larutan hipertonik → **Plasmolisis** (lepasnya membran dari dinding sel); di larutan hipotonik → **Turgid**.",
        "    - Sel darah merah (eritrosit) di larutan hipertonik → **Krenasi** (mengkerut); di larutan hipotonik → **Hemolisis/Lisis** (pecah).",
        "  • **Transpor Aktif** (butuh energi ATP, melawan gradien konsentrasi): Pompa Natrium-Kalium ($3Na^+$ keluar, $2K^+$ masuk), Endositosis (fagositosis & pinositosis), dan Eksositosis."
      ]
    },
    {
      category: "2. Jaringan Tumbuhan & Hewan",
      points: [
        "**Jaringan Tumbuhan**:",
        "  • **Jaringan Meristem** (aktif membelah embrional): Meristem Apikal (ujung akar/batang untuk pertumbuhan primer/memanjang), Meristem Lateral/Kambium (pertumbuhan sekunder/menebal pada dikotil), dan Meristem Interkalar (pada ruas rumput-rumputan).",
        "  • **Jaringan Pengangkut**:",
        "    - **Xilem**: Mengangkut air dan mineral dari akar ke daun. Komponen utamanya berupa sel mati dengan dinding sekunder berlignin tebal (trakea, trakeid, serabut xilem) dan parenkim xilem.",
        "    - **Floem**: Mengangkut hasil fotosintesis dari daun ke seluruh tubuh tumbuhan. Tersusun atas sel hidup: pembuluh tapis (tanpa inti saat dewasa), sel pengiring (*companion cell* yang bernukleus), serabut floem, dan parenkim floem.",
        "**Jaringan Hewan**:",
        "  • **Jaringan Epitel**: Melapisi permukaan organ. Epitel pipih selapis (difusi di alveolus & endotel kapiler), epitel kubus selapis (sekresi/absorpsi di tubulus ginjal), epitel silindris selapis bersilia (saluran pernapasan/oviduk).",
        "  • **Jaringan Otot**:",
        "    - **Otot Lurik/Rangka**: Bentuk silindris panjang, berinti banyak di tepi, memiliki garis gelap-terang (lurik), bekerja sadar (*volunter*), cepat lelah.",
        "    - **Otot Polos**: Bentuk gelendong berujung runcing, 1 inti di tengah, tidak lurik, bekerja tidak sadar (*involunter*), tidak mudah lelah (pada dinding organ dalam: lambung, usus, pembuluh darah).",
        "    - **Otot Jantung**: Bentuk silindris bercabang (*anastomosis*), 1-2 inti di tengah, memiliki diskus interkalaris, bekerja ritmis dan tidak sadar (*involunter*)."
      ]
    },
    {
      category: "3. Sistem Peredaran Darah Manusia",
      points: [
        "**Komponen Darah**:",
        "  • **Plasma Darah (55%)**: Air (90%), protein plasma (albumin, globulin, fibrinogen), glukosa, elektrolit, hormon, dan zat sisa metabolit.",
        "  • **Eritrosit (Sel Darah Merah)**: Bikonkaf, anukleat (tanpa inti), mengandung **Hemoglobin (Hb)** yang tersusun dari 4 rantai globin dan 4 gugus heme beratom $Fe^{2+}$ yang berikatan reversibel dengan $O_2$ ($Hb + 4O_2 \\rightleftharpoons Hb(O_2)_4$).",
        "  • **Leukosit (Sel Darah Putih)**: Memiliki inti, fungsi imunitas/fagositosis (Neutrofil, Eosinofil, Basofil, Limfosit B & T, Monosit).",
        "  • **Trombosit**: Keping darah anukleat untuk pembekuan darah (tromboplastin + ion $Ca^{2+}$ + vit K mengubah protrombin menjadi trombin; trombin mengubah fibrinogen menjadi benang fibrin).",
        "**Golongan Darah Sistem ABO & Rhesus**:",
        "  • Golongan A: Aglutinogen A, Aglutinin anti-B (menggumpal dengan serum anti-A).",
        "  • Golongan B: Aglutinogen B, Aglutinin anti-A (menggumpal dengan serum anti-B).",
        "  • Golongan AB: Aglutinogen A & B, tidak punya aglutinin (menggumpal dengan serum anti-A dan anti-B).",
        "  • Golongan O: Tidak ada aglutinogen, memiliki aglutinin anti-A & anti-B (tidak menggumpal dengan serum anti-A maupun anti-B).",
        "  • Rhesus: Menggumpal dengan anti-D = $Rh^+$; tidak menggumpal = $Rh^-$.",
        "**Anatomi Jantung & Aliran Darah**:",
        "  • **Ventrikel Kiri (Bilik Kiri)** memiliki miokardium paling tebal karena memompa darah bertekanan tinggi ke seluruh tubuh melalui aorta.",
        "  • **Peredaran Darah Besar**: Ventrikel Kiri $\\to$ Aorta $\\to$ Arteri $\\to$ Kapiler seluruh tubuh $\\to$ Vena kava $\\to$ Atrium Kanan.",
        "  • **Peredaran Darah Kecil**: Ventrikel Kanan $\\to$ Arteri Pulmonalis $\\to$ Kapiler paru-paru $\\to$ Vena Pulmonalis $\\to$ Atrium Kiri."
      ]
    },
    {
      category: "4. Sistem Pernapasan Manusia",
      points: [
        "**Mekanisme Pernapasan (Inspirasi & Ekspirasi)**:",
        "  • **Inspirasi Dada**: Otot antartulang rusuk luar (*interkostalis eksternal*) berkontraksi $\\to$ tulang rusuk terangkat $\\to$ rongga dada membesar $\\to$ volume paru-paru membesar $\\to$ tekanan udara intrapulmoner turun lebih rendah dari atmosfer $\\to$ udara luar masuk.",
        "  • **Inspirasi Perut**: Otot diafragma berkontraksi mendatar $\\to$ rongga dada membesar $\\to$ udara masuk.",
        "  • **Ekspirasi**: Otot relaksasi $\\to$ rongga dada mengecil $\\to$ tekanan udara paru meningkat $\\to$ udara terdorong keluar.",
        "**Struktur & Pertukaran Gas Alveolus**:",
        "  • Alveolus berstruktur epitel pipih selapis yang sangat tipis (~0,2 µm), lembap, dikelilingi kapiler darah padat, dan luas permukaan sangat besar (~100 $m^2$).",
        "  • **Pertukaran Gas Berdasarkan Tekanan Parsial**:",
        "    - O2 berdifusi dari alveolus ($P_{O_2} \\approx 104$ mmHg) ke kapiler darah ($P_{O_2} \\approx 40$ mmHg).",
        "    - CO2 berdifusi dari kapiler darah ($P_{CO_2} \\approx 45$ mmHg) ke alveolus ($P_{CO_2} \\approx 40$ mmHg)."
      ]
    },
    {
      category: "5. Sistem Pencernaan Makanan",
      points: [
        "**Pencernaan Mekanik vs Kimiawi**:",
        "  • **Mekanik**: Memecah ukuran fisik makanan menjadi partikel kecil tanpa memutus ikatan kimia (mastikasi gigi & lidah di mulut, gerak peristaltik lambung, emulsifikasi lemak oleh empedu).",
        "  • **Kimiawi**: Menghidrolisis makromolekul menggunakan enzim pencernaan.",
        "**Tahapan Enzimatis Saluran Pencernaan**:",
        "  • **Mulut**: Enzim Ptialin (Amilase Saliva, pH netral 6,8–7,0) mencerna amilum menjadi maltosa.",
        "  • **Lambung**: HCl (mengasamkan pH 1,5–2,0, membunuh kuman, mengaktifkan pepsinogen), Pepsin (memecah protein menjadi pepton), Renin (menggumpalkan kasein susu).",
        "  • **Usus Halus (Duodenum/Pankreas)**: Enzim pankreas aktif pada pH basa (7,8–8,5 oleh bikarbonat): Amilopsin/amilase (amilum $\\to$ disakarida), Tripsin (pepton $\\to$ asam amino), Lipase steapsin (trigliserida $\\to$ asam lemak + gliserol). Enzim dinding usus: Maltase, Laktase, Sukrase, Peptidase.",
        "**Absorpsi Nutrien**:",
        "  • Glukosa, asam amino, vitamin B & C, mineral: Diserap sel epitel vili secara transpor aktif/difusi masuk ke kapiler darah $\\to$ vena porta hepatika $\\to$ hati.",
        "  • Asam lemak dan gliserol: Berdifusi ke sel epitel, dikemas menjadi kilomikron, diserap ke pembuluh kil/lakteal (sistem getah bening/limfa)."
      ]
    },
    {
      category: "6. Sistem Ekskresi (Ginjal & Urine)",
      points: [
        "**Unit Ginjal (Nefron)**: Tersusun atas Badan Malpighi (Glomerulus + Kapsula Bowman) dan sistem tubulus.",
        "**Tiga Tahap Pembentukan Urine**:",
        "  1. **Filtrasi** (di Glomerulus): Penyaringan darah menghasilkan **Urine Primer** (air, glukosa, asam amino, urea, ion; tanpa sel darah & protein besar).",
        "  2. **Reabsorpsi** (di Tubulus Kontortus Proksimal & Lengkung Henle): Penyerapan kembali 100% glukosa, asam amino, air, dan $Na^+$ menghasilkan **Urine Sekunder**.",
        "  3. **Augmentasi** (di Tubulus Kontortus Distal & Tubulus Kolektivus): Penambahan zat sisa racun, obat, ion $H^+$, $K^+$, dan amonia menghasilkan **Urine Sesungguhnya**.",
        "**Regulasi Hormon ADH (Antidiuretik Hormon)**:",
        "  • Dehidrasi $\\to$ osmoreseptor hipotalamus merangsang hipofisis posterior mensekresi ADH $\\to$ permeabilitas tubulus meningkat $\\to$ reabsorpsi air naik $\\to$ urine sedikit & pekat.",
        "  • Konsumsi banyak air / alkohol $\\to$ ADH dihambat $\\to$ reabsorpsi air turun $\\to$ urine banyak & encer.",
        "**Uji Urine & Gangguan Ekskresi**:",
        "  • **Uji Benedict** panas merah bata = ada glukosa (Glikosuria / Diabetes Melitus).",
        "  • **Uji Biuret** warna ungu = ada protein/albumin (Albuminuria akibat kerusakan filtrasi glomerulus).",
        "  • **Urutan Saluran Kemih**: Ginjal (Pelvis renalis) $\\to$ Ureter $\\to$ Vesika Urinaria (Kandung kemih) $\\to$ Uretra."
      ]
    }
  ]
};

const BIOLOGI_QUESTIONS = [
  {
    id: 1,
    category: "Struktur & Fungsi Sel",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Mengidentifikasi struktur dan fungsi organel sel",
    stimulus: "Sebuah sel kelenjar pankreas aktif mensintesis enzim-enzim pencernaan dan hormon insulin yang harus disekresikan ke luar sel. Pengamatan mikroskop elektron menunjukkan organel bermembran yang terdiri dari kantung-kantung pipih bertumpuk (sisterna) dengan vesikel-vesikel transport di sekitarnya.",
    question: "Organel sel yang berperan memodifikasi, mengemas (glikosilasi), dan menyortir protein sekresi tersebut sebelum dikeluarkan dari sel adalah...",
    options: [
      { key: "A", text: "Mitokondria" },
      { key: "B", text: "Badan Golgi (Aparatus Golgi)" },
      { key: "C", text: "Lisosom" },
      { key: "D", text: "Peroksisom" }
    ],
    answer: "B",
    explanation: "Badan Golgi (Aparatus Golgi) tersusun atas tumpukan sisterna pipih yang berfungsi memodifikasi (seperti menambahkan rantai oligosakarida/glikosilasi), mengemas molekul ke dalam vesikel sekretori, dan mengarahkannya ke membran plasma untuk disekresikan."
  },
  {
    id: 2,
    category: "Struktur & Fungsi Sel",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis persamaan dan perbedaan struktur sel",
    stimulus: "Seorang siswa mengamati dua preparat sel di bawah mikroskop cahaya. Preparat A memiliki dinding selulosa yang kaku, plastida hijau, dan vakuola sentral yang sangat besar mendesak sitoplasma ke tepi. Preparat B tidak memiliki dinding sel, memiliki sentriol di dekat nukleus, serta beberapa lisosom aktif.",
    question: "Berdasarkan data observasi mikroskopis tersebut, kesimpulan yang paling tepat mengenai preparat A dan B adalah...",
    options: [
      { key: "A", text: "Preparat A adalah sel hewan, sedangkan preparat B adalah sel tumbuhan" },
      { key: "B", text: "Preparat A adalah sel tumbuhan, sedangkan preparat B adalah sel hewan" },
      { key: "C", text: "Kedua preparat merupakan sel prokariotik bakteri" },
      { key: "D", text: "Preparat A adalah sel jamur, sedangkan preparat B adalah sel alga" }
    ],
    answer: "B",
    explanation: "Dinding sel selulosa, kloroplas/plastida, dan vakuola sentral besar adalah ciri khas sel tumbuhan (preparat A). Ketiadaan dinding sel, adanya sentriol/sentrosom, dan lisosom mencirikan sel hewan (preparat B)."
  },
  {
    id: 3,
    category: "Struktur & Fungsi Sel",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "C2",
    indikator: "Mengidentifikasi komponen penyusun membran sel",
    stimulus: "Menurut model mosaik fluida (Singer dan Nicolson), membran plasma tersusun dari lapisan ganda fosfolipid yang disisipi protein dan karbohidrat.",
    question: "Bagian dari molekul fosfolipid yang bersifat polar, bermuatan, dan menyukai air (hidrofilik) sehingga berhadapan langsung dengan lingkungan akuatik di luar dan di dalam sel adalah...",
    options: [
      { key: "A", text: "Ekor asam lemak hidrofobik" },
      { key: "B", text: "Kepala fosfat hidrofilik" },
      { key: "C", text: "Kolesterol non-polar" },
      { key: "D", text: "Glikolipid rantai dalam" }
    ],
    answer: "B",
    explanation: "Fosfolipid bersifat amfipatik: kepala fosfat bersifat hidrofilik (polar, suka air) menghadap ke sitosol dan cairan ekstraseluler, sedangkan ekor asam lemak bersifat hidrofobik (non-polar, menolak air) menghadap ke interior membran."
  },
  {
    id: 4,
    category: "Struktur & Fungsi Sel",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis karakteristik transpor aktif dan pasif",
    stimulus: "Sel saraf mempertahankan gradien konsentrasi ion dengan memompa 3 ion Na+ keluar sel dan memasukkan 2 ion K+ ke dalam sel. Proses ini berlangsung melawan gradien konsentrasi elektrokimiawi dan berhenti seketika apabila pembentukan ATP dihambat oleh racun sianida.",
    question: "Karakteristik mekanisme perpindahan zat yang berlangsung pada sel saraf tersebut tergolong sebagai...",
    options: [
      { key: "A", text: "Difusi sederhana yang tidak membutuhkan protein pembawa" },
      { key: "B", text: "Osmosis yang dipicu oleh tekanan hidrostatik pelarut" },
      { key: "C", text: "Transpor aktif yang membutuhkan protein pompa carrier dan energi kimia ATP" },
      { key: "D", text: "Difusi terfasilitasi yang berlangsung spontan tanpa konsumsi energi" }
    ],
    answer: "C",
    explanation: "Pemindahan ion melawan gradien konsentrasi yang memerlukan protein carrier spesifik dan pasokan energi hidrolisis ATP merupakan definisi fundamental dari transpor aktif (pompa natrium-kalium)."
  },
  {
    id: 5,
    category: "Struktur & Fungsi Sel",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis proses osmosis berdasarkan perbedaan konsentrasi",
    stimulus: "Potongan silinder kentang dengan massa awal 5,0 gram dimasukkan ke dalam gelas beker berisi larutan sukrosa pekat 20% selama 60 menit. Setelah ditimbang kembali, massanya berkurang menjadi 3,8 gram dan tekstur kentang menjadi sangat lembek.",
    question: "Peristiwa osmosis yang mendasari berkurangnya massa dan kelenturan sel kentang tersebut adalah...",
    options: [
      { key: "A", text: "Molekul sukrosa masuk ke dalam sel kentang secara difusi terfasilitasi" },
      { key: "B", text: "Air keluar dari sel kentang ke larutan sukrosa hipertonik sehingga sel mengalami plasmolisis" },
      { key: "C", text: "Air masuk dari larutan hipotonik ke dalam sel kentang hingga terjadi turgid maksimal" },
      { key: "D", text: "Sel kentang mengalami hemolisis akibat tekanan osmotik internal yang melonjak" }
    ],
    answer: "B",
    explanation: "Larutan sukrosa 20% bersifat hipertonik terhadap cairan sel kentang (hipotonik). Akibatnya, air berpindah keluar dari vakuola sel kentang menuju larutan luar secara osmosis, volume protoplas menyusut, terjadi plasmolisis, dan massa kentang menyusut."
  },
  {
    id: 6,
    category: "Jaringan Tumbuhan & Hewan",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Mengidentifikasi struktur jaringan pengangkut tumbuhan",
    stimulus: "Jaringan pengangkut pada tumbuhan vaskular terdiri atas dua sistem pipa utama: xilem dan floem.",
    question: "Komponen jaringan floem yang berupa sel hidup memanjang dengan dinding ujung berpori menyerupai ayakan dan kehilangan organel inti saat dewasa untuk efisiensi translokasi fotosintat adalah...",
    options: [
      { key: "A", text: "Trakea berlignin" },
      { key: "B", text: "Trakeid berujung lancip" },
      { key: "C", text: "Unsur buluh tapis (sieve tube elements)" },
      { key: "D", text: "Sklerenkim serabut" }
    ],
    answer: "C",
    explanation: "Unsur buluh tapis (sieve tube) adalah sel pengangkut floem yang memiliki lempeng tapis berpori di ujung selnya dan tidak memiliki nukleus pada kematangan agar cairan getah fotosintesis dapat mengalir bebas dengan bantuan sel pengiring (companion cell)."
  },
  {
    id: 7,
    category: "Jaringan Tumbuhan & Hewan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis karakteristik berbagai jenis jaringan otot",
    stimulus: "Pengamatan histologis terhadap suatu sampel jaringan otot menunjukkan: sel berbentuk silindris bercabang-cabang, memiliki satu atau dua inti sel di sentral, memperlihatkan pola pita gelap-terang (lurik), serta memiliki sambungan khusus berupa diskus interkalaris.",
    question: "Karakteristik sifat kerja dan lokasi organ dari jaringan otot tersebut adalah...",
    options: [
      { key: "A", text: "Bekerja secara volunter (sadar) dan melekat pada tulang rangka tubuh" },
      { key: "B", text: "Bekerja secara involunter (tidak sadar) dan menyusun dinding miokardium jantung" },
      { key: "C", text: "Bekerja secara involunter dan menyusun dinding saluran pencernaan usus" },
      { key: "D", text: "Bekerja secara volunter dan menyusun sfingter kantung kemih" }
    ],
    answer: "B",
    explanation: "Ciri-ciri sel silindris bercabang, lurik, berinti di tengah, dan memiliki diskus interkalaris adalah ciri khas jaringan otot jantung (miokardium). Otot jantung bekerja secara involunter (otonom di luar kehendak sadar)."
  },
  {
    id: 8,
    category: "Jaringan Tumbuhan & Hewan",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Mengidentifikasi jaringan yang berperan dalam pertumbuhan tumbuhan",
    stimulus: "Sebuah pohon mangga yang ditanam di kebun sekolah mengalami pertambahan diameter lingkar batang secara nyata dari tahun ke tahun.",
    question: "Aktivitas pembelahan sel-sel pada jaringan apakah yang menyebabkan terjadinya pertumbuhan sekunder berupa pembesaran diameter batang tersebut?",
    options: [
      { key: "A", text: "Meristem apikal pucuk tunas" },
      { key: "B", text: "Meristem lateral (kambium vaskular)" },
      { key: "C", text: "Meristem interkalar pada nodus batang" },
      { key: "D", text: "Epidermis gabus" }
    ],
    answer: "B",
    explanation: "Pertumbuhan sekunder (pembesaran lingkar batang pada tumbuhan dikotil dan gimnospermae) dipicu oleh aktivitas meristem lateral, yaitu kambium vaskular (membentuk xilem sekunder ke arah dalam dan floem sekunder ke arah luar)."
  },
  {
    id: 9,
    category: "Jaringan Tumbuhan & Hewan",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "C2",
    indikator: "Mengidentifikasi karakteristik jaringan xilem",
    stimulus: "Xilem merupakan jaringan kompleks yang sangat penting dalam menunjang tegaknya tumbuhan darat.",
    question: "Karakteristik struktural dan fungsional yang paling tepat mengenai sel-sel pembuluh xilem dewasa adalah...",
    options: [
      { key: "A", text: "Tersusun atas sel-sel hidup berdinding tipis selulosa untuk mengedarkan sukrosa" },
      { key: "B", text: "Merupakan sel-sel mati yang mengalami penebalan dinding sekunder oleh lignin untuk transpor air dan penguat mekanik" },
      { key: "C", text: "Memiliki banyak kloroplas untuk fotosintesis cadangan air" },
      { key: "D", text: "Selalu berinti banyak dan membelah secara mitosis" }
    ],
    answer: "B",
    explanation: "Unsur trakeal xilem (trakea dan trakeid) saat dewasa merupakan sel mati tanpa sitoplasma dan protoplas, dengan dinding sekunder yang mengalami lignifikasi (penebalan lignin) tebal sehingga membentuk pipa kapiler kokoh penahan tekanan hisap air."
  },
  {
    id: 10,
    category: "Jaringan Tumbuhan & Hewan",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Menganalisis hubungan jenis jaringan hewan dengan fungsinya",
    stimulus: "Organ paru-paru membutuhkan membran pertukaran gas yang sangat tipis agar difusi gas oksigen dan karbon dioksida berlangsung dengan kecepatan maksimal.",
    question: "Jenis jaringan epitel yang menyusun dinding kantung alveolus paru-paru yang adaptif terhadap fungsi difusi tersebut adalah...",
    options: [
      { key: "A", text: "Epitel kubus selapis" },
      { key: "B", text: "Epitel pipih selapis" },
      { key: "C", text: "Epitel silindris berlapis semu bersilia" },
      { key: "D", text: "Epitel transisional" }
    ],
    answer: "B",
    explanation: "Epitel pipih selapis (simple squamous epithelium) memiliki ketebalan minimal sehingga memperpendek jarak difusi zat terlarut atau gas, menjadikannya ideal menyusun dinding alveolus dan kapiler darah."
  },
  {
    id: 11,
    category: "Sistem Organ Manusia",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis keterkaitan sistem organ dalam menjalankan fungsi tubuh",
    stimulus: "Saat seseorang berolahraga lari cepat (sprint), laju pernapasan meningkat tajam (hiperventilasi) bersamaan dengan lonjakan denyut nadi jantung.",
    question: "Keterkaitan fungsional antara sistem pernapasan dan sistem peredaran darah dalam merespons kondisi tersebut adalah...",
    options: [
      { key: "A", text: "Sistem pernapasan menyerap air untuk mencairkan plasma darah agar tidak menggumpal" },
      { key: "B", text: "Paru-paru meningkatkan penyerapan O2 dan pengeluaran CO2, sementara jantung memompa eritrosit lebih cepat untuk menyuplai O2 ke otot yang aktif" },
      { key: "C", text: "Sistem pernapasan memproduksi glukosa darah melalui proses konversi gas nitrogen" },
      { key: "D", text: "Jantung menyaring darah kotor sebelum disalurkan ke kantung empedu" }
    ],
    answer: "B",
    explanation: "Saat berolahraga, otot membutuhkan ATP tinggi melalui respirasi aerobik. Sistem pernapasan memasok O2 dan membuang CO2 sisa metabolisme, sementara sistem kardiovaskular mempercepat sirkulasi darah pembawa hemoglobin pengikat O2 ke jaringan otot."
  },
  {
    id: 12,
    category: "Sistem Peredaran Darah",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Mengidentifikasi jenis komponen darah dan fungsinya",
    stimulus: "Darah manusia tersusun atas komponen cairan (plasma) dan elemen seluler (sel-sel darah).",
    question: "Komponen seluler darah yang tidak memiliki nukleus, berbentuk kepingan tak beraturan hasil fragmentasi megakariosit sumsum tulang, dan memicu kaskade pembekuan darah saat terjadi luka adalah...",
    options: [
      { key: "A", text: "Eritrosit" },
      { key: "B", text: "Trombosit (keping darah)" },
      { key: "C", text: "Monosit" },
      { key: "D", text: "Limfosit T" }
    ],
    answer: "B",
    explanation: "Trombosit (platelet) merupakan fragmen sitoplasma megakariosit anukleat yang melepaskan trombokinase/tromboplastin ketika pecah akibat kontak dengan permukaan kasar saat terjadi luka, memicu pembekuan darah."
  },
  {
    id: 13,
    category: "Sistem Peredaran Darah",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis hubungan struktur hemoglobin dengan fungsinya",
    stimulus: "Hemoglobin merupakan molekul protein kuaterner terkonjugasi yang terdapat melimpah di dalam eritrosit.",
    question: "Bagian struktural dari molekul hemoglobin yang mengandung atom besi divalen ($Fe^{2+}$) dan mampu mengikat molekul oksigen ($O_2$) secara reversibel membentuk oksihemoglobin adalah...",
    options: [
      { key: "A", text: "Rantai polipeptida globin beta" },
      { key: "B", text: "Gugus prostetik heme" },
      { key: "C", text: "Bikarbonat plasma" },
      { key: "D", text: "Karbamino glisin" }
    ],
    answer: "B",
    explanation: "Setiap molekul hemoglobin memiliki 4 gugus heme non-protein yang masing-masing mengikat satu atom besi ($Fe^{2+}$). Atom besi inilah yang berikatan reversibel dengan satu molekul $O_2$."
  },
  {
    id: 14,
    category: "Sistem Peredaran Darah",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Menentukan golongan darah berdasarkan hasil pengujian",
    stimulus: "Hasil uji laboratorium sampel darah seorang pasien menunjukkan data aglutinasi berikut:\n• Ditetesi serum Anti-A: Terjadi aglutinasi (menggumpal)\n• Ditetesi serum Anti-B: Tidak terjadi aglutinasi (tidak menggumpal)\n• Ditetesi serum Anti-D (Anti-Rhesus): Terjadi aglutinasi (menggumpal)",
    question: "Golongan darah dan rhesus yang dimiliki oleh pasien tersebut adalah...",
    options: [
      { key: "A", text: "Golongan darah B, Rhesus negatif" },
      { key: "B", text: "Golongan darah A, Rhesus positif (A+)" },
      { key: "C", text: "Golongan darah AB, Rhesus positif" },
      { key: "D", text: "Golongan darah O, Rhesus positif" }
    ],
    answer: "B",
    explanation: "Menggumpal pada anti-A menandakan adanya aglutinogen A. Tidak menggumpal pada anti-B menandakan ketiadaan aglutinogen B (maka golongan darah A). Menggumpal pada anti-D menandakan adanya antigen Rhesus ($Rh^+$)."
  },
  {
    id: 15,
    category: "Sistem Peredaran Darah",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Mengidentifikasi bagian-bagian jantung manusia",
    stimulus: "Jantung manusia memiliki empat ruang dan dilengkapi katup-katup atrioventrikular untuk mencegah aliran balik darah.",
    question: "Katup berdaun tiga yang terletak di antara atrium kanan dan ventrikel kanan adalah katup...",
    options: [
      { key: "A", text: "Bikuspidalis (mitral)" },
      { key: "B", text: "Trikuspidalis" },
      { key: "C", text: "Semilunaris aorta" },
      { key: "D", text: "Semilunaris pulmonalis" }
    ],
    answer: "B",
    explanation: "Katup trikuspidalis berada di antara atrium kanan dan ventrikel kanan, sedangkan katup bikuspidalis (mitral) berada di antara atrium kiri dan ventrikel kiri."
  },
  {
    id: 16,
    category: "Sistem Peredaran Darah",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "C2",
    indikator: "Menentukan fungsi bagian jantung dalam sistem peredaran darah",
    stimulus: "Ventrikel kiri (bilik kiri) memiliki dinding otot miokardium yang paling tebal dibandingkan ruang-ruang jantung lainnya.",
    question: "Karakteristik dinding ventrikel kiri yang sangat tebal tersebut berkaitan erat dengan fungsinya untuk...",
    options: [
      { key: "A", text: "Menerima darah miskin O2 dari vena kava superior dan inferior" },
      { key: "B", text: "Memompa darah kaya O2 dengan tekanan tinggi ke seluruh tubuh melalui aorta" },
      { key: "C", text: "Memompa darah menuju kapiler paru-paru yang berjarak dekat" },
      { key: "D", text: "Menampung darah kaya CO2 yang baru kembali dari organ ginjal" }
    ],
    answer: "B",
    explanation: "Ventrikel kiri harus menghasilkan tekanan sistolik tinggi (~120 mmHg) guna mengatasi resistensi perifer dan memompa darah beroksigen melewati aorta ke seluruh jaringan tubuh (peredaran darah sistemik)."
  },
  {
    id: 17,
    category: "Sistem Peredaran Darah",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Menentukan urutan aliran darah dalam sistem peredaran darah",
    stimulus: "Peredaran darah pada manusia merupakan peredaran darah ganda dan tertutup.",
    question: "Urutan aliran darah yang benar pada mekanisme peredaran darah kecil (pulmonalis) adalah...",
    options: [
      { key: "A", text: "Ventrikel kiri → Aorta → Seluruh tubuh → Vena kava → Atrium kanan" },
      { key: "B", text: "Ventrikel kanan → Arteri pulmonalis → Paru-paru → Vena pulmonalis → Atrium kiri" },
      { key: "C", text: "Atrium kiri → Ventrikel kiri → Arteri pulmonalis → Paru-paru" },
      { key: "D", text: "Ventrikel kanan → Vena pulmonalis → Paru-paru → Arteri pulmonalis → Atrium kanan" }
    ],
    answer: "B",
    explanation: "Peredaran darah kecil berawal dari ventrikel kanan memompa darah kaya CO2 melalui arteri pulmonalis menuju kapiler paru-paru (alveolus) untuk pertukaran gas, kemudian darah kaya O2 dialirkan melalui vena pulmonalis kembali ke atrium kiri jantung."
  },
  {
    id: 18,
    category: "Sistem Pernapasan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis tahapan mekanisme inspirasi",
    stimulus: "Proses pernapasan melibatkan perubahan volume dan tekanan rongga dada sesuai hukum Boyle.",
    question: "Tahapan fisiologis yang terjadi secara berurutan pada saat berlangsungnya mekanisme inspirasi pernapasan dada adalah...",
    options: [
      { key: "A", text: "Otot antartulang rusuk luar berkontraksi → tulang rusuk terangkat → rongga dada membesar → tekanan udara paru-paru mengecil → udara masuk" },
      { key: "B", text: "Otot antartulang rusuk luar berelaksasi → tulang rusuk turun → volume rongga dada membesar → udara masuk" },
      { key: "C", text: "Diafragma melengkung ke atas → rongga dada membesar → tekanan udara paru-paru naik → udara masuk" },
      { key: "D", text: "Tekanan udara paru-paru meningkat melampaui tekanan atmosfer → udara luar terhisap masuk" }
    ],
    answer: "A",
    explanation: "Inspirasi dada: kontraksi otot interkostalis eksternal mengangkat tulang rusuk ke atas dan ke luar, rongga dada membesar, volume paru membesar, sehingga tekanan intrapulmoner turun di bawah tekanan atmosfer (-1 mmHg), menyebabkan udara luar mengalir masuk."
  },
  {
    id: 19,
    category: "Sistem Pernapasan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis hubungan struktur alveolus dengan fungsinya",
    stimulus: "Paru-paru manusia memiliki sekitar 300 hingga 500 juta alveolus.",
    question: "Keuntungan fisiologis dari keberadaan ratusan juta kantung alveolus dengan dinding epitel pipih selapis lembap dan anyaman kapiler yang padat adalah...",
    options: [
      { key: "A", text: "Memperkecil gesekan antara paru-paru dengan rongga pleura" },
      { key: "B", text: "Menyediakan luas permukaan difusi gas yang sangat masif (mencapai ~100 m²) untuk efisiensi pertukaran gas maksimal" },
      { key: "C", text: "Mencegah debu masuk ke dalam bronkiolus" },
      { key: "D", text: "Menghasilkan lendir mukus kental untuk membunuh bakteri udara" }
    ],
    answer: "B",
    explanation: "Jumlah alveolus yang sangat banyak menghasilkan area permukaan pertukaran gas total seluas 70–100 m² (setara lapangan tenis), yang memfasilitasi pertukaran O2 dan CO2 dalam hitungan milidetik."
  },
  {
    id: 20,
    category: "Sistem Pernapasan",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Menjelaskan mekanisme pertukaran gas berdasarkan perbedaan tekanan parsial",
    stimulus: "Di dalam kantung alveolus, tekanan parsial oksigen ($PO_2$) tercatat sekitar 104 mmHg, sedangkan pada kapiler darah yang baru tiba dari jaringan tubuh nilai $PO_2$ hanya sekitar 40 mmHg.",
    question: "Berdasarkan prinsip perbedaan tekanan parsial gas tersebut, arah perpindahan gas oksigen adalah...",
    options: [
      { key: "A", text: "Oksigen berdifusi dari kapiler darah masuk ke rongga alveolus" },
      { key: "B", text: "Oksigen berdifusi dari rongga alveolus menembus membran respirasi masuk ke dalam kapiler darah" },
      { key: "C", text: "Oksigen ditranspor secara aktif menggunakan pompa ATPase ke lumen trakea" },
      { key: "D", text: "Tidak terjadi perpindahan oksigen karena tekanan parsial berada dalam kesetimbangan" }
    ],
    answer: "B",
    explanation: "Gas selalu berdifusi menuruni gradien tekanan parsialnya (dari tekanan parsial tinggi ke rendah). Karena $PO_2$ alveolus (104 mmHg) > kapiler (40 mmHg), oksigen berdifusi menembus membran respirasi ke dalam plasma darah dan diikat oleh hemoglobin."
  },
  {
    id: 21,
    category: "Sistem Pencernaan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis perbedaan pencernaan mekanik dan kimiawi",
    stimulus: "Proses pengolahan makanan dalam saluran pencernaan manusia melibatkan pencernaan mekanik dan pencernaan kimiawi.",
    question: "Pernyataan yang tepat membedakan esensi pencernaan mekanik dan pencernaan kimiawi adalah...",
    options: [
      { key: "A", text: "Pencernaan mekanik mengubah struktur ikatan molekul polimer menjadi monomer; kimiawi hanya menghaluskan ukuran" },
      { key: "B", text: "Pencernaan mekanik memecah bongkahan makanan menjadi partikel lebih kecil tanpa mengubah susunan kimiawi zat; pencernaan kimiawi memutus ikatan kimia menggunakan enzim hidrolisis" },
      { key: "C", text: "Pencernaan kimiawi hanya terjadi di rongga mulut; pencernaan mekanik hanya terjadi di usus penyerapan" },
      { key: "D", text: "Pencernaan mekanik selalu memerlukan kondisi pH sangat asam" }
    ],
    answer: "B",
    explanation: "Pencernaan mekanik memperkecil ukuran fisik (memperluas area permukaan kontak) tanpa memutus ikatan kovalen molekul (seperti mastikasi gigi dan peristaltik). Pencernaan kimiawi memecah ikatan kovalen polimer menjadi monomer dengan bantuan enzim hidrolase."
  },
  {
    id: 22,
    category: "Sistem Pencernaan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis proses pencernaan zat makanan pada saluran pencernaan",
    stimulus: "Seseorang mengonsumsi sepotong daging ayam yang kaya akan protein nabati dan hewani.",
    question: "Organ pertama di dalam saluran pencernaan yang memulai proses pencernaan kimiawi terhadap zat protein tersebut beserta enzim yang berperan adalah...",
    options: [
      { key: "A", text: "Rongga mulut dengan bantuan enzim ptialin" },
      { key: "B", text: "Lambung dengan bantuan enzim pepsin dalam suasana asam HCl" },
      { key: "C", text: "Usus halus dengan bantuan enzim amilase pankreas" },
      { key: "D", text: "Esofagus dengan bantuan enzim maltase" }
    ],
    answer: "B",
    explanation: "Pencernaan protein baru dimulai di lambung (gaster). Asam klorida (HCl) mendenaturasi protein dan mengaktifkan pepsinogen menjadi enzim pepsin, yang kemudian memotong rantai polipeptida protein menjadi pepton/proteosa."
  },
  {
    id: 23,
    category: "Sistem Pencernaan",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Menganalisis hubungan kerja enzim pencernaan dengan proses pencernaan makanan",
    stimulus: "Enzim pepsin yang disekresikan di lambung bekerja sangat aktif pada pH 1,5–2,0. Namun, ketika kimus asam memasuki usus dua belas jari (duodenum), aktivitas pepsin mendadak terhenti dan digantikan oleh enzim tripsin.",
    question: "Faktor lingkungan biokimiawi yang menyebabkan perubahan aktivitas enzim tersebut di dalam duodenum adalah...",
    options: [
      { key: "A", text: "Suhu di dalam usus halus turun drastis di bawah 20°C" },
      { key: "B", text: "Natrium bikarbonat dari getah pankreas menetralkan asam dan menaikkan pH menjadi basa (~8), sehingga mendenaturasi pepsin dan mengoptimalkan kerja tripsin" },
      { key: "C", text: "Getah empedu menghancurkan seluruh protein globular enzim" },
      { key: "D", text: "Konsentrasi air di dalam duodenum habis terserap" }
    ],
    answer: "B",
    explanation: "Getah pankreas mengandung natrium bikarbonat ($NaHCO_3$) yang menetralkan keasaman kimus lambung, menciptakan suasana basa (pH 7,8–8,5). Pada pH basa ini, pepsin terinaktivasi/terdenaturasi, sedangkan enzim tripsinogen pankreas aktif menjadi tripsin."
  },
  {
    id: 24,
    category: "Sistem Pencernaan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Mengidentifikasi enzim yang berperan dalam pencernaan zat makanan",
    stimulus: "Lemak dalam makanan harus diemulsikan terlebih dahulu menjadi tetesan kecil sebelum dapat dicerna secara kimiawi oleh enzim.",
    question: "Cairan pencernaan pengemulsi lemak yang dihasilkan oleh hati dan enzim pemecah trigliserida menjadi asam lemak dan gliserol di usus halus berturut-turut adalah...",
    options: [
      { key: "A", text: "Asam lambung dan enzim ptialin" },
      { key: "B", text: "Getah empedu dan enzim lipase" },
      { key: "C", text: "Insulin dan enzim tripsin" },
      { key: "D", text: "Glukagon dan enzim renin" }
    ],
    answer: "B",
    explanation: "Hati memproduksi getah empedu (disimpan di kantung empedu) yang berfungsi mengemulsikan gumpalan lemak menjadi misel droplet kecil. Selanjutnya, enzim lipase pankreas menghidrolisis ikatan ester trigliserida menjadi monogliserida, asam lemak bebas, dan gliserol."
  },
  {
    id: 25,
    category: "Sistem Pencernaan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis mekanisme penyerapan zat makanan melalui membran sel",
    stimulus: "Setelah proses pencernaan selesai di usus halus, sari-sari makanan diserap melalui mikrovili sel epitel usus.",
    question: "Mekanisme penyerapan dan jalur peredaran monomer asam lemak dan gliserol yang paling tepat setelah diserap epitel usus adalah...",
    options: [
      { key: "A", text: "Langsung berdifusi ke kapiler darah dan dialirkan menuju vena porta hepatika" },
      { key: "B", text: "Dirakit kembali menjadi trigliserida, dibungkus protein membentuk kilomikron, lalu masuk ke pembuluh kil (lakteal) sistem limfa" },
      { key: "C", text: "Ditranspor aktif langsung ke saluran empedu" },
      { key: "D", text: "Diubah menjadi glikogen di dalam lumen usus besar" }
    ],
    answer: "B",
    explanation: "Asam lemak dan gliserol berdifusi ke sel epitel mukosa usus, disintesis ulang menjadi trigliserida di RE, dibungkus protein dan kolesterol menjadi partikel larut air yang disebut kilomikron, lalu dieksositosis masuk ke kapiler lakteal (pembuluh kil) pada sistem getah bening limfatik."
  },
  {
    id: 26,
    category: "Sistem Ekskresi",
    type: "PG",
    level: "C1 (Mengingat)",
    kategori_kisi: "C1",
    indikator: "Mengidentifikasi unit struktural dan fungsional ginjal",
    stimulus: "Ginjal manusia memiliki jutaan unit fungsional mikroskopis yang menyaring darah dan memproduksi urine.",
    question: "Unit struktural dan fungsional terkecil penyusun ginjal tersebut dinamakan...",
    options: [
      { key: "A", text: "Neuron" },
      { key: "B", text: "Nefron" },
      { key: "C", text: "Alveolus" },
      { key: "D", text: "Lobulus" }
    ],
    answer: "B",
    explanation: "Nefron adalah unit mikroskopis struktural dan fungsional terkecil ginjal. Setiap ginjal manusia memiliki sekitar 1 hingga 1,25 juta nefron yang bertugas memfiltrasi, mereabsorpsi, dan mengaugmentasi filtrat darah."
  },
  {
    id: 27,
    category: "Sistem Ekskresi",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Mengidentifikasi bagian-bagian ginjal beserta fungsinya",
    stimulus: "Penampang membujur ginjal memperlihatkan tiga zona anatomi utama: korteks di bagian luar, medula di bagian tengah, dan rongga pelvis renalis di bagian dalam.",
    question: "Bagian ginjal yang berupa rongga corong penampung urine sementara dari seluruh tubulus kolektivus sebelum dialirkan ke ureter adalah...",
    options: [
      { key: "A", text: "Korteks renalis" },
      { key: "B", text: "Medula renalis" },
      { key: "C", text: "Pelvis renalis" },
      { key: "D", text: "Kapsula adiposa" }
    ],
    answer: "C",
    explanation: "Pelvis renalis (piala ginjal) adalah rongga berbentuk corong tempat bermuaranya kaliks mayor yang menampung urine dari duktus kolektivus sebelum mengalir keluar menuju ureter dan kandung kemih."
  },
  {
    id: 28,
    category: "Sistem Ekskresi",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Mengidentifikasi bagian-bagian nefron berdasarkan strukturnya",
    stimulus: "Struktur badan Malpighi pada nefron ginjal tersusun atas dua komponen utama.",
    question: "Dua komponen yang membentuk badan Malpighi tersebut adalah...",
    options: [
      { key: "A", text: "Tubulus kontortus proksimal dan lengkung Henle" },
      { key: "B", text: "Glomerulus (anyaman kapiler) dan Kapsula Bowman" },
      { key: "C", text: "Tubulus kontortus distal dan tubulus kolektivus" },
      { key: "D", text: "Arteriol aferen dan arteriol eferen" }
    ],
    answer: "B",
    explanation: "Badan Malpighi (korpuskel renalis) terdiri atas glomerulus (anyaman kapiler darah fenestrata bertekanan tinggi) yang dilingkupi oleh kantung berdinding ganda yang disebut Kapsula Bowman."
  },
  {
    id: 29,
    category: "Sistem Ekskresi",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "C3",
    indikator: "Menjelaskan fungsi bagian-bagian nefron dalam pembentukan urine",
    stimulus: "Tahap pembentukan urine meliputi filtrasi, reabsorpsi, dan augmentasi.",
    question: "Bagian nefron tempat berlangsungnya penyerapan kembali (reabsorpsi) zat-zat yang masih berguna seperti glukosa, asam amino, dan sebagian besar ion natrium hingga menghasilkan urine sekunder adalah...",
    options: [
      { key: "A", text: "Glomerulus" },
      { key: "B", text: "Tubulus Kontortus Proksimal (TKP)" },
      { key: "C", text: "Tubulus Kolektivus" },
      { key: "D", text: "Uretra" }
    ],
    answer: "B",
    explanation: "Tubulus Kontortus Proksimal (TKP) bertanggung jawab mereabsorpsi secara aktif 100% glukosa dan asam amino, serta sekitar 65-70% air dan ion $Na^+$, mengubah urine primer menjadi urine sekunder."
  },
  {
    id: 30,
    category: "Sistem Ekskresi",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis pengaruh hormon ADH terhadap pembentukan urine",
    stimulus: "Setelah seharian berpuasa atau beraktivitas berat di bawah terik matahari tanpa minum, tubuh seseorang mengalami dehidrasi ringan sehingga osmolalitas plasma darah meningkat.",
    question: "Respons sekresi hormon Antidiuretik (ADH / Vasopresin) dan dampaknya terhadap volume urine yang diekskresikan adalah...",
    options: [
      { key: "A", text: "Sekresi ADH menurun, permeabilitas tubulus turun, urine menjadi encer dan berlimpah" },
      { key: "B", text: "Sekresi ADH meningkat, permeabilitas tubulus ginjal terhadap air meningkat, reabsorpsi air naik, sehingga volume urine sedikit dan pekat" },
      { key: "C", text: "Sekresi ADH berhenti total, reabsorpsi glukosa terhambat" },
      { key: "D", text: "Sekresi ADH memicu pembentukan batu kalsium di dalam ureter" }
    ],
    answer: "B",
    explanation: "Dehidrasi merangsang osmoreseptor hipotalamus untuk memicu hipofisis posterior mensekresi ADH. ADH meningkatkan pemasangan kanal akuaporin pada tubulus distal dan kolektivus, sehingga reabsorpsi air kembali ke darah melonjak, menghasilkan volume urine sedikit dan berwarna pekat."
  },
  {
    id: 31,
    category: "Sistem Ekskresi",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis gangguan fungsi nefron berdasarkan kondisi urine",
    stimulus: "Seorang pasien melakukan pemeriksaan urinalisis di laboratorium rumah sakit. Hasil uji menunjukkan adanya kandungan molekul albumin dan protein globular lainnya dalam jumlah signifikan pada sampel urine.",
    question: "Berdasarkan data tersebut, bagian nefron manakah yang mengalami kerusakan atau gangguan permeabilitas filtrasi?",
    options: [
      { key: "A", text: "Glomerulus dan Kapsula Bowman" },
      { key: "B", text: "Lengkung Henle desenden" },
      { key: "C", text: "Tubulus Kontortus Distal" },
      { key: "D", text: "Kandung kemih" }
    ],
    answer: "A",
    explanation: "Membran filtrasi glomerulus normalnya memiliki celah pori (fenestra & pedisel podosit) yang tidak dapat dilewati molekul protein besar seperti albumin. Adanya protein dalam urine (albuminuria/proteinuria) mengindikasikan kerusakan pada membran filtrasi glomerulus."
  },
  {
    id: 32,
    category: "Sistem Ekskresi",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "C2",
    indikator: "Menentukan urutan proses pengeluaran urine",
    stimulus: "Urine sesungguhnya yang dihasilkan ginjal harus dialirkan melalui saluran kemih menuju luar tubuh.",
    question: "Urutan saluran kemih yang dilalui oleh urine secara berurutan sejak dibentuk di ginjal hingga dikeluarkan dari tubuh adalah...",
    options: [
      { key: "A", text: "Pelvis renalis → Uretra → Vesika urinaria → Ureter" },
      { key: "B", text: "Pelvis renalis → Ureter → Vesika urinaria (kandung kemih) → Uretra" },
      { key: "C", text: "Vesika urinaria → Pelvis renalis → Ureter → Uretra" },
      { key: "D", text: "Ureter → Pelvis renalis → Uretra → Vesika urinaria" }
    ],
    answer: "B",
    explanation: "Urine dari tubulus ginjal ditampung di pelvis renalis, dialirkan melalui sepasang saluran ureter menuju kantung penampung urine (vesika urinaria), dan saat berkemih dikeluarkan melalui saluran uretra."
  },
  {
    id: 33,
    category: "Sistem Pernapasan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis respons tubuh terhadap perubahan kondisi lingkungan",
    stimulus: "Seseorang yang biasa tinggal di pesisir pantai melakukan pendakian ke puncak gunung dengan ketinggian di atas 3.500 meter di atas permukaan laut. Di tempat tersebut, tekanan udara total dan tekanan parsial oksigen ($PO_2$) jauh lebih rendah dibandingkan dataran rendah.",
    question: "Respons fisiologis kompensasi tubuh dalam jangka pendek saat pertama kali tiba di ketinggian tersebut untuk mengatasi hipoksia adalah...",
    options: [
      { key: "A", text: "Laju pernapasan melambat dan volume tidal mengecil" },
      { key: "B", text: "Hiperventilasi (frekuensi napas meningkat) dan denyut jantung meningkat untuk memaksimalkan pasokan oksigen ke jaringan" },
      { key: "C", text: "Jumlah eritrosit langsung berkurang drastis dalam hitungan detik" },
      { key: "D", text: "Diameter pembuluh bronkus menyempit secara permanen" }
    ],
    answer: "B",
    explanation: "Penurunan $PO_2$ arteri merangsang kemoreseptor perifer (badan karotis dan aorta), memicu pusat respirasi di medula oblongata untuk meningkatkan laju dan kedalaman ventilasi (hiperventilasi) serta memacu curah jantung sebagai kompensasi awal terhadap hipoksia dataran tinggi."
  },
  {
    id: 34,
    category: "Sistem Pencernaan",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "C2",
    indikator: "Menentukan urutan tahapan proses pencernaan makanan",
    stimulus: "Pengolahan bahan makanan di dalam tubuh manusia berlangsung melalui serangkaian tahapan teratur.",
    question: "Urutan tahapan proses penanganan makanan dalam tubuh dari awal hingga akhir yang benar adalah...",
    options: [
      { key: "A", text: "Ingesti → Digesti → Absorpsi → Asimilasi → Defekasi" },
      { key: "B", text: "Digesti → Ingesti → Absorpsi → Defekasi → Asimilasi" },
      { key: "C", text: "Ingesti → Absorpsi → Digesti → Asimilasi → Defekasi" },
      { key: "D", text: "Absorpsi → Ingesti → Digesti → Defekasi → Asimilasi" }
    ],
    answer: "A",
    explanation: "Urutan biologis: Ingesti (memasukkan makanan ke mulut) → Digesti (pemecahan mekanik & kimiawi) → Absorpsi (penyerapan nutrien ke darah/limfa) → Asimilasi (pemanfaatan zat gizi oleh sel) → Defekasi (pembuangan sisa makanan tak tercerna/feses)."
  },
  {
    id: 35,
    category: "Sistem Pencernaan",
    type: "PG",
    level: "C1 (Mengingat)",
    kategori_kisi: "C1",
    indikator: "Mengidentifikasi proses pencernaan mekanik pada rongga mulut",
    stimulus: "Saat menyantap makanan, gigi seri memotong, gigi taring merobek, dan gigi geraham melumatkan makanan, dibantu oleh gerakan lidah dan saliva.",
    question: "Proses mekanik mengunyah dan melumatkan makanan di dalam rongga mulut tersebut secara fisiologis dikenal dengan istilah...",
    options: [
      { key: "A", text: "Deglutisi" },
      { key: "B", text: "Mastikasi" },
      { key: "C", text: "Peristaltik" },
      { key: "D", text: "Segmentasi" }
    ],
    answer: "B",
    explanation: "Mastikasi adalah istilah fisiologis untuk proses mengunyah makanan secara mekanik di rongga mulut menggunakan gigi dan lidah. (Deglutisi adalah menelan; peristaltik adalah gerak meremas pada saluran cerna)."
  },
  {
    id: 36,
    category: "Struktur & Fungsi Sel",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis perbedaan karakteristik sel prokariotik dan eukariotik",
    stimulus: "Perbandingan sitologis antara sel bakteri (prokariotik) dan sel hewan/tumbuhan (eukariotik).",
    question: "Pilihlah SEMUA pernyataan yang BENAR mengenai perbedaan karakteristik sel prokariotik dan eukariotik! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Sel prokariotik tidak memiliki membran inti sel (karioteka), sehingga materi genetiknya berada di daerah nukleoid" },
      { key: "B", text: "Sel prokariotik tidak memiliki organel bermembran seperti mitokondria, badan Golgi, dan retikulum endoplasma" },
      { key: "C", text: "Sel eukariotik memiliki ribosom berukuran 80S, sedangkan sel prokariotik memiliki ribosom berukuran lebih kecil yaitu 70S" },
      { key: "D", text: "Sel prokariotik memiliki dinding sel yang tersusun dari selulosa tebal seperti sel tumbuhan" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Pernyataan A, B, dan C benar. Pernyataan D salah karena dinding sel prokariotik (bakteri) tersusun dari peptidoglikan (bukan selulosa tumbuhan)."
  },
  {
    id: 37,
    category: "Sistem Pernapasan",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis mekanisme pernapasan berdasarkan model sistem pernapasan",
    stimulus: "Perhatikan alat peraga model pernapasan manusia yang terbuat dari botol plastik bening, pipa pipa Y, dua balon kecil di dalam botol (merepresentasikan paru-paru), dan lembaran membran karet di bagian dasar botol (merepresentasikan diafragma).",
    question: "Pilihlah SEMUA pernyataan yang BENAR mengenai analogi mekanisme pernapasan pada model tersebut! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Ketika lembaran membran karet ditarik ke bawah (analogi diafragma berkontraksi mendatar), volume udara di dalam botol membesar dan tekanannya turun sehingga kedua balon mengembang (inspirasi)" },
      { key: "B", text: "Ketika lembaran membran karet dilepas atau didorong ke atas (analogi diafragma relaksasi melengkung), tekanan udara di dalam botol meningkat sehingga udara keluar dan kedua balon mengempis (ekspirasi)" },
      { key: "C", text: "Kedua balon kecil di dalam botol merepresentasikan organ trakea dan laring" },
      { key: "D", text: "Dinding botol plastik bening merepresentasikan rongga dada yang membatasi volume sistem pernapasan" }
    ],
    answer: ["A", "B", "D"],
    explanation: "Pernyataan A, B, dan D tepat. Menarik karet ke bawah menaikkan volume dan menurunkan tekanan internal sehingga balon mengembang (inspirasi). Mendorong ke atas menaikkan tekanan sehingga balon mengempis (ekspirasi). Balon merepresentasikan paru-paru (alveolus), bukan trakea/laring (C salah)."
  },
  {
    id: 38,
    category: "Sistem Ekskresi",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis dampak kebiasaan terhadap kesehatan sistem ekskresi",
    stimulus: "Gaya hidup dan pola makan sehari-hari sangat memengaruhi fungsi serta kesehatan sistem ekskresi manusia, khususnya ginjal.",
    question: "Pilihlah SEMUA pernyataan yang BENAR mengenai dampak kebiasaan buruk terhadap gangguan kesehatan sistem ekskresi! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Kebiasaan kurang minum air putih serta sering menahan buang air kecil dapat memicu pengendapan garam kalsium oksalat menjadi batu ginjal (nefrolitiasis)" },
      { key: "B", text: "Konsumsi makanan tinggi natrium (garam dapur) secara berlebihan memicu hipertensi sistemik yang dapat merusak anyaman kapiler glomerulus ginjal" },
      { key: "C", text: "Konsumsi suplemen protein berlebih dalam jangka panjang secara drastis memperberat beban filtrasi nefron ginjal untuk membuang kelebihan urea" },
      { key: "D", text: "Banyak meminum air putih bersih merupakan penyebab utama terjadinya penyakit gagal ginjal akut" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Pernyataan A, B, dan C benar secara medis. Kurang minum memicu pembentukan batu ginjal, kelebihan garam memicu kerusakan glomerulus akibat hipertensi, dan kelebihan protein meningkatkan beban filtrasi nitrogen. Pilihan D adalah mitos yang salah (air putih justru menjaga fungsi ginjal)."
  },
  {
    id: 39,
    category: "Sistem Ekskresi",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis hasil pemeriksaan urine untuk mengidentifikasi gangguan sistem ekskresi",
    stimulus: "Dua sampel urine (Pasien X dan Pasien Y) diuji di laboratorium biokimia:\n• Sampel Pasien X: Ditetesi reagen Biuret berubah menjadi warna ungu pekat.\n• Sampel Pasien Y: Ditetesi reagen Benedict lalu dipanaskan menghasilkan endapan merah bata.",
    question: "Pilihlah SEMUA kesimpulan diagnosis yang BENAR berdasarkan hasil uji urine tersebut! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Pasien X positif mengalami albuminuria (proteinuria) akibat gangguan pada proses filtrasi membran glomerulus" },
      { key: "B", text: "Pasien Y positif mengalami glikosuria (indikasi diabetes melitus) akibat kegagalan reabsorpsi glukosa secara tuntas di tubulus kontortus proksimal" },
      { key: "C", text: "Kedua pasien menunjukkan hasil urine normal yang sehat tanpa indikasi gangguan ekskresi" },
      { key: "D", text: "Urine Pasien Y mengandung gula pereduksi (glukosa) yang mereduksi ion tembaga dalam reagen Benedict" }
    ],
    answer: ["A", "B", "D"],
    explanation: "Biuret ungu mengindikasikan ikatan peptida protein (albuminuria) pada Pasien X (A). Benedict merah bata membuktikan adanya glukosa (glikosuria/diabetes melitus) pada Pasien Y (B & D). Urine normal seharusnya negatif terhadap protein dan glukosa (C salah)."
  },
  {
    id: 40,
    category: "Sistem Peredaran Darah",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "C4",
    indikator: "Menganalisis hasil pemeriksaan darah berdasarkan nilai normal komponen darah",
    stimulus: "Perhatikan nilai rujukan darah normal berikut:\n• Eritrosit: 4,0 – 5,5 juta / µL\n• Hemoglobin (Hb): 12 – 16 g/dL\n• Leukosit: 5.000 – 10.000 / µL\n• Trombosit: 150.000 – 450.000 / µL\n\nHasil lab Pasien Z: Eritrosit 4,5 juta / µL, Hb 13,5 g/dL, Leukosit 3.500 / µL, Trombosit 32.000 / µL disertai demam akut.",
    question: "Pilihlah SEMUA pernyataan diagnosis dan analisis hematologi yang TEPAT mengenai kondisi Pasien Z! (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Pasien Z mengalami trombositopenia ekstrem (kadar trombosit jauh di bawah nilai ambang normal 150.000 / µL)" },
      { key: "B", text: "Kadar trombosit yang sangat rendah tersebut merupakan salah satu indikasi klinis khas pada penderita Demam Berdarah Dengue (DBD)" },
      { key: "C", text: "Pasien Z mengalami polisitemia berat akibat kadar hemoglobin yang melampaui batas atas" },
      { key: "D", text: "Pasien Z berisiko tinggi mengalami perdarahan spontan (seperti bintik petekie atau mimisan) akibat gangguan proses pembekuan darah" }
    ],
    answer: ["A", "B", "D"],
    explanation: "Trombosit Pasien Z hanya 32.000 / µL (trombositopenia parah), kondisi khas pada infeksi virus Dengue (DBD). Penurunan trombosit drastis mengganggu pembentukan sumbat hemostatik sehingga berisiko memicu pendarahan (A, B, D). Nilai eritrosit dan Hb pasien berada dalam rentang normal, sehingga bukan polisitemia (C salah)."
  }
];

// ==========================================
// DATA KISI-KISI & SOAL MATEMATIKA TINGKAT LANJUT KELAS XI
const MATEMATIKA_SUMMARY = {
  title: "Ringkasan Kilat Matematika Tingkat Lanjut Kelas XI",
  sections: [
    {
      category: "1. Transformasi Geometri & Vektor",
      points: [
        "**Translasi (Pergeseran)**: Titik $P(x, y)$ ditranslasikan oleh vektor $T = \\begin{pmatrix} a \\\\ b \\end{pmatrix}$ menghasilkan bayangan $P'(x', y') = (x + a, y + b)$.",
        "  • Arah pergeseran: $a$ satuan horizontal (positif = ke kanan, negatif = ke kiri), $b$ satuan vertikal (positif = ke atas, negatif = ke bawah).",
        "  • **Komposisi Translasi**: $T_1 \\circ T_2 = T_2 \\circ T_1 = \\begin{pmatrix} a_1 + a_2 \\\\ b_1 + b_2 \\end{pmatrix}$ bersifat komutatif.",
        "**Refleksi (Pencerminan)**:",
        "  • Sumbu-$X$: $(x, y) \\to (x, -y)$",
        "  • Sumbu-$Y$: $(x, y) \\to (-x, y)$",
        "  • Garis $y = x$: $(x, y) \\to (y, x)$",
        "  • Garis $y = -x$: $(x, y) \\to (-y, -x)$",
        "  • Titik Asal $O(0, 0)$: $(x, y) \\to (-x, -y)$",
        "**Rotasi (Perputaran)** berpusat di $O(0, 0)$:",
        "  • Rotasi $90^\\circ$ berlawanan arah jarum jam: $(x, y) \\to (-y, x)$",
        "  • Rotasi $180^\\circ$: $(x, y) \\to (-x, -y)$",
        "  • Rotasi $270^\\circ$ (atau $-90^\\circ$): $(x, y) \\to (y, -x)$",
        "**Dilatasi (Perbesaran/Pengecilan)** berpusat di $O(0, 0)$ faktor skala $k$:",
        "  • $(x, y) \\to (kx, ky)$"
      ]
    },
    {
      category: "2. Polinomial (Suku Banyak)",
      points: [
        "**Bentuk Umum**: $P(x) = a_n x^n + a_{n-1} x^{n-1} + \\dots + a_1 x + a_0$. Derajat = pangkat tertinggi ($n$), Koefisien Utama = $a_n$, Konstanta = $a_0$.",
        "**Operasi Polinomial**: Penjumlahan dan pengurangan dilakukan dengan mengelompokkan suku-suku sejenis (berderajat sama). Perkalian dilakukan dengan sifat distributif.",
        "**Identitas Pembagian**: $P(x) = Q(x) \\cdot H(x) + S(x)$, dengan derajat sisa $S(x)$ lebih kecil dari derajat pembagi $Q(x)$.",
        "  • Jika $P(x)$ dibagi $(x - k)$, sisa pembagian adalah $S = P(k)$.",
        "  • Jika $P(x)$ dibagi $(ax + b)$, sisa pembagian adalah $S = P\\left(-\\frac{b}{a}\\right)$, dan jika memakai bagan Horner, hasil bagi pada baris akhir harus dibagi dengan $a$.",
        "**Teorema Faktor**: $(x - k)$ adalah faktor dari $P(x)$ jika dan hanya jika sisa pembagian $P(k) = 0$."
      ]
    },
    {
      category: "3. Matriks & Penerapannya",
      points: [
        "**Ordo Matriks**: Ukuran baris $\\times$ kolom ($m \\times n$). Matriks $3 \\times 2$ memiliki 3 baris dan 2 kolom (total 6 elemen).",
        "**Operasi Matriks**:",
        "  • Penjumlahan & Pengurangan: Elemen-elemen yang seletak dijumlahkan/dikurangkan (ordo harus sama persis).",
        "  • Perkalian Skalar: Setiap elemen matriks dikalikan dengan skalar $k$.",
        "  • Transpose ($A^T$): Mengubah baris menjadi kolom. Sifat: $(A^T)^T = A$, $(A + B)^T = A^T + B^T$.",
        "**Jenis-Jenis Matriks**: Matriks Persegi, Matriks Nol, Matriks Diagonal, Matriks Segitiga Atas/Bawah, Matriks Identitas $I = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.",
        "**Determinan Matriks $2 \\times 2$**: Untuk $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, $\\det(A) = |A| = ad - bc$.",
        "**Invers Matriks $2 \\times 2$**: $A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, syarat ada invers: $\\det(A) \\neq 0$ (matriks non-singular).",
        "**Penyelesaian SPLDV Matriks**: Jika $AX = B$, maka $X = A^{-1}B$."
      ]
    }
  ]
};

const MATEMATIKA_QUESTIONS = [
  {
    id: 1,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C1 (Mengingat)",
    kategori_kisi: "Mudah",
    indikator: "Disajikan titik umum dan vektor translasi, murid menentukan aturan koordinat bayangannya.",
    stimulus: "Translasi merupakan transformasi geometri yang memindahkan setiap titik pada bidang menurut jarak dan arah tertentu yang dinyatakan oleh suatu vektor perpindahan.",
    question: "Jika suatu titik umum $P(x, y)$ ditranslasikan oleh vektor translasi $T = \\begin{pmatrix} a \\\\ b \\end{pmatrix}$, maka koordinat bayangan $P'$ yang dihasilkan adalah...",
    options: [
      { key: "A", text: "P'(x - a, y - b)" },
      { key: "B", text: "P'(x + a, y + b)" },
      { key: "C", text: "P'(ax, by)" },
      { key: "D", text: "P'(y + a, x + b)" }
    ],
    answer: "B",
    explanation: "Aturan dasar translasi menambahkan komponen vektor translasi ke koordinat titik asal: $x' = x + a$ dan $y' = y + b$, sehingga koordinat bayangannya adalah $P'(x + a, y + b)$."
  },
  {
    id: 2,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "Mudah",
    indikator: "Disajikan vektor translasi, murid menginterpretasikan arah dan besar perpindahan titik.",
    stimulus: "Sebuah partikel pada bidang koordinat Cartesius mengalami perpindahan dengan vektor translasi $T = \\begin{pmatrix} -4 \\\\ 6 \\end{pmatrix}$.",
    question: "Interpretasi arah dan besar perpindahan partikel tersebut yang benar adalah...",
    options: [
      { key: "A", text: "4 satuan ke kanan dan 6 satuan ke bawah" },
      { key: "B", text: "4 satuan ke kiri dan 6 satuan ke atas" },
      { key: "C", text: "6 satuan ke kiri dan 4 satuan ke atas" },
      { key: "D", text: "4 satuan ke bawah dan 6 satuan ke kanan" }
    ],
    answer: "B",
    explanation: "Komponen horizontal $a = -4$ berarti pergeseran 4 satuan ke arah kiri (sumbu-X negatif), dan komponen vertikal $b = +6$ berarti pergeseran 6 satuan ke arah atas (sumbu-Y positif)."
  },
  {
    id: 3,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Disajikan koordinat titik dan vektor translasi, murid menghitung koordinat bayangan titik.",
    stimulus: "Titik $P(-3, 5)$ ditranslasikan oleh vektor $T = \\begin{pmatrix} 4 \\\\ -2 \\end{pmatrix}$.",
    question: "Koordinat bayangan titik $P$ setelah translasi adalah...",
    options: [
      { key: "A", text: "(1, 3)" },
      { key: "B", text: "(-7, 7)" },
      { key: "C", text: "(1, 7)" },
      { key: "D", text: "(-1, 3)" }
    ],
    answer: "A",
    explanation: "$x' = -3 + 4 = 1$ dan $y' = 5 + (-2) = 3$. Jadi bayangannya adalah $P'(1, 3)$."
  },
  {
    id: 4,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan konteks pergerakan robot dengan dua instruksi translasi, murid menentukan posisi akhirnya.",
    stimulus: "Sebuah robot mainan mula-mula berada pada koordinat $(1, 4)$. Robot tersebut menerima instruksi pergerakan pertama dengan vektor translasi $T_1 = \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$, kemudian dilanjutkan dengan instruksi kedua $T_2 = \\begin{pmatrix} -5 \\\\ 7 \\end{pmatrix}$.",
    question: "Posisi koordinat akhir robot tersebut adalah...",
    options: [
      { key: "A", text: "(-1, 9)" },
      { key: "B", text: "(4, 2)" },
      { key: "C", text: "(-1, 5)" },
      { key: "D", text: "(2, 9)" }
    ],
    answer: "A",
    explanation: "Posisi akhir: $x = 1 + 3 + (-5) = -1$; $y = 4 + (-2) + 7 = 9$. Koordinat akhirnya adalah $(-1, 9)$."
  },
  {
    id: 5,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Disajikan posisi perpustakaan pada peta dan pergeseran ke timur serta utara, murid menentukan koordinat baru.",
    stimulus: "Pada peta denah sekolah, posisi gedung perpustakaan berada pada koordinat $(2, 3)$. Dalam rencana penataan ulang, gedung perpustakaan dipindahkan sejauh 4 satuan ke timur dan 5 satuan ke utara.",
    question: "Koordinat baru gedung perpustakaan pada denah adalah...",
    options: [
      { key: "A", text: "(6, 8)" },
      { key: "B", text: "(8, 6)" },
      { key: "C", text: "(-2, 8)" },
      { key: "D", text: "(6, -2)" }
    ],
    answer: "A",
    explanation: "Ke timur berarti $+4$ pada absis ($x$), ke utara berarti $+5$ pada ordinat ($y$). Koordinat baru = $(2 + 4, 3 + 5) = (6, 8)$."
  },
  {
    id: 6,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan titik dan rotasi 90° berlawanan arah jarum jam berpusat O, murid menentukan koordinat bayangan.",
    stimulus: "Titik $A(4, -2)$ dirotasikan sebesar $90^\\circ$ berlawanan arah putaran jarum jam dengan pusat rotasi di titik asal $O(0, 0)$.",
    question: "Koordinat bayangan titik $A$ adalah...",
    options: [
      { key: "A", text: "A'(2, 4)" },
      { key: "B", text: "A'(-2, -4)" },
      { key: "C", text: "A'(-4, 2)" },
      { key: "D", text: "A'(2, -4)" }
    ],
    answer: "A",
    explanation: "Rumus rotasi $R[O, 90^\\circ]$ berlawanan arah jarum jam adalah $(x, y) \\to (-y, x)$. Maka $A'(-(-2), 4) = A'(2, 4)$."
  },
  {
    id: 7,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan titik yang dicerminkan terhadap y=x kemudian ditranslasikan, murid menentukan bayangan akhirnya.",
    stimulus: "Titik $B(3, -5)$ dicerminkan terhadap garis $y = x$, kemudian bayangannya ditranslasikan oleh vektor $T = \\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$.",
    question: "Koordinat bayangan akhir dari titik $B$ adalah...",
    options: [
      { key: "A", text: "(-3, 7)" },
      { key: "B", text: "(5, -1)" },
      { key: "C", text: "(-3, -1)" },
      { key: "D", text: "(7, -3)" }
    ],
    answer: "A",
    explanation: "Refleksi garis $y = x$: $(x, y) \\to (y, x)$, sehingga $B(3, -5) \\to B'(-5, 3)$. Lalu translasi $T = \\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$: $B''(-5 + 2, 3 + 4) = B''(-3, 7)$."
  },
  {
    id: 8,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan konteks desain ikon dengan refleksi sumbu-Y dan dilatasi, murid menentukan koordinat bayangan akhir.",
    stimulus: "Dalam suatu aplikasi desain grafis, sebuah titik sudut ikon berada pada koordinat $C(2, 4)$. Titik tersebut dicerminkan terhadap sumbu-$Y$, lalu didilatasikan dengan faktor skala $k = 3$ berpusat di $O(0, 0)$.",
    question: "Koordinat bayangan akhir titik $C$ adalah...",
    options: [
      { key: "A", text: "C'(-6, 12)" },
      { key: "B", text: "C'(6, 12)" },
      { key: "C", text: "C'(-6, -12)" },
      { key: "D", text: "C'(2, 12)" }
    ],
    answer: "A",
    explanation: "Refleksi sumbu-$Y$: $(x, y) \\to (-x, y)$, sehingga $C(2, 4) \\to C'(-2, 4)$. Dilatasi $[O, 3]$: $C''(-2 \\times 3, 4 \\times 3) = C''(-6, 12)$."
  },
  {
    id: 9,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan titik yang dirotasikan 180° kemudian dicerminkan terhadap sumbu-X, murid menentukan bayangan akhir.",
    stimulus: "Titik $D(5, 3)$ dirotasikan sebesar $180^\\circ$ berpusat di $O(0, 0)$, kemudian dilanjutkan dengan pencerminan terhadap sumbu-$X$.",
    question: "Koordinat bayangan akhir titik $D$ adalah...",
    options: [
      { key: "A", text: "(-5, 3)" },
      { key: "B", text: "(-5, -3)" },
      { key: "C", text: "(5, -3)" },
      { key: "D", text: "(3, 5)" }
    ],
    answer: "A",
    explanation: "Rotasi $180^\\circ$: $(x, y) \\to (-x, -y)$, sehingga $D(5, 3) \\to D'(-5, -3)$. Pencerminan sumbu-$X$: $(x, y) \\to (x, -y)$, sehingga $D''(-5, -(-3)) = D''(-5, 3)$."
  },
  {
    id: 10,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan titik berparameter yang dicerminkan dan didilatasikan, murid menentukan nilai parameter dari bayangan akhir.",
    stimulus: "Titik $P(a, b)$ dicerminkan terhadap garis $y = -x$, kemudian didilatasikan dengan faktor skala 2 berpusat di $O(0, 0)$ menghasilkan bayangan akhir $P'(6, -8)$.",
    question: "Nilai dari $a + b$ adalah...",
    options: [
      { key: "A", text: "1" },
      { key: "B", text: "-1" },
      { key: "C", text: "7" },
      { key: "D", text: "-7" }
    ],
    answer: "A",
    explanation: "Refleksi garis $y = -x$: $(a, b) \\to (-b, -a)$. Dilatasi $[O, 2]$: $(-2b, -2a) = (6, -8)$. Maka $-2b = 6 \\implies b = -3$ dan $-2a = -8 \\implies a = 4$. Jadi $a + b = 4 + (-3) = 1$."
  },
  {
    id: 11,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan dua pendapat tentang urutan translasi, murid mengevaluasi kebenaran pendapat berdasarkan sifat komutatif penjumlahan vektor.",
    stimulus: "Siswa A berpendapat bahwa jika titik $P$ ditranslasikan oleh $T_1$ lalu $T_2$, hasilnya akan berbeda jika titik $P$ ditranslasikan oleh $T_2$ terlebih dahulu kemudian $T_1$. Siswa B membantah dan menyatakan hasilnya pasti sama.",
    question: "Evaluasi matematis yang paling tepat atas kedua pendapat tersebut adalah...",
    options: [
      { key: "A", text: "Siswa A benar, karena komposisi transformasi selalu tidak bersifat komutatif" },
      { key: "B", text: "Siswa B benar, karena translasi ekuivalen dengan operasi penjumlahan vektor yang bersifat komutatif: T1 + T2 = T2 + T1" },
      { key: "C", text: "Keduanya salah, karena hasil translasi bergantung pada letak kuadran titik asal" },
      { key: "D", text: "Siswa B benar hanya jika salah satu vektor adalah vektor nol" }
    ],
    answer: "B",
    explanation: "Komposisi translasi berakar dari penjumlahan vektor: $T_1 + T_2 = \\begin{pmatrix} a_1 + a_2 \\\\ b_1 + b_2 \\end{pmatrix} = T_2 + T_1$. Penjumlahan bilangan real bersifat komutatif, sehingga urutan translasi tidak mempengaruhi hasil akhir. Pendapat Siswa B benar."
  },
  {
    id: 12,
    category: "Transformasi Geometri",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan posisi awal, posisi akhir, dan dua vektor translasi berparameter, murid menentukan nilai parameter agar tercapai posisi tujuan.",
    stimulus: "Sebuah drone bergerak dari koordinat awal $(2, 1)$ menuju koordinat tujuan $(8, 6)$ melalui dua tahap perpindahan dengan vektor $T_1 = \\begin{pmatrix} p \\\\ 3 \\end{pmatrix}$ dan $T_2 = \\begin{pmatrix} 2 \\\\ q \\end{pmatrix}$.",
    question: "Nilai parameter $p$ dan $q$ berturut-turut adalah...",
    options: [
      { key: "A", text: "p = 4 dan q = 2" },
      { key: "B", text: "p = 2 dan q = 4" },
      { key: "C", text: "p = 6 dan q = 5" },
      { key: "D", text: "p = 3 dan q = 3" }
    ],
    answer: "A",
    explanation: "Sumbu X: $2 + p + 2 = 8 \\implies p + 4 = 8 \\implies p = 4$. Sumbu Y: $1 + 3 + q = 6 \\implies q + 4 = 6 \\implies q = 2$. Jadi $p = 4$ dan $q = 2$."
  },
  {
    id: 13,
    category: "Polinomial",
    type: "PG",
    level: "C1 (Mengingat)",
    kategori_kisi: "Mudah",
    indikator: "Disajikan polinomial, murid mengidentifikasi derajat dan koefisien utamanya.",
    stimulus: "Diberikan suku banyak $P(x) = 5x^4 - 3x^3 + 7x^2 - 9x + 12$.",
    question: "Derajat dan koefisien utama dari polinomial $P(x)$ tersebut berturut-turut adalah...",
    options: [
      { key: "A", text: "Derajat 4 dan koefisien utama 5" },
      { key: "B", text: "Derajat 5 dan koefisien utama 4" },
      { key: "C", text: "Derajat 4 dan koefisien utama 12" },
      { key: "D", text: "Derajat 3 dan koefisien utama -3" }
    ],
    answer: "A",
    explanation: "Derajat polinomial adalah pangkat tertinggi dari variabel $x$, yaitu 4. Koefisien utama adalah koefisien dari suku berderajat tertinggi, yaitu 5."
  },
  {
    id: 14,
    category: "Polinomial",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "Mudah",
    indikator: "Disajikan polinomial, murid mengidentifikasi koefisien suku tertentu dan konstanta.",
    stimulus: "Diberikan polinomial $Q(x) = 2x^5 - 4x^3 + 6x - 15$.",
    question: "Koefisien dari suku berderajat 3 ($x^3$) dan suku konstantanya berturut-turut adalah...",
    options: [
      { key: "A", text: "-4 dan -15" },
      { key: "B", text: "4 dan 15" },
      { key: "C", text: "-4 dan 15" },
      { key: "D", text: "2 dan -15" }
    ],
    answer: "A",
    explanation: "Koefisien suku $x^3$ adalah $-4$, dan suku konstanta (suku tanpa variabel $x$) adalah $-15$."
  },
  {
    id: 15,
    category: "Polinomial",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan dua model polinomial produksi, murid menentukan polinomial jumlah hasil produksi kedua unit.",
    stimulus: "Hasil produksi harian unit I suatu pabrik dimodelkan oleh $P_1(x) = 3x^2 + 5x + 20$, sedangkan unit II dimodelkan oleh $P_2(x) = 2x^2 - 3x + 15$, di mana $x$ menyatakan jam kerja mesin.",
    question: "Polinomial jumlah hasil produksi kedua unit ($P_1(x) + P_2(x)$) adalah...",
    options: [
      { key: "A", text: "5x^2 + 2x + 35" },
      { key: "B", text: "5x^2 + 8x + 35" },
      { key: "C", text: "x^2 + 2x + 5" },
      { key: "D", text: "6x^2 - 15x + 300" }
    ],
    answer: "A",
    explanation: "$P_1(x) + P_2(x) = (3x^2 + 2x^2) + (5x - 3x) + (20 + 15) = 5x^2 + 2x + 35$."
  },
  {
    id: 16,
    category: "Polinomial",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan ukuran panjang dan lebar taman dalam bentuk polinomial, murid menentukan bentuk polinomial luasnya.",
    stimulus: "Sebuah taman berbentuk persegi panjang memiliki ukuran panjang $(2x + 3)$ meter dan lebar $(x - 4)$ meter.",
    question: "Bentuk polinomial yang menyatakan luas taman tersebut dalam meter persegi adalah...",
    options: [
      { key: "A", text: "2x^2 - 5x - 12" },
      { key: "B", text: "2x^2 + 5x - 12" },
      { key: "C", text: "2x^2 - 11x - 12" },
      { key: "D", text: "2x^2 - 12" }
    ],
    answer: "A",
    explanation: "Luas = Panjang $\\times$ Lebar = $(2x + 3)(x - 4) = 2x^2 - 8x + 3x - 12 = 2x^2 - 5x - 12$."
  },
  {
    id: 17,
    category: "Polinomial",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Disajikan fungsi polinomial pendapatan dan jumlah periode produksi, murid menghitung nilai pendapatan pada periode tertentu.",
    stimulus: "Fungsi estimasi pendapatan sebuah UMKM dinyatakan oleh polinomial $R(x) = x^3 - 2x^2 + 4x + 10$ dalam satuan juta rupiah, di mana $x$ menyatakan periode bulan.",
    question: "Besar pendapatan UMKM tersebut pada periode bulan ke-3 ($x = 3$) adalah...",
    options: [
      { key: "A", text: "Rp31.000.000,00" },
      { key: "B", text: "Rp28.000.000,00" },
      { key: "C", text: "Rp35.000.000,00" },
      { key: "D", text: "Rp25.000.000,00" }
    ],
    answer: "A",
    explanation: "$R(3) = (3)^3 - 2(3)^2 + 4(3) + 10 = 27 - 2(9) + 12 + 10 = 27 - 18 + 22 = 31$ juta rupiah."
  },
  {
    id: 18,
    category: "Polinomial",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan polinomial yang dibagi oleh x−2, murid menentukan hasil bagi dan sisa pembagian.",
    stimulus: "Polinomial $f(x) = 2x^3 - 3x^2 + x - 5$ dibagi oleh $(x - 2)$.",
    question: "Hasil bagi $H(x)$ dan sisa pembagian $S$ berturut-turut adalah...",
    options: [
      { key: "A", text: "H(x) = 2x^2 + x + 3 dan sisa S = 1" },
      { key: "B", text: "H(x) = 2x^2 - 7x + 15 dan sisa S = -35" },
      { key: "C", text: "H(x) = 2x^2 + x + 3 dan sisa S = -1" },
      { key: "D", text: "H(x) = x^2 + 2x + 1 dan sisa S = 5" }
    ],
    answer: "A",
    explanation: "Menggunakan skema Horner pada $x = 2$: Baris 1: 2, -3, 1, -5. Hasil kali 2*2=4 -> -3+4=1. Hasil kali 1*2=2 -> 1+2=3. Hasil kali 3*2=6 -> -5+6=1. Koefisien hasil bagi: $2x^2 + x + 3$ dan sisa $S = 1$."
  },
  {
    id: 19,
    category: "Polinomial",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan polinomial dengan parameter dan informasi sisa pembagian oleh x−2, murid menentukan nilai parameter.",
    stimulus: "Diketahui polinomial $P(x) = x^3 - 4x^2 + ax + 6$. Jika $P(x)$ dibagi oleh $(x - 2)$ bersisa 8.",
    question: "Nilai parameter $a$ yang memenuhi adalah...",
    options: [
      { key: "A", text: "5" },
      { key: "B", text: "4" },
      { key: "C", text: "-5" },
      { key: "D", text: "3" }
    ],
    answer: "A",
    explanation: "Berdasarkan Teorema Sisa, sisa pembagian oleh $(x - 2)$ adalah $P(2) = 8$. Maka: $(2)^3 - 4(2)^2 + a(2) + 6 = 8 \\implies 8 - 16 + 2a + 6 = 8 \\implies 2a - 2 = 8 \\implies 2a = 10 \\implies a = 5$."
  },
  {
    id: 20,
    category: "Polinomial",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan polinomial, murid menentukan pasangan faktor linearnya berdasarkan teorema faktor.",
    stimulus: "Diberikan polinomial $P(x) = x^3 - 6x^2 + 11x - 6$.",
    question: "Pasangan faktor linear dari polinomial $P(x)$ tersebut adalah...",
    options: [
      { key: "A", text: "(x - 1) dan (x - 2)" },
      { key: "B", text: "(x + 1) dan (x + 2)" },
      { key: "C", text: "(x - 1) dan (x + 3)" },
      { key: "D", text: "(x + 2) dan (x - 3)" }
    ],
    answer: "A",
    explanation: "Uji nilai: $P(1) = 1 - 6 + 11 - 6 = 0$, maka $(x - 1)$ adalah faktor. $P(2) = 8 - 24 + 22 - 6 = 0$, maka $(x - 2)$ adalah faktor. $P(3) = 27 - 54 + 33 - 6 = 0$, maka $(x - 3)$ adalah faktor. Jadi pasangan faktor linearnya adalah $(x - 1)$ dan $(x - 2)$."
  },
  {
    id: 21,
    category: "Polinomial",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan model polinomial dengan parameter dan informasi sisa pembagian, murid menentukan nilai parameter.",
    stimulus: "Sebuah model matematis dinyatakan dengan $P(t) = 2t^3 + kt^2 - 5t + 4$. Apabila model tersebut dibagi oleh $(t - 1)$ menghasilkan sisa 7.",
    question: "Nilai parameter $k$ adalah...",
    options: [
      { key: "A", text: "6" },
      { key: "B", text: "5" },
      { key: "C", text: "-6" },
      { key: "D", text: "4" }
    ],
    answer: "A",
    explanation: "Sesuai Teorema Sisa: $P(1) = 7 \\implies 2(1)^3 + k(1)^2 - 5(1) + 4 = 7 \\implies 2 + k - 5 + 4 = 7 \\implies k + 1 = 7 \\implies k = 6$."
  },
  {
    id: 22,
    category: "Polinomial",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sukar",
    indikator: "Disajikan dua hasil pembagian polinomial oleh 2x+1, murid menganalisis hasil yang memenuhi identitas pembagian.",
    stimulus: "Suatu polinomial $f(x)$ dibagi oleh pembagi linear $(2x + 1)$. Seorang siswa menggunakan metode Horner dengan pembagi $(x + 1/2)$ dan memperoleh hasil bagi $H(x)$ serta sisa $S$.",
    question: "Berdasarkan identitas pembagian $f(x) = (2x + 1) \\cdot H_{asli}(x) + S_{asli}$, hubungan yang tepat antara hasil bagi dan sisa sebenarnya adalah...",
    options: [
      { key: "A", text: "Hasil bagi sebenarnya adalah 1/2 H(x) dan sisa sebenarnya adalah tetap S" },
      { key: "B", text: "Hasil bagi sebenarnya adalah 2 H(x) dan sisa sebenarnya adalah 1/2 S" },
      { key: "C", text: "Hasil bagi sebenarnya adalah H(x) dan sisa sebenarnya adalah 1/2 S" },
      { key: "D", text: "Hasil bagi sebenarnya adalah 1/2 H(x) dan sisa sebenarnya adalah 2 S" }
    ],
    answer: "A",
    explanation: "Identitas pembagian: $f(x) = (x + 1/2)H(x) + S = \\frac{1}{2}(2x + 1)H(x) + S = (2x + 1)\\left[\\frac{1}{2}H(x)\\right] + S$. Jadi hasil bagi sebenarnya adalah $\\frac{1}{2}H(x)$ dan sisanya tetap $S$."
  },
  {
    id: 23,
    category: "Polinomial",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Disajikan akar-akar dan koefisien utama, murid menentukan polinomial yang memenuhi syarat.",
    stimulus: "Sebuah polinomial berderajat 3 memiliki akar-akar real $-1, 2,$ dan $3$, serta memiliki koefisien utama sama dengan 2.",
    question: "Bentuk polinomial tersebut adalah...",
    options: [
      { key: "A", text: "2x^3 - 8x^2 + 2x + 12" },
      { key: "B", text: "2x^3 + 8x^2 - 2x - 12" },
      { key: "C", text: "x^3 - 4x^2 + x + 6" },
      { key: "D", text: "2x^3 - 4x^2 + 2x + 6" }
    ],
    answer: "A",
    explanation: "$P(x) = 2(x - (-1))(x - 2)(x - 3) = 2(x + 1)(x^2 - 5x + 6) = 2(x^3 - 5x^2 + 6x + x^2 - 5x + 6) = 2(x^3 - 4x^2 + x + 6) = 2x^3 - 8x^2 + 2x + 12$."
  },
  {
    id: 24,
    category: "Polinomial",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan dua kondisi sisa pembagian polinomial berparameter, murid menganalisis nilai kombinasi parameter.",
    stimulus: "Polinomial $P(x) = x^4 + ax^3 + bx^2 - 7$ dibagi oleh $(x - 1)$ memberikan sisa 2, dan jika dibagi oleh $(x + 1)$ memberikan sisa -4.",
    question: "Nilai dari $(a + b)$ adalah...",
    options: [
      { key: "A", text: "8" },
      { key: "B", text: "6" },
      { key: "C", text: "4" },
      { key: "D", text: "10" }
    ],
    answer: "A",
    explanation: "Sisa dibagi $(x - 1)$ adalah $P(1) = 2 \\implies 1^4 + a(1)^3 + b(1)^2 - 7 = 2 \\implies 1 + a + b - 7 = 2 \\implies a + b - 6 = 2 \\implies a + b = 8$."
  },
  {
    id: 25,
    category: "Matriks",
    type: "PG",
    level: "C1 (Mengingat)",
    kategori_kisi: "Mudah",
    indikator: "Disajikan matriks, murid mengidentifikasi ordo dan banyak elemennya.",
    stimulus: "Diberikan matriks $M = \\begin{pmatrix} 2 & 5 \\\\ -1 & 3 \\\\ 4 & 0 \\end{pmatrix}$.",
    question: "Ordo dan banyak elemen dari matriks $M$ berturut-turut adalah...",
    options: [
      { key: "A", text: "Ordo 3 x 2 dan banyak elemen 6" },
      { key: "B", text: "Ordo 2 x 3 dan banyak elemen 6" },
      { key: "C", text: "Ordo 3 x 3 dan banyak elemen 9" },
      { key: "D", text: "Ordo 2 x 2 dan banyak elemen 4" }
    ],
    answer: "A",
    explanation: "Matriks $M$ memiliki 3 baris dan 2 kolom, sehingga berordo $3 \\times 2$ dengan total elemen $3 \\times 2 = 6$."
  },
  {
    id: 26,
    category: "Matriks",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Disajikan dua matriks yang sama, murid menentukan nilai variabel dan jumlahnya.",
    stimulus: "Diketahui kesamaan dua matriks: $\\begin{pmatrix} 2x & 4 \\\\ 3 & y - 1 \\end{pmatrix} = \\begin{pmatrix} 8 & 4 \\\\ 3 & 5 \\end{pmatrix}$.",
    question: "Nilai dari $x + y$ adalah...",
    options: [
      { key: "A", text: "10" },
      { key: "B", text: "8" },
      { key: "C", text: "9" },
      { key: "D", text: "12" }
    ],
    answer: "A",
    explanation: "Elemen seletak: $2x = 8 \\implies x = 4$; $y - 1 = 5 \\implies y = 6$. Nilai $x + y = 4 + 6 = 10$."
  },
  {
    id: 27,
    category: "Matriks",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan dua matriks, murid menghitung hasil operasi 2A−B.",
    stimulus: "Diketahui matriks $A = \\begin{pmatrix} 2 & 1 \\\\ 3 & 4 \\end{pmatrix}$ dan $B = \\begin{pmatrix} 1 & -1 \\\\ 2 & 3 \\end{pmatrix}$.",
    question: "Hasil operasi matriks $2A - B$ adalah...",
    options: [
      { key: "A", text: "[[3, 3], [4, 5]]" },
      { key: "B", text: "[[3, 1], [4, 5]]" },
      { key: "C", text: "[[1, 3], [1, 1]]" },
      { key: "D", text: "[[4, 2], [6, 8]]" }
    ],
    answer: "A",
    explanation: "$2A = \\begin{pmatrix} 4 & 2 \\\\ 6 & 8 \\end{pmatrix}$. Maka $2A - B = \\begin{pmatrix} 4 - 1 & 2 - (-1) \\\\ 6 - 2 & 8 - 3 \\end{pmatrix} = \\begin{pmatrix} 3 & 3 \\\\ 4 & 5 \\end{pmatrix}$."
  },
  {
    id: 28,
    category: "Matriks",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan hubungan B=3A−2I, murid menentukan matriks B.",
    stimulus: "Diketahui matriks $A = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$ dan matriks identitas $I = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$.",
    question: "Matriks $B$ yang memenuhi hubungan $B = 3A - 2I$ adalah...",
    options: [
      { key: "A", text: "[[4, 3], [0, 7]]" },
      { key: "B", text: "[[6, 3], [0, 9]]" },
      { key: "C", text: "[[4, 1], [0, 7]]" },
      { key: "D", text: "[[5, 3], [0, 8]]" }
    ],
    answer: "A",
    explanation: "$3A = \\begin{pmatrix} 6 & 3 \\\\ 0 & 9 \\end{pmatrix}$, $2I = \\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$. $B = 3A - 2I = \\begin{pmatrix} 6 - 2 & 3 - 0 \\\\ 0 - 0 & 9 - 2 \\end{pmatrix} = \\begin{pmatrix} 4 & 3 \\\\ 0 & 7 \\end{pmatrix}$."
  },
  {
    id: 29,
    category: "Matriks",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan matriks A dan hubungan B=Aᵀ, murid menentukan hasil Bᵀ+2A.",
    stimulus: "Diketahui matriks $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ dan matriks $B = A^T$.",
    question: "Hasil dari operasi matriks $B^T + 2A$ adalah...",
    options: [
      { key: "A", text: "[[3, 6], [9, 12]]" },
      { key: "B", text: "[[2, 4], [6, 8]]" },
      { key: "C", text: "[[3, 7], [8, 12]]" },
      { key: "D", text: "[[1, 2], [3, 4]]" }
    ],
    answer: "A",
    explanation: "Sifat transpose: $B^T = (A^T)^T = A$. Maka $B^T + 2A = A + 2A = 3A = 3 \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} = \\begin{pmatrix} 3 & 6 \\\\ 9 & 12 \\end{pmatrix}$."
  },
  {
    id: 30,
    category: "Matriks",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan beberapa matriks, murid mengidentifikasi jenis matriks berdasarkan elemen dan bentuknya.",
    stimulus: "Perhatikan matriks $K = \\begin{pmatrix} 4 & 0 & 0 \\\\ 0 & -2 & 0 \\\\ 0 & 0 & 7 \\end{pmatrix}$.",
    question: "Matriks $K$ tersebut digolongkan sebagai jenis matriks...",
    options: [
      { key: "A", text: "Matriks diagonal" },
      { key: "B", text: "Matriks identitas" },
      { key: "C", text: "Matriks segitiga bawah" },
      { key: "D", text: "Matriks baris" }
    ],
    answer: "A",
    explanation: "Matriks diagonal adalah matriks persegi yang semua elemen di luar diagonal utamanya bernilai nol, sedangkan elemen pada diagonal utamanya tidak semuanya nol."
  },
  {
    id: 31,
    category: "Matriks",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan matriks berparameter dan nilai determinannya, murid menentukan nilai parameter.",
    stimulus: "Diketahui matriks $M = \\begin{pmatrix} k & 3 \\\\ 2 & 4 \\end{pmatrix}$. Jika nilai determinan matriks $M$ adalah 10.",
    question: "Nilai parameter $k$ adalah...",
    options: [
      { key: "A", text: "4" },
      { key: "B", text: "3" },
      { key: "C", text: "5" },
      { key: "D", text: "-4" }
    ],
    answer: "A",
    explanation: "$\\det(M) = (k)(4) - (3)(2) = 4k - 6$. Diketahui determinan $= 10$, maka $4k - 6 = 10 \\implies 4k = 16 \\implies k = 4$."
  },
  {
    id: 32,
    category: "Matriks",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan proses penentuan invers yang keliru, murid menganalisis letak kesalahan prosedur.",
    stimulus: "Seorang murid mencari invers dari matriks $A = \\begin{pmatrix} 3 & 2 \\\\ 1 & 4 \\end{pmatrix}$. Langkah murid tersebut adalah: Determinan = $(3)(4) - (2)(1) = 10$. Lalu murid menuliskan: $A^{-1} = \\frac{1}{10} \\begin{pmatrix} 3 & -2 \\\\ -1 & 4 \\end{pmatrix}$.",
    question: "Letak kesalahan prosedur yang dilakukan murid tersebut adalah...",
    options: [
      { key: "A", text: "Murid lupa menukar posisi elemen pada diagonal utama (seharusnya posisi 3 dan 4 saling bertukar tempat)" },
      { key: "B", text: "Perhitungan nilai determinannya salah, seharusnya bernilai 14" },
      { key: "C", text: "Tanda elemen diagonal samping seharusnya positif (+2 dan +1)" },
      { key: "D", text: "Nilai pecahan pengali seharusnya 10, bukan 1/10" }
    ],
    answer: "A",
    explanation: "Untuk matriks $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, adjoinnya adalah $\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$. Murid lupa menukar posisi elemen diagonal utama $a$ dan $d$ (3 dan 4), seharusnya adjoinnya adalah $\\begin{pmatrix} 4 & -2 \\\\ -1 & 3 \\end{pmatrix}$."
  },
  {
    id: 33,
    category: "Matriks",
    type: "PG",
    level: "C2 (Memahami)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan persamaan AX=B dan bentuk penyelesaiannya, murid mengidentifikasi syarat keberadaan invers A.",
    stimulus: "Diberikan persamaan matriks $AX = B$, di mana $A, X,$ dan $B$ adalah matriks berordo $2 \\times 2$. Bentuk penyelesaiannya adalah $X = A^{-1}B$.",
    question: "Syarat mutlak agar matriks $A^{-1}$ ada (matriks $A$ memiliki invers) sehingga penyelesaian $X$ bersifat tunggal adalah...",
    options: [
      { key: "A", text: "Determinan matriks A tidak boleh sama dengan nol (det(A) ≠ 0 / non-singular)" },
      { key: "B", text: "Matriks A harus merupakan matriks diagonal" },
      { key: "C", text: "Determinan matriks A harus bernilai positif" },
      { key: "D", text: "Matriks B harus sama dengan matriks identitas" }
    ],
    answer: "A",
    explanation: "Invers matriks $A^{-1} = \\frac{1}{\\det(A)} \\text{adj}(A)$ hanya terdefinisi jika penyebut $\\det(A) \\neq 0$. Matriks dengan determinan $\\neq 0$ disebut matriks non-singular."
  },
  {
    id: 34,
    category: "Matriks",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan tabel jumlah penjualan dan total pendapatan, murid memilih model perkalian matriks yang merepresentasikan data.",
    stimulus: "Sebuah toko kelontong mencatat penjualan beras dan gula selama dua hari:\n• Hari I: 4 kg beras dan 2 kg gula dengan pendapatan Rp64.000\n• Hari II: 3 kg beras dan 5 kg gula dengan pendapatan Rp83.000\nJika $x$ adalah harga per kg beras dan $y$ adalah harga per kg gula.",
    question: "Model perkalian matriks yang tepat untuk merepresentasikan data penjualan tersebut adalah...",
    options: [
      { key: "A", text: "[[4, 2], [3, 5]] * [[x], [y]] = [[64000], [83000]]" },
      { key: "B", text: "[[4, 3], [2, 5]] * [[x], [y]] = [[83000], [64000]]" },
      { key: "C", text: "[[4, 2], [3, 5]] * [[64000], [83000]] = [[x], [y]]" },
      { key: "D", text: "[[x], [y]] * [[4, 2], [3, 5]] = [[64000], [83000]]" }
    ],
    answer: "A",
    explanation: "Persamaan SPLDV: $4x + 2y = 64.000$ dan $3x + 5y = 83.000$. Dalam bentuk perkalian matriks: $\\begin{pmatrix} 4 & 2 \\\\ 3 & 5 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 64000 \\\\ 83000 \\end{pmatrix}$."
  },
  {
    id: 35,
    category: "Matriks",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Sedang",
    indikator: "Disajikan informasi harga dua barang dalam dua paket, murid memilih model persamaan matriks yang sesuai.",
    stimulus: "Toko buku menyediakan dua paket alat tulis:\n• Paket A: 2 buku dan 3 pensil seharga Rp18.000\n• Paket B: 3 buku dan 1 pensil seharga Rp20.000\nMisalkan harga sebuah buku adalah $b$ dan harga sebuah pensil adalah $p$.",
    question: "Model persamaan matriks yang sesuai dengan informasi kedua paket tersebut adalah...",
    options: [
      { key: "A", text: "[[2, 3], [3, 1]] * [[b], [p]] = [[18000], [20000]]" },
      { key: "B", text: "[[2, 3], [1, 3]] * [[b], [p]] = [[18000], [20000]]" },
      { key: "C", text: "[[2, 3], [3, 1]] * [[18000], [20000]] = [[b], [p]]" },
      { key: "D", text: "[[3, 2], [1, 3]] * [[b], [p]] = [[20000], [18000]]" }
    ],
    answer: "A",
    explanation: "Sistem persamaan: $2b + 3p = 18.000$ dan $3b + 1p = 20.000$. Bentuk matriks: $\\begin{pmatrix} 2 & 3 \\\\ 3 & 1 \\end{pmatrix} \\begin{pmatrix} b \\\\ p \\end{pmatrix} = \\begin{pmatrix} 18000 \\\\ 20000 \\end{pmatrix}$."
  }
];

// ==========================================
// DATA KISI-KISI & SOAL MATEMATIKA WAJIB KELAS XI (PAS)
// Unit: U1 Barisan dan Deret | U2 Matematika Keuangan | U3 Transformasi Fungsi
const MTKW_SUMMARY = {
  title: "Ringkasan Kilat Matematika Wajib Kelas XI (PAS)",
  sections: [
    {
      category: "1. Barisan dan Deret",
      points: [
        "**Barisan Aritmetika** (selisih antarsuku tetap): $U_n = a + (n-1)b$, dengan $a$ suku pertama dan beda $b = U_n - U_{n-1}$.",
        "  • Jika dua suku diketahui, misalnya $U_p$ dan $U_q$: $b = \\frac{U_q - U_p}{q - p}$, lalu $a = U_p - (p-1)b$.",
        "**Deret Aritmetika**: $S_n = \\frac{n}{2}\\left(2a + (n-1)b\\right) = \\frac{n}{2}(a + U_n)$.",
        "  • Untuk mencari banyak suku dari jumlah tertentu, bentuk persamaan kuadrat dalam $n$, lalu ambil nilai $n$ yang positif.",
        "**Barisan Geometri** (perbandingan antarsuku tetap): $U_n = a r^{n-1}$, dengan rasio $r = \\frac{U_n}{U_{n-1}}$.",
        "  • Jika dua suku diketahui: $r^{q-p} = \\frac{U_q}{U_p}$.",
        "**Deret Geometri**: $S_n = \\frac{a(r^n - 1)}{r - 1}$ untuk $r > 1$, dan $S_n = \\frac{a(1 - r^n)}{1 - r}$ untuk $r$ kurang dari 1. Awas: penyebutnya $r-1$, bukan $r$.",
        "**Mengenali pola pada soal cerita**:",
        "  • Bertambah atau berkurang dengan jumlah **tetap** → aritmetika. Bertambah atau berkurang dengan **persentase atau kelipatan** → geometri.",
        "  • Naik $p\\%$ → $r = 1 + \\frac{p}{100}$. Turun $p\\%$ → $r = 1 - \\frac{p}{100}$.",
        "  • Pantulan bola: tinggi pantulan pertama adalah suku pertama ($a$), bukan tinggi awal. Pembelahan bakteri: jumlah awal adalah kondisi awal, sehingga setelah $k$ kali membelah jumlahnya $U_0 \\cdot 2^k$."
      ]
    },
    {
      category: "2. Matematika Keuangan",
      points: [
        "**Bunga Tunggal**: bunga dihitung dari modal awal saja. $M_t = M(1 + i \\cdot t)$. Untuk bunga per tahun dengan waktu dalam bulan, $t = \\frac{\\text{bulan}}{12}$.",
        "**Bunga Majemuk**: bunga ikut berbunga. $M_n = M(1+i)^n$. Dipakai juga untuk memprediksi harga akibat inflasi: $H = H_0(1+i)^n$.",
        "**Diskonto**: potongan bunga karena dibayar sebelum jatuh tempo. $D = N \\cdot d \\cdot t$ dan nilai tunai $= N - D$ ($N$ = nilai nominal). Diskonto dihitung dari **nilai nominal**. Anjak piutang dan wesel memakai konsep ini.",
        "**Rente** (pembayaran atau penerimaan sama besar tiap periode):",
        "  • **Postnumerando** (di akhir periode): nilai akhir $S_n = R \\cdot \\frac{(1+i)^n - 1}{i}$, nilai sekarang $A_n = R \\cdot \\frac{1 - (1+i)^{-n}}{i}$.",
        "  • **Pranumerando** (di awal periode): nilainya $=$ nilai postnumerando $\\times (1+i)$, baik nilai akhir maupun nilai sekarang. Pembayaran pertama dilakukan di awal.",
        "**Anuitas** (angsuran tetap): angsuran $=$ bunga $+$ angsuran pokok. Bunga periode $=$ sisa pinjaman $\\times i$, angsuran pokok $=$ anuitas $-$ bunga, sisa pinjaman baru $=$ sisa lama $-$ angsuran pokok. Pelunasan dipercepat = nilai tunai seluruh angsuran yang tersisa.",
        "**Bunga Flat**: bunga dihitung dari pokok awal untuk seluruh masa kredit (konsep bunga tunggal), sehingga bunga efektifnya lebih tinggi daripada bunga yang dihitung dari sisa pinjaman."
      ]
    },
    {
      category: "3. Transformasi Fungsi",
      points: [
        "**Translasi** $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ pada fungsi $y = f(x)$: $y = f(x - a) + b$ ($x$ diganti $x - a$, lalu ditambah $b$).",
        "**Refleksi terhadap sumbu-$X$**: $y = -f(x)$. **Refleksi terhadap sumbu-$Y$**: $y = f(-x)$.",
        "**Urutan penting**: transformasi dilakukan satu per satu sesuai urutan yang disebut. Refleksi lalu translasi **tidak sama** dengan translasi lalu refleksi.",
        "**Parabola** $y = a(x-p)^2 + q$ memiliki titik puncak $(p, q)$. Translasi $\\begin{pmatrix} h \\\\ k \\end{pmatrix}$ menggeser puncak menjadi $(p + h, q + k)$. Untuk $y = ax^2 + bx + c$: $x_p = -\\frac{b}{2a}$.",
        "**Fungsi eksponen** $y = a^x$: melalui $(0, 1)$ dengan asimtot horizontal $y = 0$. Pada $y = \\pm a^{x-h} + k$, asimtot horizontalnya menjadi $y = k$.",
        "  • Refleksi sumbu-$X$: $y = -a^x$, melalui $(0, -1)$, grafik turun, asimtot tetap $y = 0$. Translasi vertikal sejauh $k$ menggeser asimtot menjadi $y = k$."
      ]
    }
  ]
};

const MTKW_QUESTIONS = [
  {
    id: 1,
    category: "Barisan & Deret",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Menentukan suku ke-n pada konteks produksi dengan pertambahan tetap",
    stimulus: "Sebuah pabrik tas memproduksi 120 tas pada hari pertama. Setiap hari berikutnya, produksi bertambah 15 tas dari hari sebelumnya.",
    question: "Banyak tas yang diproduksi pada hari ke-12 adalah...",
    options: [
      { key: "A", text: "270 tas" },
      { key: "B", text: "285 tas" },
      { key: "C", text: "300 tas" },
      { key: "D", text: "315 tas" }
    ],
    answer: "B",
    explanation: "Pertambahan tetap 15 tas berarti barisan aritmetika dengan $a = 120$ dan $b = 15$. $U_{12} = a + 11b = 120 + 11(15) = 120 + 165 = 285$ tas."
  },
  {
    id: 2,
    category: "Barisan & Deret",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Menentukan rasio dan suku ke-n dari dua suku yang diketahui",
    stimulus: "Pada suatu barisan geometri diketahui suku kedua $U_2 = 6$ dan suku kelima $U_5 = 162$.",
    question: "Rasio dan suku ke-7 barisan tersebut berturut-turut adalah...",
    options: [
      { key: "A", text: "$r = 3$ dan $U_7 = 1.458$" },
      { key: "B", text: "$r = 3$ dan $U_7 = 486$" },
      { key: "C", text: "$r = 27$ dan $U_7 = 4.374$" },
      { key: "D", text: "$r = 2$ dan $U_7 = 384$" }
    ],
    answer: "A",
    explanation: "$r^{5-2} = \\frac{U_5}{U_2} = \\frac{162}{6} = 27$, sehingga $r = 3$. Suku pertama $a = \\frac{U_2}{r} = 2$. Maka $U_7 = a r^6 = 2 \\cdot 3^6 = 2 \\cdot 729 = 1.458$."
  },
  {
    id: 3,
    category: "Barisan & Deret",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan banyak suku dari jumlah deret pada konteks tabungan",
    stimulus: "Rina menabung di celengan. Pada bulan pertama ia menabung Rp20.000, kemudian setiap bulan berikutnya tabungannya bertambah Rp10.000 dari bulan sebelumnya. Jumlah seluruh tabungan Rina akhirnya mencapai Rp900.000.",
    question: "Banyak bulan yang dibutuhkan Rina untuk mencapai jumlah tabungan tersebut adalah...",
    options: [
      { key: "A", text: "10 bulan" },
      { key: "B", text: "11 bulan" },
      { key: "C", text: "12 bulan" },
      { key: "D", text: "15 bulan" }
    ],
    answer: "C",
    explanation: "Deret aritmetika dengan $a = 20.000$ dan $b = 10.000$. $S_n = \\frac{n}{2}\\left(2 \\cdot 20.000 + (n-1) \\cdot 10.000\\right) = 5.000n^2 + 15.000n$. Dari $S_n = 900.000$ diperoleh $n^2 + 3n - 180 = 0$, yaitu $(n + 15)(n - 12) = 0$. Nilai $n = -15$ ditolak, sehingga $n = 12$ bulan."
  },
  {
    id: 4,
    category: "Barisan & Deret",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menganalisis pola penurunan (pantulan bola) dan menentukan suku ke-n",
    stimulus: "Sebuah bola dijatuhkan dari ketinggian 81 meter. Setiap kali memantul, bola mencapai ketinggian $\\frac{2}{3}$ dari ketinggian pantulan sebelumnya.",
    question: "Tinggi pantulan ke-3 bola tersebut adalah...",
    options: [
      { key: "A", text: "16 meter" },
      { key: "B", text: "36 meter" },
      { key: "C", text: "54 meter" },
      { key: "D", text: "24 meter" }
    ],
    answer: "D",
    explanation: "Pantulan pertama mencapai $81 \\times \\frac{2}{3} = 54$ m, sehingga suku pertama $a = 54$ dan $r = \\frac{2}{3}$. Pantulan ke-3 adalah $U_3 = 54 \\times \\left(\\frac{2}{3}\\right)^2 = 54 \\times \\frac{4}{9} = 24$ meter. Awas: tinggi awal 81 m bukan suku pertama."
  },
  {
    id: 5,
    category: "Barisan & Deret",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan jumlah n suku pertama pada penyebaran informasi",
    stimulus: "Pada jam pertama, sebuah kabar disampaikan kepada 2 orang. Pada setiap jam berikutnya, banyak orang baru yang menerima kabar menjadi tiga kali lipat dari jam sebelumnya.",
    question: "Jumlah seluruh orang yang telah menerima kabar setelah 5 jam adalah...",
    options: [
      { key: "A", text: "162 orang" },
      { key: "B", text: "242 orang" },
      { key: "C", text: "486 orang" },
      { key: "D", text: "728 orang" }
    ],
    answer: "B",
    explanation: "Deret geometri dengan $a = 2$ dan $r = 3$. $S_5 = \\frac{2(3^5 - 1)}{3 - 1} = \\frac{2 \\cdot 242}{2} = 242$ orang. (162 adalah banyak penerima baru pada jam ke-5 saja, bukan jumlah seluruhnya.)"
  },
  {
    id: 6,
    category: "Barisan & Deret",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Menentukan suku ke-n pada pertumbuhan bakteri",
    stimulus: "Sebuah koloni berisi 500 bakteri. Setiap 30 menit, setiap bakteri membelah menjadi dua.",
    question: "Banyak bakteri setelah 3 jam adalah...",
    options: [
      { key: "A", text: "16.000 bakteri" },
      { key: "B", text: "3.000 bakteri" },
      { key: "C", text: "32.000 bakteri" },
      { key: "D", text: "64.000 bakteri" }
    ],
    answer: "C",
    explanation: "3 jam = 6 kali pembelahan (tiap 30 menit). Jumlah awal 500 adalah kondisi awal, sehingga banyak bakteri $= 500 \\times 2^6 = 500 \\times 64 = 32.000$. Memakai $2^5$ keliru karena 500 bukan hasil pembelahan pertama."
  },
  {
    id: 7,
    category: "Barisan & Deret",
    type: "PG",
    level: "C5 (Mengevaluasi)",
    kategori_kisi: "Sulit",
    indikator: "Mengevaluasi prosedur penyelesaian jumlah deret",
    stimulus: "Seorang siswa diminta menghitung jumlah lima suku pertama deret $4 + 12 + 36 + 108 + 324$. Pekerjaan siswa tersebut:\nLangkah 1: $a = 4$, $r = 3$, $n = 5$.\nLangkah 2: $S_5 = \\frac{4(3^5 - 1)}{3}$.\nLangkah 3: $S_5 = \\frac{4 \\cdot 242}{3} \\approx 322{,}7$.",
    question: "Evaluasi yang paling tepat terhadap prosedur siswa tersebut adalah...",
    options: [
      { key: "A", text: "Prosedur sudah benar karena untuk $r > 1$ rumus jumlahnya adalah $\\frac{a(r^n - 1)}{r}$" },
      { key: "B", text: "Prosedur salah pada Langkah 2: penyebut seharusnya $r - 1 = 2$, sehingga $S_5 = 484$" },
      { key: "C", text: "Prosedur salah pada Langkah 2: pangkat seharusnya $n - 1$, sehingga $S_5 = 160$" },
      { key: "D", text: "Prosedur salah pada Langkah 1: deret tersebut adalah deret aritmetika dengan beda 8" }
    ],
    answer: "B",
    explanation: "Rumus deret geometri untuk $r > 1$ adalah $S_n = \\frac{a(r^n - 1)}{r - 1}$, sehingga penyebutnya $r - 1 = 2$, bukan $r = 3$. Maka $S_5 = \\frac{4(243 - 1)}{2} = 484$. Cek langsung: $4 + 12 + 36 + 108 + 324 = 484$. (Angka 160 adalah jumlah empat suku pertama, bukan hasil perbaikan yang benar.)"
  },
  {
    id: 8,
    category: "Barisan & Deret",
    type: "PG",
    level: "C5 (Mengevaluasi)",
    kategori_kisi: "Sulit",
    indikator: "Membandingkan akumulasi dua pola pertumbuhan pengguna aplikasi",
    stimulus: "Dua aplikasi dirilis bersamaan. Pada hari pertama, masing-masing mendapat 100 pengguna baru. Aplikasi A mendapat pengguna baru 100 orang lebih banyak dari hari sebelumnya setiap hari. Aplikasi B mendapat pengguna baru dua kali lipat dari hari sebelumnya setiap hari.",
    question: "Setelah 6 hari, perbandingan total pengguna yang terkumpul pada kedua aplikasi yang benar adalah...",
    options: [
      { key: "A", text: "Aplikasi A lebih banyak 4.200 pengguna daripada aplikasi B" },
      { key: "B", text: "Keduanya sama banyak, yaitu 2.100 pengguna" },
      { key: "C", text: "Aplikasi B lebih banyak 4.200 pengguna daripada aplikasi A" },
      { key: "D", text: "Aplikasi B lebih banyak 2.600 pengguna daripada aplikasi A" }
    ],
    answer: "C",
    explanation: "Aplikasi A (aritmetika, $a = 100$, $b = 100$): $S_6 = \\frac{6}{2}(2 \\cdot 100 + 5 \\cdot 100) = 2.100$. Aplikasi B (geometri, $a = 100$, $r = 2$): $S_6 = \\frac{100(2^6 - 1)}{2 - 1} = 6.300$. Selisihnya $6.300 - 2.100 = 4.200$ dan B lebih banyak. Angka 2.600 berasal dari membandingkan pengguna baru hari ke-6 saja ($3.200 - 600$), padahal yang ditanyakan akumulasi."
  },
  {
    id: 9,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Menentukan nilai akhir simpanan dengan jangka waktu dalam bulan",
    stimulus: "Dina menyimpan uang Rp8.000.000 di bank dengan bunga tunggal 6% per tahun.",
    question: "Nilai akhir simpanan Dina setelah 9 bulan adalah...",
    options: [
      { key: "A", text: "Rp8.360.000" },
      { key: "B", text: "Rp8.040.000" },
      { key: "C", text: "Rp8.480.000" },
      { key: "D", text: "Rp12.320.000" }
    ],
    answer: "A",
    explanation: "Bunga $= 8.000.000 \\times 6\\% \\times \\frac{9}{12} = 360.000$. Nilai akhir $= 8.000.000 + 360.000 = 8.360.000$. (Rp8.480.000 adalah nilai setelah 1 tahun penuh.)"
  },
  {
    id: 10,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Menentukan nilai akhir investasi dengan faktor majemuk yang diberikan",
    stimulus: "Pak Hasan menginvestasikan Rp10.000.000 dengan bunga majemuk 5% per tahun selama 4 tahun. Diketahui $(1{,}05)^4 = 1{,}2155$.",
    question: "Nilai akhir investasi Pak Hasan adalah...",
    options: [
      { key: "A", text: "Rp12.000.000" },
      { key: "B", text: "Rp2.155.000" },
      { key: "C", text: "Rp12.762.800" },
      { key: "D", text: "Rp12.155.000" }
    ],
    answer: "D",
    explanation: "$M_4 = 10.000.000 \\times (1{,}05)^4 = 10.000.000 \\times 1{,}2155 = 12.155.000$. (Rp12.000.000 adalah hasil bila memakai bunga tunggal, dan Rp2.155.000 hanya bunganya saja.)"
  },
  {
    id: 11,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C5 (Mengevaluasi)",
    kategori_kisi: "Sulit",
    indikator: "Mengidentifikasi konsep matematika keuangan pada pelunasan dipercepat (nilai tunai angsuran tetap)",
    stimulus: "Bu Sari memiliki pinjaman dengan angsuran tetap Rp2.000.000 setiap bulan. Setelah membayar beberapa angsuran, masih tersisa 10 angsuran. Ia ingin melunasi seluruh sisa pinjaman sekaligus pada saat ini (pelunasan dipercepat) dengan tetap memperhitungkan bunga pinjaman.",
    question: "Konsep matematika keuangan yang tepat untuk menentukan jumlah pelunasannya adalah...",
    options: [
      { key: "A", text: "Jumlah seluruh sisa angsuran, yaitu 10 × Rp2.000.000, tanpa memperhitungkan bunga" },
      { key: "B", text: "Nilai akhir dari 10 angsuran yang tersisa pada akhir masa pinjaman" },
      { key: "C", text: "Nilai tunai (nilai sekarang) dari 10 angsuran tetap yang tersisa, dihitung dengan suku bunga pinjaman" },
      { key: "D", text: "Pokok pinjaman awal dikurangi jumlah angsuran yang telah dibayar" }
    ],
    answer: "C",
    explanation: "Pada pelunasan dipercepat, uang yang dibayar sekarang harus setara dengan seluruh angsuran yang tersisa. Karena angsuran itu seharusnya dibayar di masa depan, nilainya dibawa ke saat ini, yaitu nilai tunai (nilai sekarang) dari angsuran tetap dengan suku bunga pinjaman. Menjumlahkan angsuran tanpa bunga membuat debitur ikut membayar bunga masa depan yang belum berjalan."
  },
  {
    id: 12,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi konsep yang digunakan pada pencairan piutang (anjak piutang)",
    stimulus: "PT Maju menjual piutangnya senilai Rp50.000.000 yang jatuh tempo 3 bulan lagi kepada perusahaan anjak piutang. PT Maju menerima uang tunai sekarang yang jumlahnya lebih kecil dari Rp50.000.000.",
    question: "Konsep matematika keuangan yang digunakan pada transaksi tersebut adalah...",
    options: [
      { key: "A", text: "Bunga majemuk, karena nilai uang bertambah seiring waktu" },
      { key: "B", text: "Anuitas, karena pembayaran dilakukan dengan angsuran tetap" },
      { key: "C", text: "Rente pranumerando, karena pembayaran dilakukan di awal periode" },
      { key: "D", text: "Diskonto, karena nilai nominal piutang dipotong bunga akibat dicairkan sebelum jatuh tempo" }
    ],
    answer: "D",
    explanation: "Piutang yang dicairkan sebelum jatuh tempo dipotong bunga dari nilai nominalnya. Potongan ini disebut diskonto, sehingga nilai tunai yang diterima lebih kecil daripada nilai nominal."
  },
  {
    id: 13,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Menentukan nilai tunai wesel dengan diskonto",
    stimulus: "Sebuah wesel bernilai nominal Rp12.000.000 akan jatuh tempo 6 bulan lagi. Wesel tersebut dicairkan sekarang dengan diskonto 10% per tahun.",
    question: "Nilai tunai wesel tersebut adalah...",
    options: [
      { key: "A", text: "Rp11.400.000" },
      { key: "B", text: "Rp600.000" },
      { key: "C", text: "Rp10.800.000" },
      { key: "D", text: "Rp12.600.000" }
    ],
    answer: "A",
    explanation: "Diskonto $= 12.000.000 \\times 10\\% \\times \\frac{6}{12} = 600.000$. Nilai tunai $= 12.000.000 - 600.000 = 11.400.000$. (Rp600.000 hanyalah diskontonya, dan Rp10.800.000 adalah nilai tunai bila jangka waktunya 1 tahun.)"
  },
  {
    id: 14,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi konsep rente pranumerando pada tabungan berjangka dengan setoran awal periode",
    stimulus: "Ayu menabung Rp500.000 setiap awal bulan selama 2 tahun pada bank yang memberi bunga majemuk bulanan.",
    question: "Jenis rente yang sesuai dengan tabungan Ayu adalah...",
    options: [
      { key: "A", text: "Rente postnumerando, karena setoran dilakukan di akhir setiap periode" },
      { key: "B", text: "Rente pranumerando, karena setoran dilakukan di awal setiap periode sehingga setoran pertama sudah berbunga satu periode penuh" },
      { key: "C", text: "Anuitas, karena setoran jumlahnya tetap setiap bulan" },
      { key: "D", text: "Bunga tunggal, karena setoran tidak ikut berbunga" }
    ],
    answer: "B",
    explanation: "Rente pranumerando adalah rangkaian pembayaran yang dilakukan di awal setiap periode. Pada tabungan Ayu, setiap setoran dilakukan di awal bulan, sehingga setoran pertama sudah mendapat bunga satu periode penuh. Rente postnumerando berarti setoran di akhir periode."
  },
  {
    id: 15,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan nilai akhir rente postnumerando dengan faktor majemuk yang diberikan",
    stimulus: "Bu Dewi menyetor Rp1.000.000 setiap akhir tahun selama 4 tahun dengan bunga majemuk 10% per tahun. Diketahui $(1{,}1)^4 = 1{,}4641$.",
    question: "Nilai akhir seluruh setoran Bu Dewi pada akhir tahun ke-4 adalah...",
    options: [
      { key: "A", text: "Rp4.000.000" },
      { key: "B", text: "Rp5.105.100" },
      { key: "C", text: "Rp1.464.100" },
      { key: "D", text: "Rp4.641.000" }
    ],
    answer: "D",
    explanation: "Setoran di akhir periode adalah rente postnumerando. $S_4 = R \\cdot \\frac{(1+i)^4 - 1}{i} = 1.000.000 \\times \\frac{1{,}4641 - 1}{0{,}1} = 1.000.000 \\times 4{,}641 = 4.641.000$. (Rp5.105.100 adalah nilai akhir bila setoran dilakukan di awal tahun, yaitu pranumerando.)"
  },
  {
    id: 16,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi konsep rente postnumerando pada proyeksi dana pensiun",
    stimulus: "Seorang pekerja menyetor Rp2.000.000 setiap akhir bulan ke dana pensiun selama 20 tahun dengan bunga majemuk bulanan.",
    question: "Untuk memproyeksikan total dana yang terkumpul pada saat pensiun, konsep yang tepat digunakan adalah...",
    options: [
      { key: "A", text: "Nilai akhir rente postnumerando, karena setoran dilakukan di akhir periode dan yang dicari adalah total dana di masa depan" },
      { key: "B", text: "Nilai sekarang rente postnumerando, karena yang dicari adalah nilai setoran pada saat ini" },
      { key: "C", text: "Bunga tunggal, karena setoran bernilai sama setiap bulan" },
      { key: "D", text: "Diskonto, karena dana pensiun dicairkan lebih awal" }
    ],
    answer: "A",
    explanation: "Setoran di akhir setiap bulan adalah rente postnumerando. Karena yang ditanyakan adalah total dana yang terkumpul pada akhir masa setoran (masa depan), konsep yang dipakai adalah nilai akhir rente postnumerando. Nilai sekarang dipakai bila ingin mengetahui nilai seluruh setoran pada saat ini."
  },
  {
    id: 17,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C5 (Mengevaluasi)",
    kategori_kisi: "Sulit",
    indikator: "Menganalisis perhitungan bunga flat pada kredit untuk menentukan konsep dasarnya",
    stimulus: "Sebuah dealer menawarkan kredit motor seharga Rp18.000.000 dengan bunga flat 8% per tahun selama 2 tahun, dibayar dengan 24 angsuran bulanan. Perhitungan dealer:\nBunga = 18.000.000 × 8% × 2 = Rp2.880.000\nAngsuran per bulan = (18.000.000 + 2.880.000) ÷ 24 = Rp870.000",
    question: "Konsep dasar yang melandasi perhitungan bunga flat tersebut adalah...",
    options: [
      { key: "A", text: "Bunga majemuk, karena bunga dihitung dari saldo yang terus bertambah" },
      { key: "B", text: "Bunga tunggal, karena bunga dihitung dari pokok awal untuk seluruh masa kredit walaupun sisa pokok terus menurun" },
      { key: "C", text: "Anuitas, karena bunga dihitung dari sisa pinjaman setiap bulan" },
      { key: "D", text: "Diskonto, karena bunga dipotong di awal dari nilai pinjaman" }
    ],
    answer: "B",
    explanation: "Pada bunga flat, bunga dihitung dari pokok awal ($18.000.000$) untuk seluruh masa kredit, tanpa memperhatikan bahwa pokok pinjaman terus berkurang setiap kali angsuran dibayar. Ini adalah konsep bunga tunggal. Akibatnya, bunga efektif kredit flat lebih tinggi daripada angka 8% yang tertulis. Pada anuitas, bunga dihitung dari sisa pinjaman."
  },
  {
    id: 18,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi konsep nilai sekarang rente pranumerando pada evaluasi sewa dan beli",
    stimulus: "Sebuah toko membandingkan membeli mesin secara tunai seharga Rp40.000.000 dengan menyewa mesin seharga Rp10.000.000 per tahun yang dibayar di awal setiap tahun selama 5 tahun.",
    question: "Agar kedua pilihan dapat dibandingkan secara adil pada saat ini, biaya sewa harus dinyatakan sebagai...",
    options: [
      { key: "A", text: "Nilai akhir rente postnumerando" },
      { key: "B", text: "Nilai sekarang rente postnumerando, karena pembayaran pertama dilakukan satu periode kemudian" },
      { key: "C", text: "Nilai sekarang rente pranumerando, karena pembayaran sewa pertama dilakukan di awal, yaitu saat ini" },
      { key: "D", text: "Jumlah biasa 5 × Rp10.000.000 = Rp50.000.000 tanpa memperhitungkan bunga" }
    ],
    answer: "C",
    explanation: "Harga beli tunai adalah nilai pada saat ini, sehingga biaya sewa juga harus dinyatakan sebagai nilai pada saat ini. Karena sewa dibayar di awal setiap tahun (pembayaran pertama dilakukan sekarang), konsep yang tepat adalah nilai sekarang rente pranumerando. Menjumlahkan 5 pembayaran tanpa bunga mengabaikan nilai waktu uang."
  },
  {
    id: 19,
    category: "Matematika Keuangan",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Mengidentifikasi konsep yang tepat untuk memprediksi harga akibat inflasi tahunan",
    stimulus: "Harga sebuah barang saat ini Rp5.000.000. Inflasi diperkirakan 4% per tahun.",
    question: "Untuk memprediksi harga barang tersebut 3 tahun lagi, konsep yang tepat digunakan adalah...",
    options: [
      { key: "A", text: "Bunga tunggal, yaitu $5.000.000 \\times (1 + 3 \\times 0{,}04)$" },
      { key: "B", text: "Diskonto, karena harga dibayar sebelum jatuh tempo" },
      { key: "C", text: "Anuitas, karena kenaikan harga dibayar dengan angsuran tetap" },
      { key: "D", text: "Bunga majemuk, yaitu $5.000.000 \\times (1 + 0{,}04)^3$, karena kenaikan setiap tahun dihitung dari harga tahun sebelumnya" }
    ],
    answer: "D",
    explanation: "Inflasi bekerja berantai: kenaikan tahun berikutnya dihitung dari harga yang sudah naik pada tahun sebelumnya. Ini adalah konsep bunga majemuk, $H = H_0(1+i)^n = 5.000.000 \\times (1{,}04)^3 \\approx 5.624.320$."
  },
  {
    id: 20,
    category: "Transformasi Fungsi",
    type: "PG",
    level: "C3 (Menerapkan)",
    kategori_kisi: "Mudah",
    indikator: "Menentukan persamaan fungsi linear hasil translasi",
    stimulus: "Fungsi $f(x) = 2x + 3$ ditranslasikan oleh $T = \\begin{pmatrix} 4 \\\\ -1 \\end{pmatrix}$.",
    question: "Persamaan fungsi hasil translasi tersebut adalah...",
    options: [
      { key: "A", text: "$y = 2x - 6$" },
      { key: "B", text: "$y = 2x - 4$" },
      { key: "C", text: "$y = 2x + 10$" },
      { key: "D", text: "$y = 2x + 2$" }
    ],
    answer: "A",
    explanation: "Translasi $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ mengubah $y = f(x)$ menjadi $y = f(x - a) + b$. Maka $y = 2(x - 4) + 3 + (-1) = 2x - 8 + 3 - 1 = 2x - 6$."
  },
  {
    id: 21,
    category: "Transformasi Fungsi",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan parameter translasi dari perpindahan titik puncak parabola",
    stimulus: "Grafik fungsi $y = x^2 - 4x + 7$ ditranslasikan oleh $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ sehingga titik puncaknya berpindah ke $(5, -1)$.",
    question: "Nilai $a$ dan $b$ berturut-turut adalah...",
    options: [
      { key: "A", text: "$a = 7$ dan $b = 2$" },
      { key: "B", text: "$a = -3$ dan $b = 4$" },
      { key: "C", text: "$a = 3$ dan $b = -4$" },
      { key: "D", text: "$a = 3$ dan $b = -2$" }
    ],
    answer: "C",
    explanation: "Titik puncak awal: $x_p = -\\frac{b}{2a} = -\\frac{-4}{2} = 2$ dan $y_p = 2^2 - 4(2) + 7 = 3$, yaitu $(2, 3)$. Translasi memindahkan $(2, 3)$ ke $(5, -1)$, sehingga $a = 5 - 2 = 3$ dan $b = -1 - 3 = -4$."
  },
  {
    id: 22,
    category: "Transformasi Fungsi",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan persamaan hasil refleksi terhadap sumbu-Y dilanjutkan translasi",
    stimulus: "Grafik fungsi $y = x^2 + 2x - 3$ dicerminkan terhadap sumbu-$Y$, kemudian hasilnya ditranslasikan oleh $\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$.",
    question: "Persamaan grafik hasil transformasi tersebut adalah...",
    options: [
      { key: "A", text: "$y = x^2 - 2$" },
      { key: "B", text: "$y = x^2 - 4x + 2$" },
      { key: "C", text: "$y = -x^2 + 6$" },
      { key: "D", text: "$y = x^2 - 4x - 2$" }
    ],
    answer: "B",
    explanation: "Refleksi sumbu-$Y$ mengganti $x$ dengan $-x$: $y = (-x)^2 + 2(-x) - 3 = x^2 - 2x - 3$. Translasi $\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$: $y = (x-1)^2 - 2(x-1) - 3 + 2 = x^2 - 2x + 1 - 2x + 2 - 3 + 2 = x^2 - 4x + 2$. (Hasil $y = x^2 - 2$ muncul bila urutannya terbalik, translasi dulu baru refleksi.)"
  },
  {
    id: 23,
    category: "Transformasi Fungsi",
    type: "PG",
    level: "C5 (Mengevaluasi)",
    kategori_kisi: "Sulit",
    indikator: "Mengevaluasi prosedur penentuan fungsi hasil refleksi dan translasi",
    stimulus: "Diberikan $f(x) = x^2 - 3$. Seorang siswa menentukan hasil refleksi terhadap sumbu-$X$ dilanjutkan translasi $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ sebagai berikut:\nLangkah 1 (refleksi sumbu-$X$): $y = -(x^2 - 3) = -x^2 + 3$.\nLangkah 2 (translasi): $y = -(x + 2)^2 + 3 + 1 = -(x + 2)^2 + 4$.",
    question: "Evaluasi yang tepat terhadap pekerjaan siswa tersebut adalah...",
    options: [
      { key: "A", text: "Pekerjaan siswa sudah benar seluruhnya" },
      { key: "B", text: "Langkah 1 salah, seharusnya hasil refleksi sumbu-$X$ adalah $y = x^2 + 3$" },
      { key: "C", text: "Langkah 2 salah: translasi sejauh 2 ke kanan mengganti $x$ dengan $x - 2$, sehingga hasil yang benar adalah $y = -(x - 2)^2 + 4$" },
      { key: "D", text: "Langkah 2 salah: komponen vertikal seharusnya dikurangi, sehingga hasilnya $y = -(x - 2)^2 + 2$" }
    ],
    answer: "C",
    explanation: "Langkah 1 benar: refleksi sumbu-$X$ menghasilkan $y = -f(x) = -x^2 + 3$. Pada Langkah 2, translasi $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ berarti $x$ diganti $x - 2$ (bukan $x + 2$) dan hasilnya ditambah 1. Jadi $y = -(x - 2)^2 + 3 + 1 = -(x - 2)^2 + 4$."
  },
  {
    id: 24,
    category: "Transformasi Fungsi",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan titik pada grafik hasil refleksi terhadap sumbu-X dan translasi",
    stimulus: "Grafik $f(x) = x^2 - 4$ dicerminkan terhadap sumbu-$X$, kemudian ditranslasikan oleh $\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$.",
    question: "Titik yang terletak pada grafik hasil transformasi tersebut adalah...",
    options: [
      { key: "A", text: "$(5, 2)$" },
      { key: "B", text: "$(5, -2)$" },
      { key: "C", text: "$(3, -6)$" },
      { key: "D", text: "$(2, 6)$" }
    ],
    answer: "A",
    explanation: "Refleksi sumbu-$X$: $y = -(x^2 - 4) = -x^2 + 4$. Translasi $\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$: $y = -(x-3)^2 + 4 + 2 = -(x-3)^2 + 6$. Uji $x = 5$: $y = -(2)^2 + 6 = 2$, sehingga $(5, 2)$ terletak pada grafik. Titik lain tidak memenuhi: $x = 3$ memberi $y = 6$, dan $x = 2$ memberi $y = 5$."
  },
  {
    id: 25,
    category: "Transformasi Fungsi",
    type: "PG",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menafsirkan translasi grafik pada konteks lintasan bola",
    stimulus: "Lintasan sebuah bola yang ditendang dinyatakan dengan $h(x) = -x^2 + 6x$, dengan $h$ adalah tinggi bola (meter) dan $x$ adalah jarak mendatar (meter) dari titik tendangan. Pada tendangan berikutnya, lintasan bola merupakan hasil translasi lintasan pertama sejauh 2 meter ke kanan dan 1 meter ke atas.",
    question: "Penafsiran yang benar mengenai titik tertinggi lintasan baru adalah...",
    options: [
      { key: "A", text: "Titik tertinggi di $(1, 8)$: bola mencapai tinggi 8 meter pada jarak mendatar 1 meter" },
      { key: "B", text: "Titik tertinggi di $(3, 10)$: bola mencapai tinggi 10 meter pada jarak mendatar 3 meter" },
      { key: "C", text: "Titik tertinggi di $(5, 9)$: bola mencapai tinggi 9 meter pada jarak mendatar 5 meter" },
      { key: "D", text: "Titik tertinggi di $(5, 10)$: bola mencapai tinggi maksimum 10 meter pada jarak mendatar 5 meter" }
    ],
    answer: "D",
    explanation: "Ubah ke bentuk puncak: $h(x) = -(x - 3)^2 + 9$, sehingga titik tertinggi lintasan pertama adalah $(3, 9)$. Translasi 2 meter ke kanan dan 1 meter ke atas memindahkan puncak ke $(3 + 2, 9 + 1) = (5, 10)$. Artinya bola mencapai tinggi maksimum 10 meter pada jarak mendatar 5 meter."
  },
  {
    id: 26,
    category: "Barisan & Deret",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menganalisis kebenaran pernyataan berdasarkan dua suku yang diketahui",
    stimulus: "Pada suatu barisan aritmetika diketahui $U_3 = 11$ dan $U_8 = 31$.",
    question: "Pilih SEMUA pernyataan yang BENAR mengenai barisan tersebut. (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Beda barisan tersebut adalah 4" },
      { key: "B", text: "Suku pertama barisan tersebut adalah 3" },
      { key: "C", text: "Suku ke-10 barisan tersebut adalah 43" },
      { key: "D", text: "Rumus suku ke-$n$ adalah $U_n = 4n - 1$" },
      { key: "E", text: "Jumlah lima suku pertama barisan tersebut adalah 50" }
    ],
    answer: ["A", "B", "D"],
    explanation: "$b = \\frac{U_8 - U_3}{8 - 3} = \\frac{31 - 11}{5} = 4$ (A benar). $a = U_3 - 2b = 11 - 8 = 3$ (B benar). $U_n = 3 + (n-1)4 = 4n - 1$ (D benar). Pernyataan C salah karena $U_{10} = 4(10) - 1 = 39$. Pernyataan E salah karena $S_5 = \\frac{5}{2}(3 + 19) = 55$."
  },
  {
    id: 27,
    category: "Barisan & Deret",
    type: "PGK",
    level: "C5 (Mengevaluasi)",
    kategori_kisi: "Sulit",
    indikator: "Membandingkan pertumbuhan tetap dan pertumbuhan persentase dua usaha",
    stimulus: "Dua usaha memulai dengan omzet bulan pertama yang sama, yaitu Rp10 juta. Omzet usaha X naik tetap Rp2 juta setiap bulan. Omzet usaha Y naik 20% setiap bulan dari omzet bulan sebelumnya.",
    question: "Pilih SEMUA pernyataan yang BENAR. (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Pada bulan ke-2, omzet kedua usaha sama, yaitu Rp12 juta" },
      { key: "B", text: "Pada bulan ke-3, omzet usaha X lebih besar daripada usaha Y" },
      { key: "C", text: "Omzet usaha Y pada bulan ke-4 adalah Rp17,28 juta" },
      { key: "D", text: "Omzet usaha X membentuk barisan aritmetika, sedangkan omzet usaha Y membentuk barisan geometri" },
      { key: "E", text: "Mulai bulan ke-3, omzet usaha X selalu lebih besar daripada usaha Y" }
    ],
    answer: ["A", "C", "D"],
    explanation: "Usaha X: aritmetika ($a = 10$, $b = 2$) sehingga 10, 12, 14, 16, ... Usaha Y: geometri ($a = 10$, $r = 1{,}2$) sehingga omzetnya 10; 12; 14,4; 17,28; dan seterusnya. Bulan ke-2 sama-sama 12 (A benar). Bulan ke-3: X = 14 dan Y = 14,4, jadi Y lebih besar (B salah). Bulan ke-4: Y = 17,28 (C benar). D benar. E salah karena mulai bulan ke-3 omzet Y justru selalu lebih besar."
  },
  {
    id: 28,
    category: "Barisan & Deret",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menentukan kebenaran pernyataan tentang suku, rasio, dan jumlah",
    stimulus: "Diberikan barisan geometri $2, 6, 18, \\dots$",
    question: "Pilih SEMUA pernyataan yang BENAR. (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Rasio barisan tersebut adalah 3" },
      { key: "B", text: "Suku ke-5 barisan tersebut adalah 486" },
      { key: "C", text: "Jumlah empat suku pertama adalah 80" },
      { key: "D", text: "Rumus suku ke-$n$ adalah $U_n = 2 \\cdot 3^n$" },
      { key: "E", text: "Jumlah tiga suku pertama adalah 26" }
    ],
    answer: ["A", "C", "E"],
    explanation: "$r = \\frac{6}{2} = 3$ (A benar). $U_5 = 2 \\cdot 3^4 = 162$, bukan 486 (B salah; 486 adalah $U_6$). $S_4 = \\frac{2(3^4 - 1)}{3 - 1} = 80$ (C benar). Rumus yang benar adalah $U_n = 2 \\cdot 3^{n-1}$, bukan $2 \\cdot 3^n$ (D salah). $S_3 = 2 + 6 + 18 = 26$ (E benar)."
  },
  {
    id: 29,
    category: "Barisan & Deret",
    type: "PGK",
    level: "C6 (Mencipta)",
    kategori_kisi: "Sulit",
    indikator: "Memodelkan dan menyimpulkan tiga bilangan yang berubah pola",
    stimulus: "Tiga bilangan membentuk barisan aritmetika dengan jumlah 18. Jika bilangan ketiga ditambah 1, ketiga bilangan tersebut membentuk barisan geometri.",
    question: "Pilih SEMUA pernyataan yang BENAR. (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Bilangan kedua pada barisan aritmetika tersebut adalah 6" },
      { key: "B", text: "Salah satu kemungkinan ketiga bilangan tersebut adalah 4, 6, 8" },
      { key: "C", text: "Untuk bilangan 4, 6, 8, barisan geometri yang terbentuk memiliki rasio $\\frac{3}{2}$" },
      { key: "D", text: "Hanya ada satu kemungkinan barisan aritmetika yang memenuhi syarat" },
      { key: "E", text: "Barisan geometri yang terbentuk selalu memiliki rasio $\\frac{3}{2}$" }
    ],
    answer: ["A", "B", "C"],
    explanation: "Misalkan bilangannya $6 - d$, $6$, $6 + d$ (jumlah $= 18$, jadi bilangan kedua 6; A benar). Setelah suku ketiga ditambah 1: $(6 - d), 6, (7 + d)$ geometri, sehingga $6^2 = (6 - d)(7 + d)$, yaitu $d^2 + d - 6 = 0$ dan $d = 2$ atau $d = -3$. Untuk $d = 2$: 4, 6, 8 menjadi 4, 6, 9 dengan rasio $\\frac{3}{2}$ (B dan C benar). Untuk $d = -3$: 9, 6, 3 menjadi 9, 6, 4 dengan rasio $\\frac{2}{3}$, sehingga ada dua kemungkinan (D dan E salah)."
  },
  {
    id: 30,
    category: "Matematika Keuangan",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menganalisis pernyataan tentang bunga per periode dan saldo akhir",
    stimulus: "Modal Rp2.000.000 disimpan dengan bunga majemuk 10% per tahun selama 3 tahun.",
    question: "Pilih SEMUA pernyataan yang BENAR. (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Bunga pada tahun pertama adalah Rp200.000" },
      { key: "B", text: "Bunga pada tahun kedua adalah Rp200.000" },
      { key: "C", text: "Saldo akhir tahun ketiga adalah Rp2.662.000" },
      { key: "D", text: "Total bunga selama tiga tahun adalah Rp600.000" },
      { key: "E", text: "Bunga setiap tahun sama besar karena dihitung dari modal awal" }
    ],
    answer: ["A", "C"],
    explanation: "Tahun 1: bunga $= 10\\% \\times 2.000.000 = 200.000$, saldo 2.200.000 (A benar). Tahun 2: bunga $= 220.000$, saldo 2.420.000 (B salah). Tahun 3: bunga $= 242.000$, saldo 2.662.000 (C benar). Total bunga $= 662.000$, bukan 600.000 (D salah). Pada bunga majemuk, bunga setiap tahun membesar karena dihitung dari saldo tahun sebelumnya (E salah; itu ciri bunga tunggal)."
  },
  {
    id: 31,
    category: "Matematika Keuangan",
    type: "PGK",
    level: "C5 (Mengevaluasi)",
    kategori_kisi: "Sulit",
    indikator: "Menganalisis nilai akhir dan nilai sekarang rente postnumerando dan pranumerando",
    stimulus: "Setoran Rp1.000.000 dilakukan setiap tahun selama 3 tahun dengan bunga majemuk 10% per tahun. Diketahui $(1{,}1)^3 = 1{,}331$ dan $(1{,}1)^{-3} = 0{,}7513$.",
    question: "Pilih SEMUA pernyataan yang BENAR. (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Nilai akhir rente postnumerando adalah Rp3.310.000" },
      { key: "B", text: "Nilai akhir rente pranumerando adalah Rp3.641.000" },
      { key: "C", text: "Nilai akhir rente pranumerando lebih kecil daripada rente postnumerando" },
      { key: "D", text: "Nilai sekarang rente postnumerando adalah Rp2.487.000" },
      { key: "E", text: "Nilai sekarang rente pranumerando sama dengan rente postnumerando, yaitu Rp2.487.000" }
    ],
    answer: ["A", "B", "D"],
    explanation: "Postnumerando: nilai akhir $= 1.000.000 \\times \\frac{1{,}331 - 1}{0{,}1} = 3.310.000$ (A benar) dan nilai sekarang $= 1.000.000 \\times \\frac{1 - 0{,}7513}{0{,}1} = 2.487.000$ (D benar). Pranumerando $=$ postnumerando $\\times (1{,}1)$, sehingga nilai akhirnya $3.310.000 \\times 1{,}1 = 3.641.000$ (B benar) dan nilai sekarangnya $2.487.000 \\times 1{,}1 = 2.735.700$. Jadi rente pranumerando selalu lebih besar (C dan E salah)."
  },
  {
    id: 32,
    category: "Matematika Keuangan",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menganalisis pernyataan tentang diskonto dan nilai tunai",
    stimulus: "Sebuah wesel bernilai nominal Rp20.000.000 jatuh tempo 4 bulan lagi dan dicairkan sekarang dengan diskonto 9% per tahun.",
    question: "Pilih SEMUA pernyataan yang BENAR. (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Besar diskonto adalah Rp600.000" },
      { key: "B", text: "Nilai tunai wesel adalah Rp19.400.000" },
      { key: "C", text: "Nilai tunai wesel lebih besar daripada nilai nominalnya" },
      { key: "D", text: "Jika jangka waktunya 8 bulan dengan diskonto yang sama, besar diskonto menjadi dua kali lipat" },
      { key: "E", text: "Diskonto dihitung dari nilai tunai wesel" }
    ],
    answer: ["A", "B", "D"],
    explanation: "Diskonto $= 20.000.000 \\times 9\\% \\times \\frac{4}{12} = 600.000$ (A benar). Nilai tunai $= 20.000.000 - 600.000 = 19.400.000$ (B benar). Nilai tunai selalu lebih kecil dari nilai nominal (C salah). Dengan 8 bulan, diskonto $= 20.000.000 \\times 9\\% \\times \\frac{8}{12} = 1.200.000$, dua kali lipat (D benar). Diskonto dihitung dari nilai nominal, bukan nilai tunai (E salah)."
  },
  {
    id: 33,
    category: "Matematika Keuangan",
    type: "PGK",
    level: "C5 (Mengevaluasi)",
    kategori_kisi: "Sulit",
    indikator: "Menganalisis rencana angsuran pinjaman",
    stimulus: "Pinjaman Rp5.000.000 dilunasi dengan anuitas (angsuran tetap) Rp1.500.000 per bulan. Bunga 2% per bulan dihitung dari sisa pinjaman pada awal bulan.",
    question: "Pilih SEMUA pernyataan yang BENAR mengenai rencana angsuran bulan pertama dan kedua. (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Bunga bulan pertama adalah Rp100.000" },
      { key: "B", text: "Angsuran pokok bulan pertama adalah Rp1.400.000" },
      { key: "C", text: "Sisa pinjaman setelah angsuran kedua adalah Rp2.200.000" },
      { key: "D", text: "Bunga bulan kedua sama dengan bunga bulan pertama, yaitu Rp100.000" },
      { key: "E", text: "Angsuran pokok bulan kedua lebih besar daripada angsuran pokok bulan pertama" }
    ],
    answer: ["A", "B", "E"],
    explanation: "Bulan 1: bunga $= 2\\% \\times 5.000.000 = 100.000$ (A benar); angsuran pokok $= 1.500.000 - 100.000 = 1.400.000$ (B benar); sisa pinjaman $= 3.600.000$. Bulan 2: bunga $= 2\\% \\times 3.600.000 = 72.000$ (D salah); angsuran pokok $= 1.428.000$, lebih besar dari bulan pertama (E benar); sisa pinjaman $= 3.600.000 - 1.428.000 = 2.172.000$, bukan 2.200.000 (C salah). Pada anuitas, bunga mengecil dan angsuran pokok membesar, sementara total angsuran tetap."
  },
  {
    id: 34,
    category: "Transformasi Fungsi",
    type: "PGK",
    level: "C4 (Menganalisis)",
    kategori_kisi: "Sedang",
    indikator: "Menganalisis pernyataan tentang grafik fungsi eksponen hasil transformasi",
    stimulus: "Grafik fungsi $f(x) = 2^x$ dicerminkan terhadap sumbu-$X$, kemudian ditranslasikan oleh $\\begin{pmatrix} 0 \\\\ 4 \\end{pmatrix}$ sehingga menghasilkan grafik $g$.",
    question: "Pilih SEMUA pernyataan yang BENAR mengenai grafik $g$. (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Persamaan grafik $g$ adalah $y = -2^x + 4$" },
      { key: "B", text: "Asimtot horizontal grafik $g$ adalah $y = 0$" },
      { key: "C", text: "Grafik $g$ memotong sumbu-$Y$ di titik $(0, 3)$" },
      { key: "D", text: "Grafik $g$ merupakan fungsi naik" },
      { key: "E", text: "Grafik $g$ melalui titik $(1, 1)$" }
    ],
    answer: ["A", "C"],
    explanation: "Refleksi sumbu-$X$: $y = -2^x$. Translasi $\\begin{pmatrix} 0 \\\\ 4 \\end{pmatrix}$: $y = -2^x + 4$ (A benar). Asimtot horizontalnya bergeser dari $y = 0$ menjadi $y = 4$ (B salah). Saat $x = 0$: $y = -1 + 4 = 3$, jadi memotong sumbu-$Y$ di $(0, 3)$ (C benar). Karena $-2^x$ semakin kecil saat $x$ membesar, grafik $g$ turun (D salah). Saat $x = 1$: $y = -2 + 4 = 2$, bukan 1 (E salah)."
  },
  {
    id: 35,
    category: "Transformasi Fungsi",
    type: "PGK",
    level: "C6 (Mencipta)",
    kategori_kisi: "Sulit",
    indikator: "Menentukan komposisi transformasi yang tepat berdasarkan ciri grafik",
    stimulus: "Grafik $f(x) = 2^x$ ditransformasikan menjadi grafik $g$ dengan ciri-ciri: (i) grafik turun, (ii) memiliki asimtot horizontal $y = 3$, dan (iii) memotong sumbu-$Y$ di titik $(0, 2)$.",
    question: "Pilih SEMUA pernyataan yang BENAR. (Pilihan jawaban lebih dari satu)",
    options: [
      { key: "A", text: "Refleksi terhadap sumbu-$X$ dilanjutkan translasi $\\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$ menghasilkan grafik dengan ciri tersebut" },
      { key: "B", text: "Translasi $\\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$ dilanjutkan refleksi terhadap sumbu-$X$ menghasilkan asimtot $y = -3$, sehingga tidak sesuai dengan ciri tersebut" },
      { key: "C", text: "Refleksi terhadap sumbu-$X$ dilanjutkan translasi $\\begin{pmatrix} 0 \\\\ -3 \\end{pmatrix}$ menghasilkan grafik dengan ciri tersebut" },
      { key: "D", text: "Refleksi terhadap sumbu-$Y$ dilanjutkan translasi $\\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$ menghasilkan grafik dengan ciri tersebut" },
      { key: "E", text: "Persamaan grafik $g$ adalah $y = -2^x + 3$" }
    ],
    answer: ["A", "B", "E"],
    explanation: "Grafik turun dan asimtot di atas $y = 0$ menunjukkan adanya refleksi sumbu-$X$ dan translasi ke atas. Refleksi sumbu-$X$: $y = -2^x$, lalu translasi $\\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$: $y = -2^x + 3$ dengan asimtot $y = 3$ dan titik $(0, 2)$ (A dan E benar). Bila translasi dulu ($y = 2^x + 3$) lalu refleksi sumbu-$X$, hasilnya $y = -2^x - 3$ dengan asimtot $y = -3$ (B benar). Translasi $\\begin{pmatrix} 0 \\\\ -3 \\end{pmatrix}$ menghasilkan asimtot $y = -3$ (C salah). Refleksi sumbu-$Y$ menghasilkan $y = 2^{-x} + 3$ yang melalui $(0, 4)$, bukan $(0, 2)$ (D salah)."
  }
];

// ==========================================
// LOGIKA INTERAKTIF CBT & RINGKASAN MATERI (UNIVERSAL SEMUA MAPEL)

class ExamApp {
  constructor(config) {
    this.subject = config.subject; // 'SKI' | 'INDO' | 'FIKIH' | 'MTK'
    this.summaryData = config.summaryData;
    this.questionsData = config.questionsData;
    this.categories = config.categories; // array nama kategori

    this.currentIndex = 0;
    this.userAnswers = {}; // { [id]: 'A' | ['A', 'B'] }
    this.doubtStatus = {}; // { [id]: boolean }
    this.activeFilter = "Semua";
    this.activeTab = "soal"; // 'soal' | 'ringkasan'
    this.examMode = "latihan"; // 'latihan' (instant feedback) | 'ujian' (nilai di akhir)
    this.isSubmitted = false;

    this.init();
  }

  init() {
    this.renderFilterPills();
    this.renderQuestionNav();
    this.renderCurrentQuestion();
    this.renderSummary();
    this.updateCounters();
    this.setupEventListeners();

    // Cek apakah user ingin langsung buka tab ringkasan
    if (window.location.hash === '#ringkasan' || sessionStorage.getItem('openTab') === 'ringkasan') {
      sessionStorage.removeItem('openTab');
      const tabRingkasan = document.getElementById("tab-ringkasan-btn");
      if (tabRingkasan) {
        tabRingkasan.click();
      }
    }
  }

  getFilteredQuestions() {
    return this.questionsData.filter(q => this.isQuestionInFilter(q, this.activeFilter));
  }

  isQuestionInFilter(q, filter) {
    if (filter === "Semua") return true;
    if (filter === "Cerpen & Sejarah" || filter === "Cerpen") {
      return q.category.toLowerCase().includes("cerpen");
    }
    return q.category.toLowerCase().includes(filter.toLowerCase());
  }

  getCurrentQuestion() {
    const list = this.getFilteredQuestions();
    if (this.currentIndex >= list.length) this.currentIndex = 0;
    return list[this.currentIndex];
  }

  setupEventListeners() {
    // Mode toggle
    const pillLatihan = document.getElementById("mode-latihan");
    const pillUjian = document.getElementById("mode-ujian");
    if (pillLatihan && pillUjian) {
      pillLatihan.addEventListener("click", () => {
        this.examMode = "latihan";
        pillLatihan.classList.add("active");
        pillUjian.classList.remove("active");
        this.renderCurrentQuestion();
        this.renderQuestionNav();
      });
      pillUjian.addEventListener("click", () => {
        this.examMode = "ujian";
        pillUjian.classList.add("active");
        pillLatihan.classList.remove("active");
        this.renderCurrentQuestion();
        this.renderQuestionNav();
      });
    }

    // View tab buttons (Latihan Soal vs Ringkasan Materi)
    const tabSoal = document.getElementById("tab-soal-btn");
    const tabRingkasan = document.getElementById("tab-ringkasan-btn");
    const viewSoal = document.getElementById("view-soal");
    const viewRingkasan = document.getElementById("view-ringkasan");

    if (tabSoal && tabRingkasan) {
      tabSoal.addEventListener("click", () => {
        this.activeTab = "soal";
        tabSoal.classList.add("active");
        tabRingkasan.classList.remove("active");
        viewSoal.style.display = "block";
        viewRingkasan.style.display = "none";
      });

      tabRingkasan.addEventListener("click", () => {
        this.activeTab = "ringkasan";
        tabRingkasan.classList.add("active");
        tabSoal.classList.remove("active");
        viewSoal.style.display = "none";
        viewRingkasan.style.display = "block";
      });
    }

    // Navigasi soal sebelumnya / selanjutnya / ragu
    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");
    const btnDoubt = document.getElementById("btn-doubt");

    if (btnPrev) {
      btnPrev.addEventListener("click", () => {
        if (this.currentIndex > 0) {
          this.goToQuestion(this.currentIndex - 1);
        }
      });
    }

    if (btnNext) {
      btnNext.addEventListener("click", () => {
        const list = this.getFilteredQuestions();
        if (this.currentIndex < list.length - 1) {
          this.goToQuestion(this.currentIndex + 1);
        }
      });
    }

    if (btnDoubt) {
      btnDoubt.addEventListener("click", () => {
        const q = this.getCurrentQuestion();
        this.doubtStatus[q.id] = !this.doubtStatus[q.id];
        this.renderCurrentQuestion();
        this.renderQuestionNav();
      });
    }

    // Tombol Selesai & Nilai
    const finishBtn = document.getElementById("finish-btn");
    if (finishBtn) {
      finishBtn.addEventListener("click", () => this.submitExam());
    }

    // Tombol Reset
    const resetBtn = document.getElementById("reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        if (confirm("Apakah kamu yakin ingin mereset seluruh jawaban dan mulai lagi?")) {
          this.userAnswers = {};
          this.doubtStatus = {};
          this.isSubmitted = false;
          this.currentIndex = 0;
          this.renderCurrentQuestion();
          this.renderQuestionNav();
          this.updateCounters();
        }
      });
    }

    // Search input pada Ringkasan
    const searchInput = document.getElementById("summary-search-input");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        const keyword = e.target.value.toLowerCase().trim();
        this.filterSummary(keyword);
      });
    }
  }

  goToQuestion(idx) {
    this.currentIndex = idx;
    this.renderCurrentQuestion();
    this.renderQuestionNav();
    const card = document.querySelector('.question-card');
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  renderFilterPills() {
    const bar = document.getElementById("filter-bar");
    if (!bar) return;
    bar.innerHTML = "";

    // Pill Semua
    const totalCount = this.questionsData.length;
    const allPill = document.createElement("button");
    allPill.className = `filter-pill ${this.activeFilter === "Semua" ? "active" : ""}`;
    allPill.textContent = `Semua (${totalCount})`;
    allPill.addEventListener("click", () => {
      this.activeFilter = "Semua";
      this.currentIndex = 0;
      this.renderFilterPills();
      this.renderQuestionNav();
      this.renderCurrentQuestion();
    });
    bar.appendChild(allPill);

    // Kategori pills
    this.categories.forEach(cat => {
      const count = this.questionsData.filter(q => this.isQuestionInFilter(q, cat)).length;
      const pill = document.createElement("button");
      pill.className = `filter-pill ${this.activeFilter === cat ? "active" : ""}`;
      pill.textContent = `${cat} (${count})`;
      pill.addEventListener("click", () => {
        this.activeFilter = cat;
        this.currentIndex = 0;
        this.renderFilterPills();
        this.renderQuestionNav();
        this.renderCurrentQuestion();
      });
      bar.appendChild(pill);
    });
  }

  renderQuestionNav() {
    const grid = document.getElementById("number-grid");
    if (!grid) return;
    grid.innerHTML = "";

    const list = this.getFilteredQuestions();
    list.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.className = "num-btn";
      btn.textContent = q.id;

      if (idx === this.currentIndex) {
        btn.classList.add("current");
      }

      const ans = this.userAnswers[q.id];
      const isAnswered = ans !== undefined && (Array.isArray(ans) ? ans.length > 0 : ans !== null);
      const isDoubt = this.doubtStatus[q.id];

      if (isDoubt) {
        btn.classList.add("doubt");
      } else if (this.examMode === "latihan" || this.isSubmitted) {
        if (isAnswered) {
          const isCorrect = this.checkIsCorrect(q, ans);
          if (isCorrect) {
            btn.classList.add("correct");
          } else {
            btn.classList.add("wrong");
          }
        }
      } else {
        if (isAnswered) {
          btn.classList.add("answered");
        }
      }

      btn.addEventListener("click", () => {
        this.goToQuestion(idx);
      });

      grid.appendChild(btn);
    });
  }

  checkIsCorrect(question, userAnswer) {
    if (userAnswer === undefined || userAnswer === null) return false;
    if (Array.isArray(question.answer)) {
      if (!Array.isArray(userAnswer)) return false;
      if (question.answer.length !== userAnswer.length) return false;
      return question.answer.every(k => userAnswer.includes(k));
    }
    return question.answer === userAnswer;
  }

  renderCurrentQuestion() {
    const container = document.getElementById("question-container");
    if (!container) return;

    const list = this.getFilteredQuestions();
    if (list.length === 0) {
      container.innerHTML = "<p>Tidak ada soal pada kategori ini.</p>";
      return;
    }

    const q = this.getCurrentQuestion();
    const userAnswer = this.userAnswers[q.id];
    const isAnswered = userAnswer !== undefined && (Array.isArray(userAnswer) ? userAnswer.length > 0 : userAnswer !== null);
    const isCorrect = isAnswered && this.checkIsCorrect(q, userAnswer);
    const showInstantFeedback = (this.examMode === "latihan" && isAnswered) || this.isSubmitted;

    // Badges & Indikator
    let typeName = "Pilihan Ganda (PG)";
    if (q.type === "B-S") typeName = "Benar-Salah (B-S)";
    else if (q.type === "True/False" || q.type === "TF") typeName = "True / False";
    else if (q.type === "PGK") typeName = "Pilihan Ganda Kompleks (PGK)";
    else if (q.type === "Multiple Respond") typeName = "Multiple Respond (PGK)";

    let feedbackBadge = "";
    if (showInstantFeedback) {
      if (isCorrect) {
        feedbackBadge = `<span class="badge badge-result-correct">✓ Jawaban Kamu Benar!</span>`;
      } else {
        feedbackBadge = `<span class="badge badge-result-wrong">✗ Jawaban Kurang Tepat</span>`;
      }
    }

    let html = `
      <div class="question-badges">
        <span class="badge badge-number">Soal ${q.id}</span>
        <span class="badge badge-category">${q.category}</span>
        <span class="badge badge-type">${typeName}</span>
        <span class="badge badge-level">Level ${q.level}</span>
        ${feedbackBadge}
      </div>

      <div class="indicator-text">
        <span><strong>Indikator:</strong> ${q.indikator}</span>
      </div>

      ${q.stimulus ? `<div class="stimulus-box">${this.renderStimulus(q.stimulus)}</div>` : ""}

      <div class="question-prompt">${this.escapeHtml(q.question)}</div>

      <div class="options-list" id="options-group">
    `;

    // Render Options
    q.options.forEach(opt => {
      let isSelected = false;
      if (q.type === "PGK" || q.type === "Multiple Respond") {
        isSelected = Array.isArray(userAnswer) && userAnswer.includes(opt.key);
      } else {
        isSelected = userAnswer === opt.key;
      }

      let extraClass = isSelected ? "selected" : "";
      let statusBadge = "";

      if (showInstantFeedback) {
        if (q.type === "PGK" || q.type === "Multiple Respond") {
          const isKeyCorrect = q.answer.includes(opt.key);
          if (isSelected && isKeyCorrect) {
            extraClass += " correct";
            statusBadge = `<span class="option-status-badge badge-correct">✓ Benar</span>`;
          } else if (isSelected && !isKeyCorrect) {
            extraClass += " wrong";
            statusBadge = `<span class="option-status-badge badge-wrong">✗ Salah</span>`;
          } else if (!isSelected && isKeyCorrect) {
            extraClass += " correct-key";
            statusBadge = `<span class="option-status-badge badge-key">✓ Kunci Jawaban</span>`;
          }
        } else {
          if (opt.key === q.answer) {
            extraClass += " correct";
            if (isSelected) {
              statusBadge = `<span class="option-status-badge badge-correct">✓ Benar</span>`;
            } else {
              statusBadge = `<span class="option-status-badge badge-key">✓ Kunci Jawaban</span>`;
            }
          } else if (isSelected && opt.key !== q.answer) {
            extraClass += " wrong";
            statusBadge = `<span class="option-status-badge badge-wrong">✗ Jawaban Kamu Salah</span>`;
          }
        }
      }

      html += `
        <div class="option-item ${extraClass}" data-key="${opt.key}">
          ${(q.type === "PGK" || q.type === "Multiple Respond") ? 
            `<input type="checkbox" class="option-checkbox" ${isSelected ? "checked" : ""}>` : 
            `<div class="option-key">${opt.key}</div>`
          }
          <div class="option-text">${this.escapeHtml(opt.text)}</div>
          ${statusBadge}
        </div>
      `;
    });

    html += `</div>`;

    // Explanation Box if feedback active
    if (showInstantFeedback) {
      const boxClass = isCorrect ? "show-correct" : "show-wrong";
      const icon = isCorrect ? "✅ Tepat Sekali!" : "💡 Pembahasan Jawaban:";
      let correctAnswerText = "";
      if (Array.isArray(q.answer)) {
        correctAnswerText = q.answer.join(", ");
      } else {
        correctAnswerText = q.answer;
      }

      html += `
        <div class="explanation-card ${boxClass}">
          <div class="explanation-title">${icon} <span>Kunci: <strong>[${correctAnswerText}]</strong></span></div>
          <div class="explanation-body">${this.escapeHtml(q.explanation)}</div>
        </div>
      `;
    }

    container.innerHTML = html;
    if (window.MathJax && window.MathJax.typesetPromise) { window.MathJax.typesetPromise([container]).catch(() => {}); }

    // Attach Option Click Events
    const optionEls = container.querySelectorAll(".option-item");
    optionEls.forEach(el => {
      el.addEventListener("click", () => {
        const key = el.getAttribute("data-key");
        this.selectOption(q, key);
      });
    });

    // Update bottom nav buttons
    const btnPrev = document.getElementById("btn-prev");
    const btnNext = document.getElementById("btn-next");
    const btnDoubt = document.getElementById("btn-doubt");

    if (btnPrev) btnPrev.disabled = this.currentIndex === 0;
    if (btnNext) btnNext.disabled = this.currentIndex === list.length - 1;
    if (btnDoubt) {
      if (this.doubtStatus[q.id]) {
        btnDoubt.classList.add("active");
        btnDoubt.innerHTML = "⚑ Ragu-ragu (Aktif)";
      } else {
        btnDoubt.classList.remove("active");
        btnDoubt.innerHTML = "⚑ Ragu-ragu";
      }
    }
  }

  selectOption(question, key) {
    // Kunci posisi scroll saat ini agar TIDAK jumping / bolak-balik atas-bawah
    const currentScroll = window.pageYOffset || document.documentElement.scrollTop;

    if (question.type === "PGK" || question.type === "Multiple Respond") {
      let currentArr = this.userAnswers[question.id] || [];
      if (!Array.isArray(currentArr)) currentArr = [];
      if (currentArr.includes(key)) {
        currentArr = currentArr.filter(k => k !== key);
      } else {
        currentArr.push(key);
      }
      this.userAnswers[question.id] = currentArr;
    } else {
      this.userAnswers[question.id] = key;
    }

    this.renderCurrentQuestion();
    this.renderQuestionNav();
    this.updateCounters();

    // Kembalikan ke posisi scroll awal secara instan (zero jumping!)
    window.scrollTo({ top: currentScroll, behavior: 'instant' });
  }

  updateCounters() {
    const answeredCount = Object.keys(this.userAnswers).filter(k => {
      const val = this.userAnswers[k];
      return val !== undefined && (Array.isArray(val) ? val.length > 0 : val !== null);
    }).length;

    const counterEl = document.getElementById("progress-count");
    if (counterEl) {
      counterEl.textContent = `${answeredCount}/${this.questionsData.length} Terjawab`;
    }
    const fill = document.getElementById("progress-fill");
    if (fill) fill.style.width = `${(answeredCount / this.questionsData.length) * 100}%`;
  }

  submitExam() {
    this.isSubmitted = true;
    let correctCount = 0;
    let wrongCount = 0;
    let unansweredCount = 0;

    this.questionsData.forEach(q => {
      const ans = this.userAnswers[q.id];
      const isAnswered = ans !== undefined && (Array.isArray(ans) ? ans.length > 0 : ans !== null);
      if (!isAnswered) {
        unansweredCount++;
      } else {
        if (this.checkIsCorrect(q, ans)) {
          correctCount++;
        } else {
          wrongCount++;
        }
      }
    });

    const total = this.questionsData.length;
    const finalScore = Math.round((correctCount / total) * 100);

    // Show modal result
    this.showModalScore(finalScore, correctCount, wrongCount, unansweredCount);
    this.renderCurrentQuestion();
    this.renderQuestionNav();
  }

  showModalScore(score, correct, wrong, unanswered) {
    const existing = document.getElementById("score-modal");
    if (existing) existing.remove();

    const modal = document.createElement("div");
    modal.id = "score-modal";
    modal.className = "modal-overlay";
    modal.innerHTML = `
      <div class="modal-content">
        <h2>Hasil Evaluasi Ujian</h2>
        <div class="score-circle" style="--score:${score}">
          <div class="score-num">${score}</div>
          <div class="score-label">NILAI AKHIR</div>
        </div>
        <div class="modal-stats">
          <div class="stat-item" style="color: #16a34a;">
            <h4>${correct}</h4>
            <p>Benar</p>
          </div>
          <div class="stat-item" style="color: #dc2626;">
            <h4>${wrong}</h4>
            <p>Salah</p>
          </div>
          <div class="stat-item" style="color: #64748b;">
            <h4>${unanswered}</h4>
            <p>Kosong</p>
          </div>
        </div>
        <p style="font-size: 0.85rem; color: #475569; margin-bottom: 20px;">
          ${score >= 75 ? "🎉 Luar biasa! Pemahaman kisi-kisi sudah sangat matang. Siap menghadapi ujian!" : "💪 Tetap semangat! Pelajari kembali butir-butir ringkasan materi dan coba lagi."}
        </p>
        <div class="modal-buttons">
          <button class="action-btn btn-primary" id="btn-close-modal">Tutup & Review Soal</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById("btn-close-modal").addEventListener("click", () => {
      modal.remove();
    });
  }

  renderSummary() {
    const container = document.getElementById("summary-content");
    if (!container) return;

    let html = `
      <div class="summary-header-box">
        <div>
          <h2>${this.escapeHtml(this.summaryData.title)}</h2>
          <p style="color: var(--text-muted); font-size: 0.88rem;">
            Diringkas khusus dari butir-butir kisi-kisi resmi agar bisa dipelajari cepat dalam waktu singkat.
          </p>
        </div>
        <input type="text" id="summary-search-input" class="summary-search" placeholder="🔍 Cari nama tokoh, buku, konsep, pasal, rumus...">
      </div>
      <div id="summary-cards-container" style="display: flex; flex-direction: column; gap: 20px;">
    `;

    this.summaryData.sections.forEach((sec, idx) => {
      html += `
        <div class="summary-card" data-section="${idx}">
          <div class="summary-category-title">
            <span>📌 ${this.escapeHtml(sec.category)}</span>
          </div>
          <ul class="summary-points-list">
      `;

      sec.points.forEach(pt => {
        if (pt && typeof pt === "object" && pt.type === "formula") {
          html += `<li class="summary-formula-item">
            <h4 class="summary-point-title">∑ ${this.escapeHtml(pt.title || "Rumus")}</h4>
            <div class="summary-formula">${this.escapeHtml("$" + (pt.formula || "") + "$")}</div>
            ${pt.note ? `<p class="summary-note"><strong>Keterangan:</strong> ${this.escapeHtml(pt.note)}</p>` : ""}
          </li>`;
        } else if (pt && typeof pt === "object" && pt.type === "concept") {
          html += `<li class="summary-concept-item">
            <h4 class="summary-point-title">${this.escapeHtml(pt.title || "Konsep")}</h4>
            <p>${this.escapeHtml(pt.body || "")}</p>
          </li>`;
        } else {
          const rawPoint = String(pt);
          const headingMatch = rawPoint.match(/^\s*\*\*(.+?)\*\*\s*:\s*([\s\S]*)$/);
          if (headingMatch) {
            const heading = headingMatch[1];
            const body = headingMatch[2]
              .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
              .replace(/\*(.*?)\*/g, "<em>$1</em>")
              .replace(/([\u0600-\u06FF][\u0600-\u06FF\s،؛؟«»()\d]*)/g, '<span class="arabic-text">$1</span>');
            html += `<li class="summary-concept-item"><h4 class="summary-point-title">${this.escapeHtml(heading)}</h4><p>${body}</p></li>`;
          } else {
            const formatted = rawPoint
              .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
              .replace(/\*(.*?)\*/g, "<em>$1</em>")
              .replace(/([\u0600-\u06FF][\u0600-\u06FF\s،؛؟«»()\d]*)/g, '<span class="arabic-text">$1</span>');
            html += `<li>${formatted}</li>`;
          }
        }
      });

      html += `
          </ul>
        </div>
      `;
    });

    html += `
      </div>
      
      <!-- Tabel Kilat Jawaban Kisi-Kisi -->
      <div class="kisi-table-box">
        <h3 style="font-size: 1.1rem; color: #0f172a; margin-bottom: 12px; display: flex; align-items: center; gap: 8px;">
          📋 Tabel Kilat Kisi-Kisi & Kunci Jawaban Lengkap
        </h3>
        <table class="kisi-table">
          <thead>
            <tr>
              <th style="width: 50px;">No</th>
              <th style="width: 170px;">Materi Pokok</th>
              <th>Indikator Kisi-Kisi</th>
              <th style="width: 70px;">Bentuk</th>
              <th style="width: 220px;">Kunci & Konsep Utama</th>
            </tr>
          </thead>
          <tbody>
    `;

    this.questionsData.forEach(q => {
      let ansText = "";
      if (Array.isArray(q.answer)) {
        ansText = q.answer.map(k => {
          const opt = q.options.find(o => o.key === k);
          return `<strong>[${k}]</strong> ${opt ? opt.text : ""}`;
        }).join("<br>");
      } else {
        const opt = q.options.find(o => o.key === q.answer);
        ansText = `<strong>[${q.answer}]</strong> ${opt ? opt.text : ""}`;
      }

      html += `
        <tr>
          <td><strong>${q.id}</strong></td>
          <td><span class="badge badge-category" style="font-size: 0.72rem;">${q.category}</span></td>
          <td>${q.indikator}</td>
          <td><span class="badge badge-type" style="font-size: 0.72rem;">${q.type}</span></td>
          <td>${ansText}</td>
        </tr>
      `;
    });

    html += `
          </tbody>
        </table>
      </div>
    `;

    container.innerHTML = html;
    if (window.MathJax && window.MathJax.typesetPromise) { window.MathJax.typesetPromise([container]).catch(() => {}); }
  }

  filterSummary(keyword) {
    const cards = document.querySelectorAll("#summary-cards-container .summary-card");
    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      if (!keyword || text.includes(keyword)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  }

  renderStimulus(text) {
    const lines = String(text).split("\n");
    let out = "", buf = [], i = 0;
    const flush = () => { if (buf.length) { out += `<div class="stim-text">${this.escapeHtml(buf.join("\n"))}</div>`; buf = []; } };
    while (i < lines.length) {
      if (lines[i].trim().startsWith("|")) {
        flush();
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith("|")) { rows.push(lines[i].trim()); i++; }
        const cells = r => r.replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => this.escapeHtml(c.trim()));
        const isSep = r => /^\|?[\s:|-]+\|?$/.test(r) && r.includes("-");
        const head = cells(rows[0]);
        const body = rows.slice(1).filter(r => !isSep(r)).map(cells);
        out += `<div class="stim-table-wrap"><table class="stim-table"><thead><tr>${head.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
      } else { buf.push(lines[i]); i++; }
    }
    flush();
    return out;
  }

  escapeHtml(str) {
    if (!str) return "";
    const escaped = str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
    return escaped.replace(/([\u0600-\u06FF][\u0600-\u06FF\s،؛؟«»()\d]*)/g, '<span class="arabic-text">$1</span>');
  }
}

// ==========================================

// KONFIGURASI SEMUA MATA PELAJARAN TERPADU

// =========================================================================
// DATA KISI-KISI & SOAL PENDIDIKAN PANCASILA KELAS XI (PAS GANJIL 2026/2027)
// =========================================================================
const PANCASILA_SUMMARY = {
  "title": "Ringkasan Kilat Pendidikan Pancasila Kelas XI (PAS Ganjil 2026/2027)",
  "sections": [
    {
      "category": "1. Keterkaitan & Makna Sila-Sila Pancasila",
      "points": [
        "**Kesatuan Organik & Hierarkis Piramidal**: Sila-sila Pancasila saling menjiwai dan dijiwai. Sila ke-1 mendasari sila ke-2, ke-3, ke-4, dan ke-5; sila ke-5 menjadi muara tujuan keadilan sosial bagi seluruh rakyat.",
        "**Integrasi Demokrasi Politik (Sila ke-4) & Demokrasi Ekonomi (Sila ke-5)**: Kedaulatan rakyat tidak berhenti pada pemilihan umum politik, tetapi diwujudkan melalui kebijakan ekonomi yang berpihak pada kesejahteraan bersama dan pemerataan usaha rakyat.",
        "**Makna 'Adil' dan 'Beradab' (Sila ke-2)**: *Adil* berarti memperlakukan sesama secara objektif tanpa diskriminasi; *beradab* berarti menjunjung etika, empati, privasi, dan martabat kemanusiaan baik di ruang nyata maupun ruang digital.",
        "**Pelestarian Alam, Budaya, & Gotong Royong (Sila ke-3)**: Persatuan Indonesia mencakup kesatuan wilayah, kelestarian lingkungan hidup, kearifan lokal Nusantara, dan kerja sama kolektif menjaga keberlanjutan ekosistem.",
        "**Pemerataan Infrastruktur & Etos Keadilan Sosial (Sila ke-5)**: Pembangunan berkeadilan menjangkau daerah tertinggal, terdepan, dan terluar (3T) serta diimbangi etos kerja keras, hemat, dan tanggung jawab sosial."
      ]
    },
    {
      "category": "2. Pancasila sebagai Ideologi Negara, Meja Statis, & Leitstar Dinamis",
      "points": [
        "**Unsur Esensial Ideologi (Koento Wibisono)**: (1) **Keyakinan** (gagasan dasar yang diyakini kebenarannya), (2) **Mitos** (keyakinan bahwa gagasan tersebut pasti terwujud dan membawa kebahagiaan bersama), dan (3) **Loyalitas** (kesetiaan warga negara memperjuangkannya).",
        "**Ideologi Terbuka & Adaptif**: Nilai dasar Pancasila tetap, sedangkan nilai instrumental (UU/kebijakan) dan nilai praksisnya luwes mengikuti perkembangan zaman (termasuk era kecerdasan buatan/digital).",
        "**Meja Statis (Soekarno)**: Pancasila menjadi titik temu dan fondasi pemersatu yang kokoh di atas kemajemukan suku, agama, ras, dan budaya Nusantara.",
        "**Leitstar Dinamis (Bintang Penuntun)**: Pancasila mengarahkan kemajuan bangsa secara dinamis menuju cita-cita nasional, termasuk visi **Impian Indonesia 2085** sebagai pusat pendidikan, teknologi, dan peradaban dunia yang berkeadilan."
      ]
    },
    {
      "category": "3. Periodisasi Konstitusi & Perubahan UUD NRI Tahun 1945",
      "points": [
        "**Indikator Demokrasi (Affan Gaffar)**: (1) Akuntabilitas pemegang kekuasaan, (2) Rotasi kekuasaan secara damai, (3) Rekrutmen politik terbuka, (4) Pemilu yang jujur dan adil, (5) Pemenuhan hak-hak dasar warga negara.",
        "**Dinamika Periodisasi UUD**:",
        "  • **UUD 1945 (18 Agt 1945 – 27 Des 1949)**: Presidensial; berubah menjadi parlementer lewat Maklumat 14 Nov 1945.",
        "  • **Konstitusi RIS (27 Des 1949 – 17 Agt 1950)**: Bentuk negara serikat/federal; kembali ke NKRI lewat penggabungan negara bagian ke RI, Piagam Persetujuan RIS–RI, dan pengesahan UU Federal No. 7 Tahun 1950 tentang UUDS 1950.",
        "  • **UUDS 1950 (17 Agt 1950 – 5 Jul 1959)**: Demokrasi parlementer; Pemilu 1955 berjalan demokratis, namun kabinet sering berganti dan Konstituante gagal menyusun UUD baru.",
        "**Dekrit Presiden 5 Juli 1959**: Pembubaran Konstituante, berlakunya kembali UUD 1945, dan pembentukan MPRS/DPAS. Mengakhiri kebuntuan konstitusional tetapi memicu pemusatan kekuasaan presiden pada masa Demokrasi Terpimpin.",
        "**Perubahan I–IV UUD NRI Tahun 1945 (1999–2002)**:",
        "  • **Latar Belakang**: Mengatasi *executive heavy* dan ketiadaan *checks and balances*, serta mengubah paradigma kedaulatan dari supremasi MPR menjadi kedaulatan rakyat yang dilaksanakan **menurut UUD** (Pasal 1 ayat 2).",
        "  • **Pasal 37 & Kesepakatan Dasar MPR**: Usul minimal 1/3 anggota MPR; sidang sah dihadiri minimal 2/3 anggota MPR; putusan disetujui minimal 50% + 1 seluruh anggota MPR. Kesepakatan dasar: tidak mengubah Pembukaan UUD 1945, mempertahankan NKRI, mempertegas sistem presidensial, memasukkan bagian Penjelasan yang normatif ke batang tubuh, dan dilakukan secara **adendum**.",
        "  • **Penguatan Rule of Law & HAM**: Negara hukum (Pasal 1 ayat 3), pembentukan Mahkamah Konstitusi (MK) & Komisi Yudisial (KY), serta jaminan HAM (Pasal 28A–28J)."
      ]
    },
    {
      "category": "4. Perilaku Demokratis di Era Keterbukaan Informasi",
      "points": [
        "**Tantangan Demokrasi Digital**: Tantangan budaya politik dan kebebasan sipil (indeks demokrasi EIU), penyebaran hoaks, disinformasi, dan polarisasi media sosial.",
        "**Kebebasan Berpendapat Bertanggung Jawab**: Dijamin Pasal 28E ayat (3) UUD NRI 1945 dengan kewajiban menghormati hak orang lain dan ketertiban umum (Pasal 28J ayat 2), termasuk dalam penyampaian aspirasi siswa maupun seni mural.",
        "**Bernalar Kritis & Persamaan di Hadapan Hukum**: Verifikasi fakta sebelum berbagi informasi (*saring sebelum sharing*), kritik berbasis data secara santun, serta menjunjung asas *equality before the law* (Pasal 27 ayat 1)."
      ]
    }
  ]
};

const PANCASILA_QUESTIONS = [
  {
    "id": 1,
    "category": "Keterkaitan Antarsila Pancasila",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis integrasi demokrasi politik dan demokrasi ekonomi dalam keterkaitan sila ke-4 dan sila ke-5.",
    "stimulus": "Sebuah pemerintah daerah menyusun rencana anggaran melalui forum musyawarah terbuka yang melibatkan perwakilan warga desa, akademisi, dan pelaku UMKM. Hasil kesepakatan menetapkan prioritas penguatan koperasi produksi dan akses modal usaha kecil agar ketimpangan pendapatan berkurang.",
    "question": "Praktik penyelenggaraan pemerintahan tersebut menunjukkan integrasi antara demokrasi politik (sila ke-4) dan demokrasi ekonomi (sila ke-5) karena...",
    "options": [
      {
        "key": "A",
        "text": "Pengambilan keputusan publik dilakukan secara musyawarah partisipatif untuk mewujudkan pemerataan kesejahteraan sosial"
      },
      {
        "key": "B",
        "text": "Seluruh aset produksi daerah diserahkan sepenuhnya kepada mekanisme pasar bebas tanpa campur tangan pemerintah"
      },
      {
        "key": "C",
        "text": "Keputusan anggaran ditetapkan sepihak oleh kepala daerah demi mempercepat investasi korporasi besar"
      },
      {
        "key": "D",
        "text": "Partisipasi rakyat dibatasi hanya pada saat pelaksanaan pemilihan kepala daerah lima tahun sekali"
      }
    ],
    "answer": "A",
    "explanation": "Sila ke-4 diwujudkan melalui musyawarah perwakilan yang partisipatif dalam pengambilan keputusan publik (demokrasi politik), sedangkan sila ke-5 diwujudkan melalui arah kebijakan ekonomi yang memeratakan kesejahteraan rakyat (demokrasi ekonomi)."
  },
  {
    "id": 2,
    "category": "Makna Sila-Sila Pancasila",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi penerapan makna kata 'adil' dan 'beradab' pada sila kedua dalam penyelesaian konflik sosial dan ruang digital.",
    "stimulus": "Terjadi kesalahpahaman pembagian bantuan sosial di sebuah grup media sosial warga. Beberapa akun menyebarkan data pribadi dan melontarkan komentar yang merendahkan martabat salah satu pihak tanpa memeriksa fakta terlebih dahulu.",
    "question": "Evaluasi yang paling tepat terhadap penyelesaian konflik tersebut berdasarkan makna 'adil' dan 'beradab' pada sila kedua Pancasila adalah...",
    "options": [
      {
        "key": "A",
        "text": "Membalas komentar kasar dengan menyebarkan identitas pihak lawan agar tercipta efek jera"
      },
      {
        "key": "B",
        "text": "Menghentikan penyebaran data pribadi, memediasi kedua pihak secara objektif tanpa memihak, serta mengedepankan dialog santun yang menghormati martabat manusia"
      },
      {
        "key": "C",
        "text": "Memblokir seluruh warga yang mempertanyakan transparansi bantuan agar konflik segera berhenti"
      },
      {
        "key": "D",
        "text": "Membiarkan perdebatan merendahkan martabat terus berlangsung sebagai wujud kebebasan berekspresi mutlak"
      }
    ],
    "answer": "B",
    "explanation": "Makna 'adil' menuntut penilaian objektif berdasarkan fakta tanpa diskriminasi, sedangkan 'beradab' menuntut penghormatan terhadap privasi, etika komunikasi, dan harkat martabat manusia."
  },
  {
    "id": 3,
    "category": "Makna Sila-Sila Pancasila",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi penerapan makna kata 'adil' dan 'beradab' pada sila kedua dalam penyelesaian konflik sosial dan ruang digital.",
    "stimulus": "Dalam sebuah forum diskusi daring lintas daerah, seorang peserta menganggap tradisi daerahnya paling unggul dan merendahkan budaya peserta lain sebagai kebiasaan yang terbelakang.",
    "question": "Sikap peserta tersebut bertentangan dengan nilai kemanusiaan yang adil dan beradab karena...",
    "options": [
      {
        "key": "A",
        "text": "Mengabaikan prinsip persamaan derajat manusia dan merendahkan martabat budaya sesama warga bangsa"
      },
      {
        "key": "B",
        "text": "Mengutamakan musyawarah mufakat dalam menyikapi perbedaan pandangan"
      },
      {
        "key": "C",
        "text": "Menerapkan etika komunikasi digital yang menghargai keberagaman"
      },
      {
        "key": "D",
        "text": "Mengakui kesetaraan hak setiap warga negara dalam ruang publik"
      }
    ],
    "answer": "A",
    "explanation": "Sila kedua mengajarkan pengakuan persamaan derajat, persamaan hak, serta sikap saling menghormati martabat manusia tanpa sikap etnosentrisme."
  },
  {
    "id": 4,
    "category": "Makna Sila-Sila Pancasila",
    "type": "PG",
    "level": "C6 (Mencipta)",
    "kategori_kisi": "HOTS",
    "indikator": "Merancang solusi pelestarian alam, budaya, dan gotong royong sebagai bagian dari pengamalan sila Persatuan Indonesia.",
    "stimulus": "Sebuah kawasan wisata alam dan situs budaya lokal mulai mengalami pencemaran sampah plastik serta memudarnya tradisi kerja bakti warga akibat meningkatnya aktivitas komersial.",
    "question": "Rancangan solusi yang paling tepat sesuai pengamalan sila Persatuan Indonesia untuk mengatasi masalah tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Menutup kawasan wisata dari seluruh pengunjung luar daerah agar tradisi lokal terisolasi"
      },
      {
        "key": "B",
        "text": "Membentuk gerakan gotong royong lintas komunitas warga dan wisatawan untuk pengelolaan sampah serta festival pelestarian budaya lokal"
      },
      {
        "key": "C",
        "text": "Menyerahkan seluruh pengelolaan situs budaya kepada perusahaan asing tanpa keterlibatan warga setempat"
      },
      {
        "key": "D",
        "text": "Menghapus tradisi gotong royong warga dan menggantinya dengan denda komersial semata"
      }
    ],
    "answer": "B",
    "explanation": "Sila ketiga (Persatuan Indonesia) memadukan cinta tanah air, pelestarian alam dan budaya Nusantara, serta semangat gotong royong lintas elemen masyarakat."
  },
  {
    "id": 5,
    "category": "Makna Sila-Sila Pancasila",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi kebijakan pemerataan pembangunan infrastruktur dan etos keadilan sosial sebagai perwujudan sila kelima.",
    "stimulus": "Pemerintah mengalokasikan anggaran untuk membangun jalan penghubung, jaringan internet, dan puskesmas di wilayah kepulauan terluar meskipun keuntungan finansial jangka pendeknya lebih kecil dibandingkan pembangunan di kota besar.",
    "question": "Kebijakan tersebut mencerminkan pengamalan sila kelima Pancasila karena...",
    "options": [
      {
        "key": "A",
        "text": "Memprioritaskan keuntungan investasi jangka pendek di pusat industri utama"
      },
      {
        "key": "B",
        "text": "Mewujudkan pemerataan pembangunan dan akses layanan dasar yang adil bagi seluruh rakyat Indonesia tanpa terkecuali"
      },
      {
        "key": "C",
        "text": "Mengurangi tanggung jawab warga daerah dalam menjaga fasilitas publik"
      },
      {
        "key": "D",
        "text": "Memusatkan seluruh pertumbuhan ekonomi nasional di wilayah perkotaan"
      }
    ],
    "answer": "B",
    "explanation": "Sila kelima mengamanatkan keadilan distributif dan pemerataan hasil pembangunan ke seluruh wilayah Nusantara."
  },
  {
    "id": 6,
    "category": "Pancasila sebagai Ideologi Negara",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis terpenuhinya unsur esensial ideologi (mitos) Koento Wibisono serta sifat adaptif dan kontekstual Pancasila.",
    "stimulus": "Koento Wibisono menjelaskan bahwa suatu ideologi memuat tiga unsur esensial, yakni keyakinan, mitos, dan loyalitas. Di tengah perkembangan pesat kecerdasan buatan (AI), nilai-nilai Pancasila dijabarkan ke dalam regulasi etika digital dan perlindungan data pribadi.",
    "question": "Analisis yang tepat mengenai unsur 'mitos' dan sifat adaptif Pancasila dalam ilustrasi tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Unsur mitos berarti Pancasila berisi legenda masa lalu yang tidak dapat dipertanggungjawabkan secara rasional"
      },
      {
        "key": "B",
        "text": "Unsur mitos berarti keyakinan optimis bahwa nilai Pancasila mampu mewujudkan kesejahteraan bersama, sedangkan sifat adaptif tampak pada penjabaran nilai instrumental sesuai perkembangan zaman"
      },
      {
        "key": "C",
        "text": "Sifat adaptif berarti nilai dasar Pancasila dapat diganti setiap kali terjadi pergantian kepemimpinan nasional"
      },
      {
        "key": "D",
        "text": "Unsur loyalitas mewajibkan warga negara menerima seluruh kebijakan tanpa ruang kritik"
      }
    ],
    "answer": "B",
    "explanation": "Menurut Koento Wibisono, 'mitos' adalah keyakinan bahwa ideologi tersebut pasti membawa kebahagiaan/kesejahteraan jika diperjuangkan. Sifat adaptif Pancasila terletak pada keluwesan nilai instrumental dan praksis menjawab tantangan zaman tanpa mengubah nilai dasar."
  },
  {
    "id": 7,
    "category": "Meja Statis & Leitstar Dinamis",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis fungsi Pancasila sebagai meja statis dalam menyatukan kemajemukan etnis, agama, dan budaya Nusantara.",
    "stimulus": "Soekarno mengibaratkan Pancasila sebagai 'meja statis' tempat seluruh elemen bangsa Indonesia yang majemuk dari Sabang sampai Merauke dapat duduk bersama secara setara.",
    "question": "Makna analitis fungsi Pancasila sebagai meja statis bagi kehidupan berbangsa adalah...",
    "options": [
      {
        "key": "A",
        "text": "Pancasila menjadi titik temu dan fondasi pemersatu yang kokoh di atas keberagaman suku, agama, ras, dan budaya"
      },
      {
        "key": "B",
        "text": "Pancasila bersifat kaku sehingga menolak perkembangan ilmu pengetahuan dan teknologi"
      },
      {
        "key": "C",
        "text": "Pancasila menyeragamkan seluruh bahasa dan tradisi lokal menjadi satu budaya tunggal"
      },
      {
        "key": "D",
        "text": "Pancasila hanya berlaku bagi kelompok mayoritas dalam sistem ketatanegaraan"
      }
    ],
    "answer": "A",
    "explanation": "Sebagai meja statis, Pancasila menjadi landasan bersama (common platform) yang menyatukan seluruh kemajemukan tanpa menghapus identitas masing-masing daerah."
  },
  {
    "id": 8,
    "category": "Meja Statis & Leitstar Dinamis",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi peran Pancasila sebagai leitstar dinamis dalam merespons disrupsi era digital tanpa kehilangan jati diri.",
    "stimulus": "Arus globalisasi digital memudahkan masuknya budaya populer asing sekaligus membuka peluang kolaborasi ekonomi kreatif lintas negara bagi generasi muda Indonesia.",
    "question": "Perwujudan peran Pancasila sebagai leitstar dinamis (bintang penuntun) dalam menyikapi kondisi tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Memblokir seluruh akses platform digital global agar generasi muda terisolasi dari budaya luar"
      },
      {
        "key": "B",
        "text": "Meniru seluruh tren gaya hidup asing secara mentah agar dianggap modern"
      },
      {
        "key": "C",
        "text": "Memanfaatkan teknologi digital untuk berinovasi dan berkarya dengan tetap menyaring nilai asing berlandaskan etika dan kepribadian Pancasila"
      },
      {
        "key": "D",
        "text": "Membatasi penggunaan internet hanya untuk kepentingan birokrasi pemerintahan"
      }
    ],
    "answer": "C",
    "explanation": "Sebagai leitstar dinamis, Pancasila menuntun arah kemajuan bangsa secara aktif dan terbuka terhadap iptek, sambil menjaga filter moral dan jati diri bangsa."
  },
  {
    "id": 9,
    "category": "Meja Statis & Leitstar Dinamis",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi peran Pancasila sebagai leitstar dinamis dalam merespons disrupsi era digital tanpa kehilangan jati diri.",
    "stimulus": "Sejumlah mahasiswa mengembangkan aplikasi rantai pasok digital yang menghubungkan petani lokal langsung dengan konsumen melalui skema harga yang transparan dan adil.",
    "question": "Inovasi digital tersebut mencerminkan fungsi Pancasila sebagai leitstar dinamis karena...",
    "options": [
      {
        "key": "A",
        "text": "Mengarahkan pemanfaatan teknologi mutakhir untuk mewujudkan kemandirian ekonomi dan keadilan sosial"
      },
      {
        "key": "B",
        "text": "Menggantikan peran koperasi rakyat dengan monopoli korporasi digital"
      },
      {
        "key": "C",
        "text": "Menolak perkembangan teknologi informasi demi mempertahankan cara transaksi lama"
      },
      {
        "key": "D",
        "text": "Mengutamakan keuntungan pemodal besar di atas kesejahteraan petani produsen"
      }
    ],
    "answer": "A",
    "explanation": "Leitstar dinamis berfungsi sebagai kompas yang menggerakkan inovasi teknologi agar selaras dengan cita-cita kesejahteraan bersama dalam Pancasila."
  },
  {
    "id": 10,
    "category": "Periodisasi UUD di Indonesia",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi pelaksanaan indikator demokrasi Affan Gaffar pada periode UUD 1945 (1945-1949) dan UUDS 1950.",
    "stimulus": "Pada masa berlakunya UUDS 1950, Indonesia menyelenggarakan Pemilu 1955 yang diikuti puluhan partai politik dan berlangsung secara jujur, adil, serta demokratis. Namun di sisi lain, seringnya pergantian kabinet menyebabkan program pemerintah tidak berjalan stabil.",
    "question": "Jika dianalisis menggunakan indikator demokrasi Affan Gaffar, kondisi pada periode UUDS 1950 tersebut menunjukkan...",
    "options": [
      {
        "key": "A",
        "text": "Terpenuhinya indikator rekrutmen politik terbuka dan pemilu yang demokratis, namun akuntabilitas kinerja eksekutif terganggu instabilitas kabinet"
      },
      {
        "key": "B",
        "text": "Tidak adanya rotasi kekuasaan sama sekali karena seluruh partai politik dibubarkan"
      },
      {
        "key": "C",
        "text": "Pemusatan seluruh kekuasaan negara di tangan presiden tanpa pengawasan parlemen"
      },
      {
        "key": "D",
        "text": "Pemberangusan total kebebasan pers dan hak berserikat warga negara"
      }
    ],
    "answer": "A",
    "explanation": "Menurut Affan Gaffar, Pemilu 1955 dan kebebasan mendirikan partai memenuhi indikator rekrutmen terbuka dan pemilu bebas, meskipun sistem parlementer saat itu memicu jatuh bangunnya kabinet."
  },
  {
    "id": 11,
    "category": "Periodisasi UUD di Indonesia",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis dinamika ketatanegaraan pada masa Konstitusi RIS (1949) dan prosedur konstitusional kembali ke NKRI (1950).",
    "stimulus": "Bentuk negara serikat (RIS) hasil Konferensi Meja Bundar memicu tuntutan rakyat di berbagai negara bagian untuk kembali bersatu dalam Negara Kesatuan Republik Indonesia (NKRI).",
    "question": "Prosedur konstitusional yang ditempuh untuk mengubah bentuk negara serikat RIS kembali menjadi NKRI pada 17 Agustus 1950 adalah...",
    "options": [
      {
        "key": "A",
        "text": "Penerbitan Dekrit Presiden yang membubarkan seluruh parlemen negara bagian secara sepihak"
      },
      {
        "key": "B",
        "text": "Penggabungan negara-negara bagian ke dalam RI (Yogyakarta) diikuti Piagam Persetujuan RIS–RI dan pengesahan UU Federal No. 7 Tahun 1950 tentang UUDS 1950"
      },
      {
        "key": "C",
        "text": "Penyerahan mandat kedaulatan kembali kepada Kerajaan Belanda melalui PBB"
      },
      {
        "key": "D",
        "text": "Pelaksanaan referendum nasional di seluruh provinsi yang diawasi pasukan Sekutu"
      }
    ],
    "answer": "B",
    "explanation": "Didukung Mosi Integral Mohammad Natsir, negara-negara bagian menggabungkan diri ke RI, dilanjutkan Piagam Persetujuan 19 Mei 1950 dan pengesahan UU Federal No. 7 Tahun 1950 tentang UUDS 1950."
  },
  {
    "id": 12,
    "category": "Periodisasi UUD di Indonesia",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis dinamika ketatanegaraan pada masa Konstitusi RIS (1949) dan prosedur konstitusional kembali ke NKRI (1950).",
    "stimulus": "Pada masa berlakunya Konstitusi RIS (27 Desember 1949 – 17 Agustus 1950), wilayah Republik Indonesia hasil Proklamasi 1945 berstatus sebagai salah satu negara bagian dalam Republik Indonesia Serikat.",
    "question": "Implikasi ketatanegaraan dari pengaturan Konstitusi RIS tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Ir. Soekarno menjabat sebagai Presiden RIS, sedangkan Mr. Assaat menjabat sebagai Pemangku Jabatan Presiden Republik Indonesia di Yogyakarta"
      },
      {
        "key": "B",
        "text": "UUD 1945 tetap berlaku penuh di seluruh wilayah negara bagian RIS"
      },
      {
        "key": "C",
        "text": "Sistem pemerintahan yang dijalankan adalah presidensial murni tanpa perdana menteri"
      },
      {
        "key": "D",
        "text": "Majelis Permusyawaratan Rakyat (MPR) menjadi lembaga tertinggi negara"
      }
    ],
    "answer": "A",
    "explanation": "Selama masa RIS, Soekarno menjadi Presiden RIS (didampingi PM Mohammad Hatta), sementara negara bagian RI dipimpin oleh Pemangku Jabatan Presiden Mr. Assaat."
  },
  {
    "id": 13,
    "category": "Periodisasi UUD di Indonesia",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi latar belakang dikeluarkannya Dekrit Presiden 5 Juli 1959 dan dampaknya terhadap kontrol kekuasaan.",
    "stimulus": "Badan Konstituante hasil Pemilu 1955 gagal mencapai kuorum 2/3 suara untuk menetapkan UUD baru akibat perdebatan ideologis yang berlarut-larut, sementara stabilitas politik nasional memanas.",
    "question": "Evaluasi yang tepat mengenai latar belakang dan dampak Dekrit Presiden 5 Juli 1959 terhadap kontrol kekuasaan adalah...",
    "options": [
      {
        "key": "A",
        "text": "Mengatasi kebuntuan konstitusional dan mengembalikan UUD 1945, namun dalam praktiknya memicu pemusatan kekuasaan pada presiden (Demokrasi Terpimpin) karena lembaga negara dibentuk sementara oleh presiden"
      },
      {
        "key": "B",
        "text": "Memperkuat sistem parlementer liberal dengan memberikan hak penuh kepada DPR untuk memberhentikan presiden setiap saat"
      },
      {
        "key": "C",
        "text": "Menghapuskan kedudukan Pancasila sebagai dasar negara dan menggantinya dengan konstitusi federal"
      },
      {
        "key": "D",
        "text": "Meningkatkan mekanisme checks and balances antara eksekutif, legislatif, dan yudikatif secara seimbang"
      }
    ],
    "answer": "A",
    "explanation": "Dekrit 5 Juli 1959 menyelamatkan negara dari kebuntuan Konstituante, tetapi pelaksanaannya menyimpang ke arah sentralisasi kekuasaan pada era Demokrasi Terpimpin."
  },
  {
    "id": 14,
    "category": "Perubahan UUD NRI Tahun 1945",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis latar belakang perubahan UUD NRI Tahun 1945 terkait ketiadaan checks and balances dan perubahan paradigma kedaulatan.",
    "stimulus": "Sebelum amandemen, UUD 1945 memberikan kekuasaan sangat besar kepada presiden (executive heavy) tanpa pembatasan masa jabatan yang tegas, serta menempatkan MPR sebagai lembaga tertinggi negara pelaksana sepenuhnya kedaulatan rakyat.",
    "question": "Perubahan paradigma kedaulatan setelah amandemen Pasal 1 ayat (2) UUD NRI Tahun 1945 adalah...",
    "options": [
      {
        "key": "A",
        "text": "Kedaulatan berada di tangan rakyat dan dilaksanakan sepenuhnya oleh MPR"
      },
      {
        "key": "B",
        "text": "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar"
      },
      {
        "key": "C",
        "text": "Kedaulatan berada di tangan presiden sebagai mandataris tunggal rakyat"
      },
      {
        "key": "D",
        "text": "Kedaulatan berada di tangan Mahkamah Konstitusi sebagai penafsir tunggal konstitusi"
      }
    ],
    "answer": "B",
    "explanation": "Pasal 1 ayat (2) hasil amandemen mengubah supremasi MPR menjadi supremasi konstitusi: kedaulatan rakyat dilaksanakan menurut Undang-Undang Dasar."
  },
  {
    "id": 15,
    "category": "Perubahan UUD NRI Tahun 1945",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis latar belakang perubahan UUD NRI Tahun 1945 terkait ketiadaan checks and balances dan perubahan paradigma kedaulatan.",
    "stimulus": "Dalam sistem ketatanegaraan Indonesia pasca-amandemen UUD NRI Tahun 1945, Presiden tidak dapat membubarkan DPR, dan DPR tidak dapat menjatuhkan Presiden kecuali melalui proses pemakzulan (impeachment) yang melibatkan putusan Mahkamah Konstitusi.",
    "question": "Pengaturan tersebut dirancang untuk mewujudkan prinsip...",
    "options": [
      {
        "key": "A",
        "text": "Checks and balances (saling mengawasi dan mengimbangi) antarcabang kekuasaan negara"
      },
      {
        "key": "B",
        "text": "Supremasi parlemen di atas lembaga eksekutif dan yudikatif"
      },
      {
        "key": "C",
        "text": "Sentralisasi seluruh kewenangan perundang-undangan pada lembaga kepresidenan"
      },
      {
        "key": "D",
        "text": "Penghapusan fungsi pengawasan lembaga legislatif terhadap kebijakan anggaran"
      }
    ],
    "answer": "A",
    "explanation": "Mekanisme checks and balances mencegah dominasi mutlak satu cabang kekuasaan atas cabang kekuasaan lainnya."
  },
  {
    "id": 16,
    "category": "Perubahan UUD NRI Tahun 1945",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi prosedur perubahan UUD (Pasal 37) dan kesepakatan dasar MPR (sistem adendum, tidak mengubah Pembukaan & NKRI).",
    "stimulus": "Dalam melaksanakan Perubahan I–IV UUD NRI Tahun 1945 (1999–2002), MPR menyepakati lima kesepakatan dasar sebagai rambu-rambu konstitusional.",
    "question": "Alasan mendasar MPR menyepakati untuk tidak mengubah Pembukaan UUD 1945 dan melakukannya dengan cara adendum adalah...",
    "options": [
      {
        "key": "A",
        "text": "Pembukaan memuat dasar negara Pancasila dan tujuan Proklamasi 1945 sebagai kaidah pokok negara fundamental, sedangkan adendum menjaga keutuhan naskah asli tetap terbaca secara historis"
      },
      {
        "key": "B",
        "text": "Pasal 37 UUD 1945 melarang keras setiap perubahan terhadap batang tubuh maupun penjelasan UUD"
      },
      {
        "key": "C",
        "text": "Sistem adendum memungkinkan presiden mengubah pasal-pasal UUD melalui peraturan pemerintah pengganti undang-undang"
      },
      {
        "key": "D",
        "text": "Pembukaan UUD 1945 hanya berlaku sementara sampai terbentuknya undang-undang baru"
      }
    ],
    "answer": "A",
    "explanation": "Mengubah Pembukaan berarti membubarkan negara proklamasi 17 Agustus 1945. Sistem adendum melampirkan naskah perubahan tanpa menghapus naskah asli UUD 1945."
  },
  {
    "id": 17,
    "category": "Perubahan UUD NRI Tahun 1945",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi prosedur perubahan UUD (Pasal 37) dan kesepakatan dasar MPR (sistem adendum, tidak mengubah Pembukaan & NKRI).",
    "stimulus": "Menurut Pasal 37 UUD NRI Tahun 1945, usul perubahan pasal-pasal UUD dapat diagendakan dalam sidang MPR apabila diajukan oleh sekurang-kurangnya 1/3 dari jumlah anggota MPR beserta alasan yang jelas.",
    "question": "Syarat sah pengambilan putusan untuk mengubah pasal-pasal UUD dalam sidang paripurna MPR berdasarkan Pasal 37 ayat (3) dan (4) adalah...",
    "options": [
      {
        "key": "A",
        "text": "Sidang dihadiri sekurang-kurangnya 2/3 jumlah anggota MPR dan disetujui sekurang-kurangnya 50% + 1 dari seluruh anggota MPR"
      },
      {
        "key": "B",
        "text": "Sidang dihadiri 50% + 1 anggota MPR dan disetujui oleh suara terbanyak anggota yang hadir"
      },
      {
        "key": "C",
        "text": "Diusulkan oleh Presiden dan langsung disahkan melalui keputusan Presiden tanpa sidang MPR"
      },
      {
        "key": "D",
        "text": "Disetujui oleh seluruh anggota DPR dan DPD tanpa melibatkan kehadiran anggota MPR lainnya"
      }
    ],
    "answer": "A",
    "explanation": "Pasal 37 ayat (3) mensyaratkan kuorum kehadiran minimal 2/3 anggota MPR, dan ayat (4) mensyaratkan persetujuan minimal 50% + 1 dari seluruh jumlah anggota MPR."
  },
  {
    "id": 18,
    "category": "Perubahan UUD NRI Tahun 1945",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis substansi hasil Perubahan I-IV UUD NRI Tahun 1945 terhadap penguatan supremasi hukum (rule of law) dan hak warga.",
    "stimulus": "Salah satu hasil penting Perubahan UUD NRI Tahun 1945 adalah pembentukan Mahkamah Konstitusi (MK) dan dimasukkannya Bab XA tentang Hak Asasi Manusia (Pasal 28A–28J).",
    "question": "Keterkaitan substansial antara pembentukan Mahkamah Konstitusi dan penguatan supremasi hukum (rule of law) serta perlindungan hak warga negara adalah...",
    "options": [
      {
        "key": "A",
        "text": "MK berwenang menguji undang-undang terhadap UUD (judicial review) sehingga warga negara dapat membatalkan norma undang-undang yang melanggar hak konstitusionalnya"
      },
      {
        "key": "B",
        "text": "MK bertugas menggantikan Mahkamah Agung dalam memutus seluruh perkara pidana umum di tingkat daerah"
      },
      {
        "key": "C",
        "text": "MK berwenang menyusun rancangan undang-undang anggaran belanja negara setiap tahun"
      },
      {
        "key": "D",
        "text": "MK memiliki kewenangan mengangkat dan memberhentikan menteri kabinet secara langsung"
      }
    ],
    "answer": "A",
    "explanation": "Melalui kewenangan judicial review (Pasal 24C ayat 1), MK memastikan setiap produk undang-undang tunduk pada konstitusi dan melindungi hak konstitusional warga negara."
  },
  {
    "id": 19,
    "category": "Perubahan UUD NRI Tahun 1945",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis substansi hasil Perubahan I-IV UUD NRI Tahun 1945 terhadap penguatan supremasi hukum (rule of law) dan hak warga.",
    "stimulus": "Pasal 1 ayat (3) UUD NRI Tahun 1945 menegaskan bahwa 'Negara Indonesia adalah negara hukum', memindahkan ketentuan yang sebelumnya hanya berada di bagian Penjelasan ke dalam Batang Tubuh.",
    "question": "Makna strategis penegasan klausul tersebut dalam Batang Tubuh UUD NRI Tahun 1945 adalah...",
    "options": [
      {
        "key": "A",
        "text": "Penyelenggaraan kekuasaan negara wajib berdasar atas hukum (nomokrasi) dan menjamin persamaan kedudukan setiap warga di hadapan hukum, bukan berdasar kekuasaan belaka"
      },
      {
        "key": "B",
        "text": "Pemerintah dibebaskan dari tuntutan hukum apabila kebijakan diambil demi stabilitas politik"
      },
      {
        "key": "C",
        "text": "Hukum adat tidak lagi diakui keberadaannya dalam sistem hukum nasional"
      },
      {
        "key": "D",
        "text": "Hak asasi manusia berlaku tanpa batas meskipun melanggar ketertiban umum"
      }
    ],
    "answer": "A",
    "explanation": "Penegasan negara hukum dalam batang tubuh mengikat seluruh penyelenggara negara agar tunduk pada hukum dan menjamin kepastian hukum yang adil."
  },
  {
    "id": 20,
    "category": "Perilaku Demokratis Era Informasi",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi tantangan demokrasi Indonesia (skor EIU, hoaks, literasi) dan etika kritik di era keterbukaan informasi.",
    "stimulus": "Laporan Economist Intelligence Unit (EIU) kerap menyoroti tantangan kualitas demokrasi pada aspek budaya politik dan kebebasan sipil, sementara ruang digital diramaikan oleh ujaran kebencian, disinformasi, dan perundungan siber saat terjadi perbedaan pandangan politik.",
    "question": "Langkah evaluatif yang paling tepat untuk memperkuat kualitas demokrasi Indonesia di era keterbukaan informasi adalah...",
    "options": [
      {
        "key": "A",
        "text": "Meningkatkan literasi digital masyarakat dan membudayakan kritik publik berbasis data, rasionalitas, serta saling menghormati perbedaan pandangan"
      },
      {
        "key": "B",
        "text": "Menutup akses masyarakat untuk mengkritik kebijakan publik di media massa maupun media sosial"
      },
      {
        "key": "C",
        "text": "Membatasi partisipasi politik generasi muda agar tidak terpapar perbedaan pendapat"
      },
      {
        "key": "D",
        "text": "Mengandalkan buzzer untuk membungkam kelompok yang berbeda pandangan politik"
      }
    ],
    "answer": "A",
    "explanation": "Demokrasi yang sehat membutuhkan warga yang melek literasi digital, kritis berbasis fakta, dan menjunjung etika dialog tanpa hoaks atau ujaran kebencian."
  },
  {
    "id": 21,
    "category": "Perilaku Demokratis Era Informasi",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi tindakan berdasarkan UUD NRI 1945 tentang pembatasan pendapat siswa",
    "stimulus": "Pengurus OSIS memublikasikan tulisan kajian sopan dan berbasis data di majalah dinding sekolah yang mengkritik keterlambatan perbaikan fasilitas laboratorium. Namun, tulisan tersebut langsung dicopot tanpa dialog dan siswa penulisnya diancam sanksi.",
    "question": "Evaluasi terhadap tindakan pembatasan pendapat siswa tersebut berdasarkan UUD NRI Tahun 1945 adalah...",
    "options": [
      {
        "key": "A",
        "text": "Tindakan tersebut tidak sejalan dengan semangat Pasal 28E ayat (3) UUD NRI Tahun 1945 karena siswa menyampaikan aspirasi secara tertib, santun, dan bertanggung jawab"
      },
      {
        "key": "B",
        "text": "Tindakan tersebut sepenuhnya tepat karena siswa belum memiliki hak konstitusional untuk menyampaikan pendapat"
      },
      {
        "key": "C",
        "text": "Penyampaian aspirasi di lingkungan sekolah dilarang oleh Pasal 28J UUD NRI Tahun 1945"
      },
      {
        "key": "D",
        "text": "Kritik terhadap fasilitas pendidikan hanya boleh disampaikan oleh pihak luar sekolah"
      }
    ],
    "answer": "A",
    "explanation": "Pasal 28E ayat (3) menjamin kemerdekaan mengeluarkan pendapat. Selama disampaikan secara santun, objektif, dan tidak melanggar hak orang lain (Pasal 28J), aspirasi siswa patut didialogkan secara demokratis."
  },
  {
    "id": 22,
    "category": "Perilaku Demokratis Era Informasi",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis langkah bernalar kritis dari persoalan kebijakan",
    "stimulus": "Beredar potongan video pendek di media sosial yang menyebutkan bahwa pemerintah akan menghapus seluruh bantuan pendidikan bagi pelajar tahun depan, sehingga memicu kepanikan.",
    "question": "Urutan langkah bernalar kritis yang paling tepat dalam menyikapi informasi kebijakan tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Menahan diri untuk tidak langsung membagikan, mencari dokumen resmi/pernyataan kementerian terkait, membandingkan dari berbagai media kredibel, lalu menyimpulkan secara objektif"
      },
      {
        "key": "B",
        "text": "Segera membagikan video tersebut ke seluruh grup keluarga agar semua orang bersiap melakukan protes"
      },
      {
        "key": "C",
        "text": "Memercayai sepenuhnya isi video karena memiliki jumlah tayangan dan komentar yang sangat banyak"
      },
      {
        "key": "D",
        "text": "Menulis komentar emosional yang menyerang pembuat kebijakan sebelum membaca aturan lengkapnya"
      }
    ],
    "answer": "A",
    "explanation": "Bernalar kritis menuntut verifikasi sumber primer, perbandingan informasi dari kanal kredibel, serta pengendalian emosi sebelum menyebarkan informasi."
  },
  {
    "id": 23,
    "category": "Perilaku Demokratis Era Informasi",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis prinsip yang dilanggar dari kasus pejabat tidak diproses hukum",
    "stimulus": "Seorang pejabat publik terbukti melakukan pelanggaran lalu lintas berat yang membahayakan pengguna jalan lain, namun aparat di lapangan membiarkannya berlalu tanpa tilang karena jabatan yang disandangnya, berbeda dengan warga biasa yang langsung ditindak.",
    "question": "Prinsip negara hukum dan demokrasi yang dilanggar dalam peristiwa tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Equality before the law (persamaan kedudukan di hadapan hukum) sesuai Pasal 27 ayat (1) UUD NRI Tahun 1945"
      },
      {
        "key": "B",
        "text": "Otonomi daerah seluas-luasnya dalam penyelenggaraan pemerintahan"
      },
      {
        "key": "C",
        "text": "Kebebasan berserikat dan berkumpul dalam organisasi kemasyarakatan"
      },
      {
        "key": "D",
        "text": "Asas desentralisasi fiskal antara pemerintah pusat dan daerah"
      }
    ],
    "answer": "A",
    "explanation": "Pasal 27 ayat (1) UUD NRI 1945 menyatakan segala warga negara bersamaan kedudukannya di dalam hukum dan pemerintahan tanpa pengecualian jabatan."
  },
  {
    "id": 24,
    "category": "Perilaku Demokratis Era Informasi",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi mural yang sesuai dengan nilai demokrasi",
    "stimulus": "Sekelompok pemuda membuat mural di dinding ruang publik yang telah mendapat izin pemerintah daerah. Mural tersebut menggambarkan ajakan menjaga kelestarian sungai, antikorupsi, dan kerukunan antarwarga.",
    "question": "Mural tersebut dinilai sesuai dengan nilai-nilai demokrasi Pancasila karena...",
    "options": [
      {
        "key": "A",
        "text": "Menjadi ekspresi seni yang konstruktif, menghormati ketertiban ruang publik, serta menyampaikan pesan moral bagi kepentingan umum"
      },
      {
        "key": "B",
        "text": "Menyerang kehormatan pribadi individu tertentu dengan bahasa provokatif"
      },
      {
        "key": "C",
        "text": "Merusak fasilitas umum tanpa memperhatikan aturan dan hak pengguna jalan"
      },
      {
        "key": "D",
        "text": "Menyebarkan sentimen perpecahan antargolongan masyarakat"
      }
    ],
    "answer": "A",
    "explanation": "Ekspresi seni (mural) adalah bagian dari kebebasan berpendapat yang demokratis apabila ditempatkan pada ruang yang sah dan memuat pesan konstruktif tanpa merusak fasilitas atau memfitnah."
  },
  {
    "id": 25,
    "category": "Perilaku Demokratis Era Informasi",
    "type": "PG",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi Perilaku demokratis dalam menghadapi perilaku penyebar hoax",
    "stimulus": "Seorang anggota grup diskusi daring berulang kali menyebarkan berita bohong (hoaks) yang memicu ketegangan antarwarga.",
    "question": "Sikap demokratis dan bermartabat yang paling tepat dalam menghadapi perilaku penyebar hoaks tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Menyajikan tautan fakta klarifikasi dari sumber resmi secara santun dan melaporkan konten hoaks melalui fitur pelaporan platform atau kanal aduan resmi"
      },
      {
        "key": "B",
        "text": "Melakukan peretasan terhadap akun pribadi penyebar hoaks sebagai bentuk hukuman sosial"
      },
      {
        "key": "C",
        "text": "Mengajak anggota grup lain untuk merundung dan menghina keluarga penyebar hoaks"
      },
      {
        "key": "D",
        "text": "Ikut menyebarkan hoaks tandingan agar suasana grup menjadi seimbang"
      }
    ],
    "answer": "A",
    "explanation": "Menghadapi hoaks dilakukan dengan melawan disinformasi menggunakan data valid secara beretika dan menempuh jalur pelaporan resmi, bukan main hakim sendiri."
  },
  {
    "id": 26,
    "category": "Keterkaitan & Makna Pancasila",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis dimensi keterhubungan antarsila Pancasila dan penerapannya dalam studi kasus dampak lingkungan perusahaan.",
    "stimulus": "Sebuah perusahaan manufaktur membuang limbah cair tanpa pengolahan ke sungai sehingga merusak ekosistem ikan dan sumber air bersih warga sekitar. Setelah dilakukan musyawarah bersama warga dan pemerintah daerah, perusahaan membangun instalasi pengolahan air limbah (IPAL) dan memberikan kompensasi pemulihan lingkungan.",
    "question": "Pilihlah semua analisis keterhubungan antarsila Pancasila yang tepat dari studi kasus tersebut! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Pencemaran awal melanggar sila ke-2 dan sila ke-5 karena merampas hak warga atas lingkungan sehat dan penghidupan layak"
      },
      {
        "key": "B",
        "text": "Penyelesaian melalui dialog bersama warga dan pemerintah mencerminkan pengamalan sila ke-4 (musyawarah)"
      },
      {
        "key": "C",
        "text": "Tanggung jawab menjaga kelestarian alam dan solidaritas sosial mendukung persatuan masyarakat (sila ke-3) serta amanah menjaga ciptaan Tuhan (sila ke-1)"
      },
      {
        "key": "D",
        "text": "Pembangunan industri dibenarkan mengabaikan kelestarian alam asalkan menyerap banyak tenaga kerja"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pernyataan A, B, dan C menunjukkan keterkaitan organik sila ke-1 hingga ke-5 dalam kasus tanggung jawab lingkungan perusahaan. Pilihan D bertentangan dengan keadilan sosial dan kelestarian alam."
  },
  {
    "id": 27,
    "category": "Ideologi, Meja Statis & Leitstar",
    "type": "PGK",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi ciri ideologi adaptif, konsep meja statis & leitstar dinamis, serta target proyeksi Impian Indonesia 2085.",
    "stimulus": "Dalam visi proyeksi Impian Indonesia 2085, Indonesia dicita-citakan menjadi pusat pendidikan, teknologi, dan peradaban dunia yang menjunjung tinggi keadilan serta kesejahteraan berlandaskan Pancasila.",
    "question": "Pilihlah semua pernyataan yang BENAR mengenai ideologi adaptif, meja statis, leitstar dinamis, dan Impian Indonesia 2085! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Sebagai meja statis, Pancasila menjaga persatuan bangsa Indonesia yang majemuk sepanjang perjalanan menuju 2085"
      },
      {
        "key": "B",
        "text": "Sebagai leitstar dinamis, Pancasila menjadi bintang penuntun arah pembangunan SDM unggul, penguasaan iptek, dan keadilan sosial"
      },
      {
        "key": "C",
        "text": "Ideologi adaptif bermakna Pancasila terbuka terhadap perkembangan ilmu pengetahuan global tanpa kehilangan nilai dasarnya"
      },
      {
        "key": "D",
        "text": "Mewujudkan Impian Indonesia 2085 mengharuskan Indonesia mengganti nilai gotong royong dengan individualisme mutlak"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "A, B, dan C benar. Pancasila memadukan kokohnya fondasi persatuan (meja statis) dengan dinamika arah kemajuan (leitstar dinamis) menuju Impian Indonesia 2085."
  },
  {
    "id": 28,
    "category": "Ideologi, Meja Statis & Leitstar",
    "type": "PGK",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi ciri ideologi adaptif, konsep meja statis & leitstar dinamis, serta target proyeksi Impian Indonesia 2085.",
    "stimulus": "Pancasila sebagai ideologi terbuka memiliki tiga dimensi nilai: nilai dasar, nilai instrumental, dan nilai praksis.",
    "question": "Pilihlah semua pernyataan yang tepat mengenai ciri Pancasila sebagai ideologi yang adaptif dan kontekstual! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Nilai-nilai Pancasila digali dari kekayaan rohani, moral, dan budaya bangsa Indonesia sendiri"
      },
      {
        "key": "B",
        "text": "Nilai instrumental berupa undang-undang dan kebijakan publik dapat diperbarui mengikuti kebutuhan masyarakat modern"
      },
      {
        "key": "C",
        "text": "Pancasila menolak pemikiran kritis dan menuntut kepatuhan dogmatis tanpa dialog"
      },
      {
        "key": "D",
        "text": "Target Impian Indonesia 2085 menempatkan keunggulan sumber daya manusia dan keluhuran budi pekerti sebagai pilar utama"
      }
    ],
    "answer": [
      "A",
      "B",
      "D"
    ],
    "explanation": "Ideologi terbuka dan adaptif bersumber dari budaya bangsa sendiri (A), memiliki nilai instrumental dinamis (B), dan menuntun visi kemajuan SDM berkarakter di tahun 2085 (D). Pilihan C adalah ciri ideologi tertutup."
  },
  {
    "id": 29,
    "category": "Periodisasi & Amandemen UUD",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis perbandingan konstitusi (UUD 1945, RIS, UUDS 1950) serta mekanisme dan dampak amandemen UUD NRI 1945.",
    "stimulus": "Sepanjang sejarah ketatanegaraan Indonesia, pernah berlaku UUD 1945, Konstitusi RIS 1949, dan UUDS 1950 sebelum kembali ke UUD 1945 dan diamandemen pada 1999–2002.",
    "question": "Pilihlah semua pernyataan perbandingan konstitusi Indonesia yang BENAR! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Konstitusi RIS 1949 menetapkan bentuk negara serikat (federal), sedangkan UUD 1945 dan UUDS 1950 menetapkan bentuk negara kesatuan"
      },
      {
        "key": "B",
        "text": "Pada masa UUDS 1950 berlaku sistem pemerintahan parlementer dengan presiden sebagai kepala negara dan perdana menteri sebagai kepala pemerintahan"
      },
      {
        "key": "C",
        "text": "Setelah amandemen UUD NRI Tahun 1945, Presiden dan Wakil Presiden dipilih secara langsung oleh rakyat"
      },
      {
        "key": "D",
        "text": "Konstitusi RIS 1949 bertahan lebih dari sepuluh tahun hingga dikeluarkannya Dekrit Presiden 1959"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "A, B, dan C benar. Konstitusi RIS hanya berlaku sekitar 8 bulan (27 Desember 1949 – 17 Agustus 1950), sehingga D salah."
  },
  {
    "id": 30,
    "category": "Periodisasi & Amandemen UUD",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis perbandingan konstitusi (UUD 1945, RIS, UUDS 1950) serta mekanisme dan dampak amandemen UUD NRI 1945.",
    "stimulus": "Perubahan I–IV UUD NRI Tahun 1945 membawa reformasi mendasar dalam struktur kelembagaan negara Indonesia.",
    "question": "Pilihlah semua pernyataan yang BENAR mengenai mekanisme dan dampak amandemen UUD NRI Tahun 1945! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Masa jabatan Presiden dan Wakil Presiden dibatasi maksimal dua periode (5 tahun per periode)"
      },
      {
        "key": "B",
        "text": "MPR tidak lagi berkedudukan sebagai lembaga tertinggi negara, melainkan sejajar dengan lembaga negara lainnya"
      },
      {
        "key": "C",
        "text": "Dibentuk lembaga negara baru di bidang kekuasaan kehakiman, yaitu Mahkamah Konstitusi dan Komisi Yudisial"
      },
      {
        "key": "D",
        "text": "Bentuk Negara Kesatuan Republik Indonesia dapat diubah apabila diusulkan oleh 1/3 anggota MPR"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "A, B, dan C merupakan hasil langsung amandemen UUD NRI 1945. Adapun Pasal 37 ayat (5) menegaskan khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan (D salah)."
  },
  {
    "id": 31,
    "category": "Periodisasi & Amandemen UUD",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menganalisis perbandingan konstitusi (UUD 1945, RIS, UUDS 1950) serta mekanisme dan dampak amandemen UUD NRI 1945.",
    "stimulus": "Lima kesepakatan dasar Panitia Ad Hoc I MPR menjadi pedoman baku dalam proses amandemen UUD NRI Tahun 1945.",
    "question": "Pilihlah semua poin yang termasuk dalam kesepakatan dasar MPR saat mengamandemen UUD NRI Tahun 1945! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Tidak mengubah Pembukaan UUD Negara Republik Indonesia Tahun 1945"
      },
      {
        "key": "B",
        "text": "Tetap mempertahankan Negara Kesatuan Republik Indonesia (NKRI)"
      },
      {
        "key": "C",
        "text": "Mempertegas sistem pemerintahan presidensial"
      },
      {
        "key": "D",
        "text": "Menghapus seluruh naskah asli UUD 1945 dan menggantinya dengan sistem parlementer"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Lima kesepakatan dasar MPR meliputi: tidak mengubah Pembukaan, mempertahankan NKRI, mempertegas sistem presidensial, memasukkan bagian Penjelasan yang normatif ke batang tubuh, dan dilakukan dengan cara adendum."
  },
  {
    "id": 32,
    "category": "Perilaku Demokratis Era Informasi",
    "type": "PGK",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi alur bernalar kritis menghadapi hoaks serta praktik kebebasan bertanggung jawab dan persamaan di depan hukum.",
    "stimulus": "Di era keterbukaan informasi, warga negara memiliki ruang luas untuk mengakses informasi sekaligus menyampaikan aspirasi publik melalui kanal digital maupun luring.",
    "question": "Pilihlah semua praktik yang mencerminkan kebebasan berpendapat yang bertanggung jawab dan bernalar kritis! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Memverifikasi kebenaran informasi melalui sumber resmi sebelum menyebarkannya di media sosial"
      },
      {
        "key": "B",
        "text": "Menyampaikan kritik terhadap kebijakan publik dengan data akurat, bahasa santun, dan solusi konstruktif"
      },
      {
        "key": "C",
        "text": "Menghormati hak privasi dan nama baik orang lain saat berdiskusi di ruang digital"
      },
      {
        "key": "D",
        "text": "Menyebarkan informasi provokatif demi mendapatkan perhatian publik secara cepat"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Kebebasan berpendapat harus disertai literasi verifikasi fakta (A), penyampaian santun berbasis data (B), dan penghormatan hak orang lain sesuai Pasal 28J UUD NRI 1945 (C)."
  },
  {
    "id": 33,
    "category": "Perilaku Demokratis di Sekolah",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan penyusunan tata tertib kelas, peserta didik dapat menentukan perilaku demokratis",
    "stimulus": "Pada awal semester, wali kelas bersama seluruh peserta didik mengadakan musyawarah untuk menyusun tata tertib kelas dan jadwal piket kebersihan agar suasana belajar kondusif.",
    "question": "Pilihlah semua perilaku demokratis yang tepat ditunjukkan peserta didik dalam kegiatan tersebut! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Mengajukan usulan aturan secara santun dengan mempertimbangkan kepentingan seluruh warga kelas"
      },
      {
        "key": "B",
        "text": "Mendengarkan pendapat teman yang berbeda pandangan tanpa memotong pembicaraan"
      },
      {
        "key": "C",
        "text": "Menerima dan melaksanakan hasil keputusan musyawarah kelas dengan penuh tanggung jawab meskipun usulan pribadinya tidak terpilih"
      },
      {
        "key": "D",
        "text": "Memaksakan kehendak kelompok tertentu agar terhindar dari kewajiban piket kelas"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Perilaku demokratis di sekolah ditandai dengan partisipasi aktif yang santun, menghargai pendapat orang lain, dan komitmen menjalankan keputusan bersama."
  },
  {
    "id": 34,
    "category": "Perilaku Demokratis Era Informasi",
    "type": "PGK",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan situasi arus informasi, peserta didik dapat mengevaluasi sikap yang tepat",
    "stimulus": "Menjelang pemilihan ketua OSIS, beredar pesan berantai di grup angkatan yang menuduh salah satu kandidat melakukan pelanggaran tanpa bukti yang jelas.",
    "question": "Pilihlah semua sikap demokratis dan kritis yang tepat dilakukan siswa dalam menyikapi situasi tersebut! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Tidak meneruskan pesan berantai yang belum terkonfirmasi kebenarannya"
      },
      {
        "key": "B",
        "text": "Mengonfirmasi informasi kepada panitia pemilihan OSIS (KPO) untuk mendapatkan kejelasan objektif"
      },
      {
        "key": "C",
        "text": "Mengajak teman-teman menilai kandidat berdasarkan visi, misi, dan rekam jejak program kerjanya"
      },
      {
        "key": "D",
        "text": "Langsung memboikot kandidat tersebut berdasarkan rumor yang beredar"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "A, B, dan C menunjukkan sikap demokratis yang objektif, anti-fitnah, dan berbasis verifikasi fakta."
  },
  {
    "id": 35,
    "category": "Karakteristik Negara Demokratis",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Disajikan contoh penerapan, peserta didik dapat mengklasifikasikan karakteristik demokrasi",
    "stimulus": "Suatu negara menyelenggarakan pemilihan umum secara berkala dengan asas langsung, umum, bebas, rahasia, jujur, dan adil; menjamin kebebasan pers; serta memiliki lembaga peradilan yang independen.",
    "question": "Pilihlah semua karakteristik negara demokratis yang tercermin dari ilustrasi tersebut! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Adanya rotasi kekuasaan secara damai dan konstitusional melalui pemilu yang jujur dan adil"
      },
      {
        "key": "B",
        "text": "Jaminan perlindungan hak asasi manusia dan kebebasan berekspresi warga negara"
      },
      {
        "key": "C",
        "text": "Tegaknya supremasi hukum dengan peradilan yang merdeka dan tidak memihak"
      },
      {
        "key": "D",
        "text": "Pemusatan seluruh kekuasaan negara pada satu partai tunggal tanpa oposisi"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Pemilu jurdil, kebebasan pers/HAM, dan peradilan independen merupakan pilar utama negara demokratis (A, B, C)."
  },
  {
    "id": 36,
    "category": "Menjiwai Pancasila",
    "type": "B-S",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi kebenaran konsep keterkaitan sila, keseimbangan global-nasional, kedudukan sila ke-5, unsur negara, dan sifat ideologi.",
    "stimulus": "Pernyataan: Sila-sila Pancasila merupakan satu kesatuan organik yang hierarkis dan piramidal, sehingga pengamalan sila kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia) tidak dapat dipisahkan dari nilai Ketuhanan, Kemanusiaan, Persatuan, dan Kerakyatan.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. Kelima sila Pancasila merupakan satu kesatuan utuh yang saling menjiwai dan dijiwai; sila ke-5 dijiwai oleh sila 1, 2, 3, dan 4."
  },
  {
    "id": 37,
    "category": "Menjiwai Pancasila",
    "type": "B-S",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi kebenaran konsep keterkaitan sila, keseimbangan global-nasional, kedudukan sila ke-5, unsur negara, dan sifat ideologi.",
    "stimulus": "Pernyataan: Sebagai ideologi terbuka dan adaptif, Pancasila mengizinkan perubahan nilai-nilai dasarnya sesuai dengan tren ideologi asing yang sedang populer di tingkat global.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Salah",
    "explanation": "SALAH. Dalam ideologi terbuka, nilai dasar Pancasila bersifat tetap dan tidak boleh diubah; yang bersifat dinamis dan menyesuaikan perkembangan zaman adalah nilai instrumental dan nilai praksisnya."
  },
  {
    "id": 38,
    "category": "Demokrasi & UUD NRI 1945",
    "type": "B-S",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi kebenaran indikator demokrasi, sejarah Konstitusi RIS, Dekrit 1959, dan Amandemen UUD NRI 1945.",
    "stimulus": "Pernyataan: Salah satu isi Dekrit Presiden 5 Juli 1959 adalah pembubaran Badan Konstituante dan penetapan berlakunya kembali UUD 1945 serta tidak berlakunya lagi UUDS 1950.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. Tiga diktum Dekrit Presiden 5 Juli 1959 adalah: (1) pembubaran Konstituante, (2) berlakunya kembali UUD 1945 dan tidak berlakunya UUDS 1950, serta (3) pembentukan MPRS dan DPAS."
  },
  {
    "id": 39,
    "category": "Demokrasi & UUD NRI 1945",
    "type": "B-S",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi kebenaran indikator demokrasi, sejarah Konstitusi RIS, Dekrit 1959, dan Amandemen UUD NRI 1945.",
    "stimulus": "Pernyataan: Pasca-amandemen UUD NRI Tahun 1945, kedaulatan berada di tangan rakyat dan dilaksanakan sepenuhnya oleh Majelis Permusyawaratan Rakyat (MPR) sebagai lembaga tertinggi negara.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Salah",
    "explanation": "SALAH. Rumusan tersebut adalah bunyi Pasal 1 ayat (2) sebelum amandemen. Setelah amandemen, Pasal 1 ayat (2) berbunyi: 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.'"
  },
  {
    "id": 40,
    "category": "Menjiwai Pancasila",
    "type": "B-S",
    "level": "C5 (Mengevaluasi)",
    "kategori_kisi": "HOTS",
    "indikator": "Mengevaluasi kebenaran konsep keterkaitan sila, keseimbangan global-nasional, kedudukan sila ke-5, unsur negara, dan sifat ideologi.",
    "stimulus": "Pernyataan: Dalam pergaulan internasional, Pancasila menuntut keseimbangan antara kepentingan nasional (nasionalisme) dan penghormatan terhadap nilai-nilai kemanusiaan universal (internasionalisme).",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. Sebagaimana ditegaskan Soekarno, internasionalisme tidak dapat hidup subur tanpa berakar pada nasionalisme, dan nasionalisme tidak dapat hidup subur jika tidak hidup dalam taman sarinya internasionalisme (sila ke-2 dan ke-3)."
  }
];

// =========================================================================
// DATA KISI-KISI & SOAL AL-QUR'AN HADITS KELAS XI (SAS GANJIL)
// =========================================================================
const QURDIS_SUMMARY = {
  "title": "Ringkasan Kilat Al-Qur'an Hadits Kelas XI (SAS Ganjil)",
  "sections": [
    {
      "category": "1. Hakikat Penciptaan Manusia & Khalifah di Bumi",
      "points": [
        "**Fase Penciptaan Manusia (QS. Al-Mu'minun: 12–14)**: (1) *Sulalah min thin* (saripati dari tanah), (2) *Nuthfah* (air mani/zigot), (3) *'Alaqah* (segumpal darah yang melekat), (4) *Mudghah* (segumpal daging), (5) *'Idzam* (tulang belulang), (6) *Lahm* (tulang dibungkus daging), (7) *Khalqan akhar* (makhluk yang berbentuk lain/ditiupkan ruh).",
        "**Potensi & Urutan Indera Manusia (QS. An-Nahl: 78)**: Allah mengeluarkan manusia dari perut ibu (*min buthuni ummahatikum*) dalam keadaan tidak mengetahui sesuatu pun, lalu memberi berturut-turut: **pendengaran (*as-sam'a*)**, **penglihatan (*al-abshar*)**, dan **hati nurani (*al-af'idah*)** agar bersyukur.",
        "**Manusia sebagai Khalifah (QS. Al-Baqarah: 30–32)**: Khalifah berarti pemimpin/pengelola bumi untuk memakmurkannya sesuai syariat Allah. Malaikat sempat mengira manusia akan berbuat kerusakan (*yufsidu fiha*) dan menumpahkan darah (*yasfikud-dima'*), sementara tugas malaikat adalah bertasbih memuji dan menyucikan Allah (*nusabbihu bihamdika wa nuqaddisu lak*).",
        "**Tujuan Penciptaan Jin & Manusia (QS. Az-Zariyat: 56)**: *Wa ma khalaqtul-jinna wal-insa illa liya'budun* — semata-mata untuk **beribadah/mengabdi kepada Allah Swt.** (mencakup ibadah *mahdhah* seperti shalat, puasa, zakat, haji dan *ghairu mahdhah*).",
        "**Sifat Bumi yang Diciptakan Allah (QS. Az-Zukhruf: 10)**: *Alladzi ja'ala lakumul-ardha mahdan* — bumi dijadikan sebagai **hamparan/tempat menetap yang nyaman** serta jalan-jalan agar manusia mendapat petunjuk."
      ]
    },
    {
      "category": "2. Hormat & Patuh kepada Orang Tua dan Guru (Birrul Walidain)",
      "points": [
        "**QS. Al-Isra': 23–24**: Perintah beribadah hanya kepada Allah dan berbuat baik (*ihsan*) kepada ibu-bapak. Dilarang mengucapkan perkataan kasar seperti **'ah' (*uffin*)**, dilarang membentak (*la tanharhuma*), wajib berkata mulia (*qaulan karima*), merendahkan diri penuh kasih sayang (*wakhfidh lahuma janahadz-dzulli minar-rahmah*), dan mendoakan: *Rabbirhamhuma kama rabbayani shaghira* ('Ya Tuhanku, sayangilah keduanya sebagaimana mereka berdua telah mendidik/merawatku waktu kecil').",
        "**Wasiat Luqman kepada Anaknya (QS. Luqman: 13–17)**:",
        "  • **Ayat 13**: Larangan menyekutukan Allah (*la tusyrik billah*), karena syirik adalah kezaliman yang besar (*zhulmun 'azhim*).",
        "  • **Ayat 14**: Pengorbanan ibu mengandung dalam keadaan lemah yang bertambah-tambah (*hamalat-hu ummuhu wahnan 'ala wahnin*) dan menyapihnya dalam dua tahun.",
        "  • **Ayat 15**: Jika orang tua memaksa menyekutukan Allah, **jangan ditaati dalam kemaksiatan**, namun **tetap pergauli keduanya di dunia dengan baik** (*wa shahibhuma fid-dunya ma'rufa*).",
        "  • **Ayat 16**: Allah Maha Mengetahui setiap amal sekecil biji sawi meskipun tersembunyi di dalam batu karang (*fatakun fi shakhrah*), di langit, atau di bumi.",
        "  • **Ayat 17**: Perintah mendirikan shalat, menyuruh berbuat ma'ruf, mencegah kemungkaran, dan bersabar atas musibah."
      ]
    },
    {
      "category": "3. Menghindari Pergaulan Bebas & Perbuatan Keji",
      "points": [
        "**Larangan Mendekati Zina (QS. Al-Isra': 32)**: *Wa la taqrabuz-zina innahu kana fahisyatan wa sa'a sabila* — Janganlah kamu mendekati zina; sesungguhnya zina itu perbuatan keji dan jalan yang buruk.",
        "**Hukuman Pelaku Zina (QS. An-Nur: 2)**: Pelaku zina *ghairu muhshan* (belum menikah) laki-laki dan perempuan didera/dicambuk **seratus kali (*mi'ata jaldah*)** dengan disaksikan sekumpulan orang beriman.",
        "**Hadits Hilangnya Iman Saat Berbuat Maksiat (HR. Bukhari-Muslim)**: *La yazniz-zani hina yazni wa huwa mu'min...* — Tidaklah berzina seorang pezina saat ia berzina dalam keadaan beriman sempurna (cahaya iman tercabut sementara ketika melakukan dosa besar seperti zina, minum khamar, mencuri, dan merampas harta)."
      ]
    },
    {
      "category": "4. Toleransi & Etika dalam Pergaulan",
      "points": [
        "**Batas Toleransi Beragama (QS. Al-Kafirun: 1–6)**: Toleransi dalam muamalah dan hidup berdampingan secara damai, namun **dilarang mencampuradukkan akidah dan ibadah** (*Lakum dinukum wa liya din*).",
        "**Sikap Menghadapi Pendustaan Dakwah (QS. Yunus: 40–41)**: Jika mereka mendustakanmu, katakan: *Li 'amali wa lakum 'amalukum* ('Bagiku pekerjaanku dan bagimu pekerjaanmu') — Rasulullah tetap istiqamah menjalankan dakwah Islam tanpa memaksakan keyakinan.",
        "**Persaudaraan & Larangan Prasangka Buruk/Ghibah (QS. Al-Hujurat: 10–13)**:",
        "  • **Ayat 12**: Jauhi banyak prasangka (*ijtanibu katsiran minazh-zhann*), jangan mencari-cari kesalahan orang lain (*la tajassasu*), dan jangan menggunjing (*la yaghtab*). Orang yang berghibah diibaratkan **memakan daging saudaranya yang sudah mati** (*an ya'kula lahma akhihi maitan*).",
        "  • **Ayat 13**: Manusia diciptakan bersuku-suku dan berbangsa-bangsa agar **saling mengenal (*lita'arafu*)**, dan yang paling mulia di sisi Allah adalah yang paling bertakwa.",
        "**Tanda Kekuasaan Allah di Alam Semesta (QS. Al-Baqarah: 164)**: Penciptaan langit dan bumi, pergantian malam dan siang, bahtera yang berlayar di laut, hujan yang menghidupkan bumi, pengisaran angin, dan awan menjadi tanda-tanda bagi orang yang berakal."
      ]
    },
    {
      "category": "5. Kewajiban Menuntut Ilmu & Menyampaikannya",
      "points": [
        "**QS. At-Taubah: 122**: *Wa ma kanal-mu'minuna liyanfiru kaffah... liyatafaqqahu fid-din* — Tidak sepatutnya orang-orang mukmin pergi semuanya ke medan perang; hendaknya ada sebagian golongan yang tetap tinggal untuk **memperdalam ilmu pengetahuan agama (*liyatafaqqahu fid-din*)** dan memberi peringatan kepada kaumnya apabila mereka kembali.",
        "**Hadits Kewajiban Menuntut Ilmu (HR. Ibnu Majah dari Anas bin Malik)**: *Thalabul-'ilmi faridhatun 'ala kulli muslim* — Menuntut ilmu itu wajib atas setiap muslim. Lanjutannya: *wa wadhi'ul-'ilmi 'inda ghairi ahlihi kamuqallidil-khanazir al-jauhara wal-lu'lu'a wadz-dzahab* (dan orang yang meletakkan ilmu bukan pada ahlinya bagaikan orang yang mengalungi **babi-babi** dengan permata, mutiara, dan emas)."
      ]
    }
  ]
};

const QURDIS_QUESTIONS = [
  {
    "id": 1,
    "category": "Hakikat Penciptaan Manusia",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan fase penciptaan manusia yang sesuai dengan QS. Al-Mu’minun (23) :12-14",
    "stimulus": "Perhatikan potongan ayat QS. Al-Mu'minun (23) ayat 14 berikut:\nثُمَّ خَلَقْنَا النُّطْفَةَ عَلَقَةً فَخَلَقْنَا الْعَلَقَةَ مُضْغَةً فَخَلَقْنَا الْمُضْغَةَ عِظَامًا فَكَسَوْنَا الْعِظَامَ لَحْمًا",
    "question": "Urutan fase penciptaan manusia setelah Nuthfah berdasarkan ayat tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "'Alaqah (segumpal darah) → Mudghah (segumpal daging) → 'Idzam (tulang belulang) → Lahm (dibungkus daging)"
      },
      {
        "key": "B",
        "text": "Mudghah (segumpal daging) → 'Alaqah (segumpal darah) → Lahm (daging) → 'Idzam (tulang belulang)"
      },
      {
        "key": "C",
        "text": "'Idzam (tulang belulang) → 'Alaqah (segumpal darah) → Mudghah (segumpal daging) → Sulalah (saripati tanah)"
      },
      {
        "key": "D",
        "text": "Lahm (daging) → Mudghah (segumpal daging) → 'Alaqah (segumpal darah) → Nuthfah (air mani)"
      }
    ],
    "answer": "A",
    "explanation": "Dalam QS. Al-Mu'minun: 14, fase setelah nuthfah secara berurutan adalah 'alaqah, mudghah, 'idzam (tulang belulang), lalu tulang dibungkus dengan lahm (daging)."
  },
  {
    "id": 2,
    "category": "Hakikat Penciptaan Manusia",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan arti وَالله أَخرَجَكثمْ مِنْ بُطُونِ أُمَّهاتِكُمْ",
    "stimulus": "Perhatikan potongan ayat QS. An-Nahl ayat 78 berikut:\nوَاللّٰهُ اَخْرَجَكُمْ مِّنْۢ بُطُوْنِ اُمَّهٰتِكُمْ لَا تَعْلَمُوْنَ شَيْـًٔا",
    "question": "Arti yang tepat dari lafadz وَاللّٰهُ اَخْرَجَكُمْ مِّنْۢ بُطُوْنِ اُمَّهٰتِكُمْ adalah...",
    "options": [
      {
        "key": "A",
        "text": "Dan Allah mengeluarkan kamu dari perut ibumu"
      },
      {
        "key": "B",
        "text": "Dan Allah menundukkan bagimu bumi dan isinya"
      },
      {
        "key": "C",
        "text": "Dan Allah menjadikan bagimu pendengaran dan penglihatan"
      },
      {
        "key": "D",
        "text": "Dan Allah menciptakan kamu dari saripati tanah"
      }
    ],
    "answer": "A",
    "explanation": "Lafadz وَاللّٰهُ اَخْرَجَكُمْ مِّنْۢ بُطُوْنِ اُمَّهٰتِكُمْ berarti 'Dan Allah mengeluarkan kamu dari perut ibumu' (dalam keadaan tidak mengetahui sesuatu pun)."
  },
  {
    "id": 3,
    "category": "Hakikat Penciptaan Manusia",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan indera yang pertama kali Allah ciptaan dalam penciptaan manusia berdasarkan QS. An-Nahl:78",
    "stimulus": "Perhatikan lanjutan QS. An-Nahl ayat 78:\nوَّجَعَلَ لَكُمُ السَّمْعَ وَالْاَبْصَارَ وَالْاَفْـِٕدَةَ ۙ لَعَلَّكُمْ تَشْكُرُوْنَ",
    "question": "Berdasarkan ayat tersebut, potensi indera yang pertama kali disebutkan Allah Swt. bagi manusia adalah...",
    "options": [
      {
        "key": "A",
        "text": "Pendengaran (السَّمْعَ)"
      },
      {
        "key": "B",
        "text": "Penglihatan (الْاَبْصَارَ)"
      },
      {
        "key": "C",
        "text": "Hati nurani (الْاَفْـِٕدَةَ)"
      },
      {
        "key": "D",
        "text": "Indera peraba dan penciuman"
      }
    ],
    "answer": "A",
    "explanation": "Dalam QS. An-Nahl: 78, Allah menyebutkan secara berurutan: as-sam'a (pendengaran), al-abshar (penglihatan), dan al-af'idah (hati nurani/akal)."
  },
  {
    "id": 4,
    "category": "Hakikat Penciptaan Manusia",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan maksud Allah Swt. menciptakan manusia sebagai khalifah",
    "stimulus": "Allah Swt. berfirman dalam QS. Al-Baqarah ayat 30: اِنِّيْ جَاعِلٌ فِى الْاَرْضِ خَلِيْفَةً ۗ",
    "question": "Maksud utama Allah Swt. menciptakan manusia sebagai khalifah di muka bumi adalah...",
    "options": [
      {
        "key": "A",
        "text": "Sebagai pemimpin dan pengelola bumi untuk memakmurkan serta menegakkan aturan Allah Swt."
      },
      {
        "key": "B",
        "text": "Untuk mengeksploitasi seluruh sumber daya alam secara bebas tanpa batasan"
      },
      {
        "key": "C",
        "text": "Menggantikan tugas para malaikat dalam bertasbih di langit"
      },
      {
        "key": "D",
        "text": "Menjadi penguasa mutlak yang tidak perlu mempertanggungjawabkan amalnya"
      }
    ],
    "answer": "A",
    "explanation": "Khalifah fil ardh bermakna wakil/mandataris Allah di bumi yang bertugas menjaga, mengelola, dan memakmurkan alam sesuai ketentuan syariat."
  },
  {
    "id": 5,
    "category": "Hakikat Penciptaan Manusia",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan tugas malaikat yang sesuai dengan QS. Al-Baqarah:30",
    "stimulus": "Dalam QS. Al-Baqarah ayat 30, para malaikat berkata: وَنَحْنُ نُسَبِّحُ بِحَمْدِكَ وَنُقَدِّسُ لَكَ",
    "question": "Tugas dan aktivitas utama para malaikat yang disebutkan dalam ayat tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Senantiasa bertasbih memuji Allah dan menyucikan-Nya"
      },
      {
        "key": "B",
        "text": "Mengelola pergantian musim dan bercocok tanam di bumi"
      },
      {
        "key": "C",
        "text": "Mengajarkan nama-nama benda kepada Nabi Adam a.s."
      },
      {
        "key": "D",
        "text": "Menjadi hakim atas perselisihan manusia di dunia"
      }
    ],
    "answer": "A",
    "explanation": "Lafadz وَنَحْنُ نُسَبِّحُ بِحَمْدِكَ وَنُقَدِّسُ لَكَ berarti 'padahal kami senantiasa bertasbih dengan memuji Engkau dan menyucikan Engkau'."
  },
  {
    "id": 6,
    "category": "Hakikat Penciptaan Manusia",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menentukan sangkaan malaikat terhadap manusia (khalifah) yang akan Allah ciptakan berdasarkan QS. Al-Baqarah ayat 30-32",
    "stimulus": "Ketika Allah menyampaikan rencana penciptaan khalifah di bumi, para malaikat bertanya: اَتَجْعَلُ فِيْهَا مَنْ يُّفْسِدُ فِيْهَا وَيَسْفِكُ الدِّمَاۤءَۚ",
    "question": "Sangkaan para malaikat terhadap khalifah yang akan diciptakan Allah Swt. berdasarkan ayat tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Manusia dikhawatirkan akan berbuat kerusakan di bumi dan menumpahkan darah"
      },
      {
        "key": "B",
        "text": "Manusia akan langsung menguasai seluruh ilmu pengetahuan tanpa diajari"
      },
      {
        "key": "C",
        "text": "Manusia tidak akan membutuhkan rezeki dari hasil bumi"
      },
      {
        "key": "D",
        "text": "Manusia akan hidup abadi di bumi tanpa mengalami kematian"
      }
    ],
    "answer": "A",
    "explanation": "Malaikat mengira manusia akan berbuat kerusakan (يُفْسِدُ فِيْهَا) dan menumpahkan darah (يَسْفِكُ الدِّمَاۤءَ), lalu Allah membuktikan keunggulan Adam dengan mengajarkan nama-nama segala sesuatu."
  },
  {
    "id": 7,
    "category": "Hakikat Penciptaan Manusia",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan tujuan Allah menciptakan jin dan manusia menurut QS. Az-Zariyat: 56",
    "stimulus": "Perhatikan firman Allah Swt. dalam QS. Az-Zariyat ayat 56:\nوَمَا خَلَقْتُ الْجِنَّ وَالْاِنْسَ اِلَّا لِيَعْبُدُوْنِ",
    "question": "Tujuan utama Allah Swt. menciptakan jin dan manusia menurut ayat tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Agar mereka beribadah dan mengabdi hanya kepada Allah Swt."
      },
      {
        "key": "B",
        "text": "Agar mereka berlomba-lomba mengumpulkan kekayaan dunia"
      },
      {
        "key": "C",
        "text": "Agar jin dan manusia saling menguasai satu sama lain"
      },
      {
        "key": "D",
        "text": "Agar mereka membangun kerajaan besar di muka bumi"
      }
    ],
    "answer": "A",
    "explanation": "اِلَّا لِيَعْبُدُوْنِ berarti 'melainkan supaya mereka menyembah/beribadah kepada-Ku'."
  },
  {
    "id": 8,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan kandungan QS. Al-Isra ayat 23",
    "stimulus": "Perhatikan QS. Al-Isra' ayat 23:\nوَقَضٰى رَبُّكَ اَلَّا تَعْبُدُوْٓا اِلَّآ اِيَّاهُ وَبِالْوَالِدَيْنِ اِحْسَانًاۗ اِمَّا يَبْلُغَنَّ عِنْدَكَ الْكِبَرَ اَحَدُهُمَآ اَوْ كِلٰهُمَا فَلَا تَقُلْ لَّهُمَآ اُفٍّ وَّلَا تَنْهَرْهُمَا وَقُلْ لَّهُمَا قَوْلًا كَرِيْمًا",
    "question": "Kandungan pokok yang terdapat dalam QS. Al-Isra' ayat 23 tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Perintah mengesakan Allah, berbuat baik kepada kedua orang tua, larangan berkata 'ah' atau membentak, serta perintah bertutur kata mulia kepada keduanya"
      },
      {
        "key": "B",
        "text": "Perintah menuntut ilmu agama ke negeri yang jauh meskipun tanpa izin orang tua"
      },
      {
        "key": "C",
        "text": "Kewajiban membagikan harta warisan secara adil kepada kerabat dekat"
      },
      {
        "key": "D",
        "text": "Larangan berbuat syirik dan perintah menegakkan shalat lima waktu"
      }
    ],
    "answer": "A",
    "explanation": "QS. Al-Isra': 23 menggabungkan tauhid dengan perintah berbakti kepada kedua orang tua, terutama ketika keduanya berusia lanjut, dengan melarang ucapan 'ah' (uffin) dan bentakan."
  },
  {
    "id": 9,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan kandungan QS. Luqman:13",
    "stimulus": "Perhatikan firman Allah Swt. dalam QS. Luqman ayat 13:\nوَاِذْ قَالَ لُقْمٰنُ لِابْنِهٖ وَهُوَ يَعِظُهٗ يٰبُنَيَّ لَا تُشْرِكْ بِاللّٰهِ ۗاِنَّ الشِّرْكَ لَظُلْمٌ عَظِيْمٌ",
    "question": "Nasihat pertama dan utama yang disampaikan Luqman kepada anaknya dalam ayat tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Larangan menyekutukan Allah (syirik), karena syirik merupakan kezaliman yang sangat besar"
      },
      {
        "key": "B",
        "text": "Perintah mendirikan shalat dan menunaikan zakat fitrah"
      },
      {
        "key": "C",
        "text": "Larangan berjalan di muka bumi dengan sikap sombong"
      },
      {
        "key": "D",
        "text": "Perintah melunakkan suara ketika berbicara dengan orang lain"
      }
    ],
    "answer": "A",
    "explanation": "يٰبُنَيَّ لَا تُشْرِكْ بِاللّٰهِ ۗاِنَّ الشِّرْكَ لَظُلْمٌ عَظِيْمٌ artinya 'Wahai anakku, janganlah engkau mempersekutukan Allah, sesungguhnya mempersekutukan (Allah) adalah benar-benar kezaliman yang besar.'"
  },
  {
    "id": 10,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan arti dari kata حَمَلَتْهُ أُمُّهُ",
    "stimulus": "Perhatikan potongan QS. Luqman ayat 14: حَمَلَتْهُ اُمُّهٗ وَهْنًا عَلٰى وَهْنٍ وَّفِصَالُهٗ فِيْ عَامَيْنِ",
    "question": "Arti dari lafadz حَمَلَتْهُ اُمُّهٗ pada potongan ayat tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Ibunya telah mengandungnya"
      },
      {
        "key": "B",
        "text": "Ibunya telah menyapihnya"
      },
      {
        "key": "C",
        "text": "Ibunya telah mendidiknya"
      },
      {
        "key": "D",
        "text": "Ibunya telah mendoakannya"
      }
    ],
    "answer": "A",
    "explanation": "حَمَلَتْهُ اُمُّهٗ وَهْنًا عَلٰى وَهْنٍ berarti 'Ibunya telah mengandungnya dalam keadaan lemah yang bertambah-tambah'."
  },
  {
    "id": 11,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menentukan hal yang dilakukan seorang anak yang mendapati orang tuanya dalam kekafiran berdasarkan QS. Luqman:15",
    "stimulus": "Perhatikan firman Allah Swt. dalam QS. Luqman ayat 15:\nوَاِنْ جَاهَدٰكَ عَلٰٓى اَنْ تُشْرِكَ بِيْ مَا لَيْسَ لَكَ بِهٖ عِلْمٌ فَلَا تُطِعْهُمَا وَصَاحِبْهُمَا فِى الدُّنْيَا مَعْرُوْفًا",
    "question": "Sikap yang wajib dilakukan seorang anak apabila orang tuanya masih dalam kekafiran dan memaksanya berbuat syirik berdasarkan ayat tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Menolak ajakan berbuat syirik dengan santun, namun tetap mempergauli dan berbakti kepada keduanya dalam urusan dunia dengan baik"
      },
      {
        "key": "B",
        "text": "Memutuskan hubungan kekeluargaan dan tidak lagi menyapa kedua orang tuanya"
      },
      {
        "key": "C",
        "text": "Mengikuti perintah orang tua berbuat syirik demi menjaga kerukunan keluarga"
      },
      {
        "key": "D",
        "text": "Membentak keduanya agar segera meninggalkan keyakinan mereka"
      }
    ],
    "answer": "A",
    "explanation": "QS. Luqman: 15 menegaskan tidak ada ketaatan dalam kemaksiatan/syirik (فَلَا تُطِعْهُمَا), tetapi kewajiban berbuat baik dalam urusan dunia tetap berlaku (وَصَاحِبْهُمَا فِى الدُّنْيَا مَعْرُوْفًا)."
  },
  {
    "id": 12,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Arti dari kata فَتَكُنْ فِي صَخْرَةٍ pada QS. Luqman:16",
    "stimulus": "Perhatikan potongan QS. Luqman ayat 16:\nيٰبُنَيَّ اِنَّهَآ اِنْ تَكُ مِثْقَالَ حَبَّةٍ مِّنْ خَرْدَلٍ فَتَكُنْ فِيْ صَخْرَةٍ اَوْ فِى السَّمٰوٰتِ اَوْ فِى الْاَرْضِ يَأْتِ بِهَا اللّٰهُ",
    "question": "Arti dari potongan lafadz فَتَكُنْ فِيْ صَخْرَةٍ adalah...",
    "options": [
      {
        "key": "A",
        "text": "Lalu ia berada di dalam batu (karang)"
      },
      {
        "key": "B",
        "text": "Lalu ia berada di dasar lautan"
      },
      {
        "key": "C",
        "text": "Lalu ia terbang di angkasa raya"
      },
      {
        "key": "D",
        "text": "Lalu ia tersembunyi di balik awan"
      }
    ],
    "answer": "A",
    "explanation": "فَتَكُنْ فِيْ صَخْرَةٍ berarti 'lalu berada dalam batu (karang)', menggambarkan betapa luasnya pengawasan dan ilmu Allah terhadap sekecil apa pun perbuatan manusia."
  },
  {
    "id": 13,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "PG",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menentukan yang bukan merupakan nasihat Luqman kepada anaknya berdasarkan QS. Luqman ayat 13-17",
    "stimulus": "QS. Luqman ayat 13–17 merangkum rangkaian nasihat mendasar dari Luqman al-Hakim kepada putranya dalam membangun akidah, akhlak kepada orang tua, kesadaran diawasi Allah, serta keteguhan ibadah dan dakwah.",
    "question": "Berikut ini yang BUKAN merupakan bagian dari nasihat Luqman kepada anaknya berdasarkan QS. Luqman ayat 13–17 adalah...",
    "options": [
      {
        "key": "A",
        "text": "Perintah mencari harta kekayaan sebanyak-banyaknya agar dihormati masyarakat"
      },
      {
        "key": "B",
        "text": "Larangan mempersekutukan Allah Swt. karena syirik adalah kezaliman besar"
      },
      {
        "key": "C",
        "text": "Perintah mendirikan shalat serta menyuruh berbuat ma'ruf dan mencegah kemungkaran"
      },
      {
        "key": "D",
        "text": "Perintah bersabar terhadap segala musibah yang menimpa"
      }
    ],
    "answer": "A",
    "explanation": "Nasihat Luqman dalam ayat 13–17 berisi tauhid (13), berbakti kepada orang tua (14–15), kesadaran muraqabah/ilmu Allah (16), serta shalat, amar ma'ruf nahi munkar, dan sabar (17)."
  },
  {
    "id": 14,
    "category": "Toleransi & Etika Pergaulan",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan Lafadz yang bergaris bawah pada suatu ayat",
    "stimulus": "Perhatikan potongan QS. Al-Hujurat ayat 13 berikut:\nيٰٓاَيُّهَا النَّاسُ اِنَّا خَلَقْنٰكُمْ مِّنْ ذَكَرٍ وَّاُنْثٰى وَجَعَلْنٰكُمْ شُعُوْبًا وَّقَبَاۤىِٕلَ <u>لِتَعَارَفُوْا</u> ۚ",
    "question": "Arti lafadz yang bergaris bawah (لِتَعَارَفُوْا) pada ayat tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Agar kamu saling mengenal"
      },
      {
        "key": "B",
        "text": "Agar kamu saling bersaing"
      },
      {
        "key": "C",
        "text": "Agar kamu saling menguasai"
      },
      {
        "key": "D",
        "text": "Agar kamu saling berdebat"
      }
    ],
    "answer": "A",
    "explanation": "Lafadz لِتَعَارَفُوْا berasal dari kata ta'arafa yang berarti 'agar kalian saling mengenal' di tengah keberagaman bangsa dan suku."
  },
  {
    "id": 15,
    "category": "Toleransi & Etika Pergaulan",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan kelanjutan suatu ayat",
    "stimulus": "Perhatikan potongan QS. Al-Kafirun ayat 5–6 berikut:\nوَلَآ اَنْتُمْ عٰبِدُوْنَ مَآ اَعْبُدُۗ . . .",
    "question": "Kelanjutan yang tepat untuk melengkapi ayat ke-6 dari surah Al-Kafirun tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "لَكُمْ دِيْنُكُمْ وَلِيَ دِيْنِ"
      },
      {
        "key": "B",
        "text": "وَلَآ اَنَا۠ عَابِدٌ مَّا عَبَدْتُّمْ"
      },
      {
        "key": "C",
        "text": "لَآ اَعْبُدُ مَا تَعْبُدُوْنَ"
      },
      {
        "key": "D",
        "text": "قُلْ يٰٓاَيُّهَا الْكٰفِرُوْنَ"
      }
    ],
    "answer": "A",
    "explanation": "Ayat penutup (ayat ke-6) QS. Al-Kafirun adalah لَكُمْ دِيْنُكُمْ وَلِيَ دِيْنِ ('Untukmu agamamu, dan untukku agamaku')."
  },
  {
    "id": 16,
    "category": "Toleransi & Etika Pergaulan",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan Lafadz yang bergaris bawah pada suatu ayat",
    "stimulus": "Perhatikan potongan QS. Al-Hujurat ayat 12 berikut:\nيٰٓاَيُّهَا الَّذِيْنَ اٰمَنُوا اجْتَنِبُوْا كَثِيْرًا مِّنَ الظَّنِّۖ اِنَّ بَعْضَ الظَّنِّ اِثْمٌ <u>وَّلَا تَجَسَّسُوْا</u> وَلَا يَغْتَبْ بَّعْضُكُمْ بَعْضًاۗ",
    "question": "Maksud larangan pada lafadz yang bergaris bawah (وَّلَا تَجَسَّسُوْا) adalah...",
    "options": [
      {
        "key": "A",
        "text": "Janganlah kamu mencari-cari kesalahan/aib orang lain"
      },
      {
        "key": "B",
        "text": "Janganlah kamu memakan harta riba"
      },
      {
        "key": "C",
        "text": "Janganlah kamu berputus asa dari rahmat Allah"
      },
      {
        "key": "D",
        "text": "Janganlah kamu melampaui batas dalam beribadah"
      }
    ],
    "answer": "A",
    "explanation": "وَّلَا تَجَسَّسُوْا (tajassus) artinya 'dan janganlah kalian mencari-cari keburukan/kesalahan orang lain'."
  },
  {
    "id": 17,
    "category": "Toleransi & Etika Pergaulan",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan akhlaqul karimah yang melandasi kemaslahatan masyarakat",
    "stimulus": "Dalam kehidupan bermasyarakat yang majemuk, persatuan akan terwujud apabila setiap anggota masyarakat menjaga lisan dari prasangka buruk, saling menghormati perbedaan, dan mengutamakan persaudaraan sesama mukmin (QS. Al-Hujurat: 10–13).",
    "question": "Akhlaqul karimah utama yang melandasi terwujudnya kemaslahatan dan kerukunan masyarakat berdasarkan nilai-nilai Islam adalah...",
    "options": [
      {
        "key": "A",
        "text": "Ukhuwah (persaudaraan), tasamuh (toleransi), husnuzhan (berbaik sangka), dan ishlah (mendamaikan perselisihan)"
      },
      {
        "key": "B",
        "text": "Su'uzhan (berburuk sangka), tajassus (mencari aib), dan ghibah"
      },
      {
        "key": "C",
        "text": "Takabbur (sombong), 'ujub (membanggakan diri), dan fanatisme golongan"
      },
      {
        "key": "D",
        "text": "Riya' (pamer amal), sum'ah, dan hasad (iri dengki)"
      }
    ],
    "answer": "A",
    "explanation": "Ukhuwah, tasamuh, husnuzhan, dan ishlah merupakan pilar akhlak terpuji yang menjaga keharmonisan dan kemaslahatan masyarakat."
  },
  {
    "id": 18,
    "category": "Toleransi & Etika Pergaulan",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan ibarat orang yang suka membicarakan aib saudaranya dalam QS Al Hujurat:12",
    "stimulus": "Perhatikan lanjutan QS. Al-Hujurat ayat 12:\nاَيُحِبُّ اَحَدُكُمْ اَنْ يَّأْكُلَ لَحْمَ اَخِيْهِ مَيْتًا فَكَرِهْتُمُوْهُۗ",
    "question": "Dalam QS. Al-Hujurat ayat 12, orang yang suka menggunjing atau membicarakan aib saudaranya (ghibah) diibaratkan seperti...",
    "options": [
      {
        "key": "A",
        "text": "Orang yang memakan daging saudaranya sendiri yang sudah mati"
      },
      {
        "key": "B",
        "text": "Orang yang membakar kayu kering hingga menjadi abu"
      },
      {
        "key": "C",
        "text": "Orang yang menjatuhkan dirinya ke dalam jurang yang dalam"
      },
      {
        "key": "D",
        "text": "Orang yang membangun rumah di atas pasir yang rapuh"
      }
    ],
    "answer": "A",
    "explanation": "اَنْ يَّأْكُلَ لَحْمَ اَخِيْهِ مَيْتًا artinya 'memakan daging saudaranya yang sudah mati', perumpamaan betapa menjijikkannya perbuatan ghibah."
  },
  {
    "id": 19,
    "category": "Menuntut Ilmu",
    "type": "PG",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan lafadz dari surat at Taubah ayat 122 yang mengandung arti menuntut ilmu",
    "stimulus": "Perhatikan QS. At-Taubah ayat 122:\nفَلَوْلَا نَفَرَ مِنْ كُلِّ فِرْقَةٍ مِّنْهُمْ طَاۤىِٕفَةٌ لِّيَتَفَقَّهُوْا فِى الدِّيْنِ وَلِيُنْذِرُوْا قَوْمَهُمْ اِذَا رَجَعُوْٓا اِلَيْهِمْ",
    "question": "Lafadz pada ayat tersebut yang mengandung arti 'untuk memperdalam ilmu pengetahuan agama (menuntut ilmu)' adalah...",
    "options": [
      {
        "key": "A",
        "text": "لِّيَتَفَقَّهُوْا فِى الدِّيْنِ"
      },
      {
        "key": "B",
        "text": "وَلِيُنْذِرُوْا قَوْمَهُمْ"
      },
      {
        "key": "C",
        "text": "اِذَا رَجَعُوْٓا اِلَيْهِمْ"
      },
      {
        "key": "D",
        "text": "لَعَلَّهُمْ يَحْذَرُوْنَ"
      }
    ],
    "answer": "A",
    "explanation": "لِّيَتَفَقَّهُوْا فِى الدِّيْنِ berasal dari kata tafaqqaha fid-din yang berarti 'untuk memperdalam pengetahuan mereka tentang agama'."
  },
  {
    "id": 20,
    "category": "Menuntut Ilmu",
    "type": "PG",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan penjelasan hadits طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ",
    "stimulus": "Rasulullah saw. bersabda:\nطَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ (رواه ابن ماجه)",
    "question": "Penjelasan yang paling tepat mengenai makna hadits tersebut adalah...",
    "options": [
      {
        "key": "A",
        "text": "Menuntut ilmu hukumnya wajib bagi setiap muslim laki-laki maupun perempuan sepanjang hayat"
      },
      {
        "key": "B",
        "text": "Menuntut ilmu hanya diwajibkan bagi kalangan ulama dan pemimpin negara saja"
      },
      {
        "key": "C",
        "text": "Kewajiban belajar berhenti setelah seseorang lulus dari jenjang pendidikan formal"
      },
      {
        "key": "D",
        "text": "Ilmu pengetahuan hanya berguna untuk mengejar kedudukan duniawi"
      }
    ],
    "answer": "A",
    "explanation": "Kata 'kulli muslim' mencakup setiap individu muslim baik laki-laki maupun perempuan untuk terus mempelajari ilmu yang bermanfaat bagi agama dan kehidupannya."
  },
  {
    "id": 21,
    "category": "Hakikat Penciptaan Manusia",
    "type": "PGK",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan yang termasuk ibadah mahdhah",
    "stimulus": "Dalam menjalankan tujuan penciptaan manusia (QS. Az-Zariyat: 56), ibadah dibagi menjadi ibadah mahdhah (ibadah murni yang tata cara dan waktunya ditetapkan langsung oleh syariat) dan ibadah ghairu mahdhah.",
    "question": "Pilihlah semua amalan berikut yang termasuk kategori ibadah MAHDHAH! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Shalat fardhu lima waktu"
      },
      {
        "key": "B",
        "text": "Puasa wajib di bulan Ramadhan"
      },
      {
        "key": "C",
        "text": "Menunaikan ibadah haji ke Baitullah"
      },
      {
        "key": "D",
        "text": "Menyingkirkan duri dari jalan raya"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Shalat, puasa Ramadhan, dan haji merupakan ibadah mahdhah yang rukun, syarat, dan tata caranya telah ditetapkan secara baku oleh Allah dan Rasul-Nya. Menyingkirkan duri di jalan termasuk amal sosial/ibadah ghairu mahdhah."
  },
  {
    "id": 22,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menentukan pernyataan yang bukan termasuk sikap durhaka kepada orangtua",
    "stimulus": "Islam mewajibkan anak berbakti kepada kedua orang tua (birrul walidain) dan melarang keras perbuatan durhaka ('uququl walidain).",
    "question": "Pilihlah semua pernyataan berikut yang BUKAN termasuk sikap durhaka kepada orang tua! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Menolak secara halus dan santun ketika orang tua mengajak pada perbuatan syirik"
      },
      {
        "key": "B",
        "text": "Mendoakan ampunan dan kasih sayang Allah untuk kedua orang tua setelah shalat"
      },
      {
        "key": "C",
        "text": "Merawat orang tua yang sedang sakit dengan penuh kesabaran dan kelembutan"
      },
      {
        "key": "D",
        "text": "Mengucapkan kata 'ah' dan bermuka masam saat dimintai pertolongan oleh ibu"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "A, B, dan C adalah bentuk bakti dan kepatuhan syar'i (bukan durhaka), sedangkan D termasuk bentuk durhaka yang dilarang QS. Al-Isra': 23."
  },
  {
    "id": 23,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menentukan beberapa sikap yang harus dihindari sebagai seorang anak muslim",
    "stimulus": "Sebagai seorang anak muslim yang mengamalkan QS. Al-Isra': 23–24 dan QS. Luqman: 13–17, ada sejumlah perilaku tercela yang wajib dijauhi.",
    "question": "Pilihlah semua sikap yang HARUS DIHINDARI oleh seorang anak muslim! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Membentak dan mengeraskan suara melebihi suara kedua orang tua"
      },
      {
        "key": "B",
        "text": "Mengeluh dengan ucapan kasar ('uffin') ketika orang tua membutuhkan bantuan"
      },
      {
        "key": "C",
        "text": "Menyekutukan Allah Swt. dalam bentuk apa pun"
      },
      {
        "key": "D",
        "text": "Merendahkan diri dengan penuh kasih sayang di hadapan ayah dan ibu"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Membentak orang tua (A), berkata kasar/ah (B), dan berbuat syirik (C) adalah larangan tegas dalam Al-Qur'an, sedangkan D merupakan perintah."
  },
  {
    "id": 24,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menentukan sikap dan perilaku yang bukan sebagai penghayatan dan pengamalan QS. al-Isra: 23-24",
    "stimulus": "QS. Al-Isra' ayat 23–24 mengajarkan penghormatan tulus, tutur kata mulia, kerendahan hati, dan doa bagi kedua orang tua.",
    "question": "Pilihlah semua perilaku yang BUKAN merupakan penghayatan dan pengamalan QS. Al-Isra' ayat 23–24! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Menitipkan orang tua yang sudah renta ke panti jompo karena merasa terbebani merawatnya"
      },
      {
        "key": "B",
        "text": "Mengungkit-ungkit biaya pengobatan yang telah diberikan kepada orang tua"
      },
      {
        "key": "C",
        "text": "Mengabaikan nasihat baik orang tua demi kesenangan pribadi"
      },
      {
        "key": "D",
        "text": "Berbicara dengan lemah lembut dan memohonkan rahmat Allah untuk keduanya"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "A, B, dan C bertentangan dengan perintah berbuat ihsan dan merendahkan sayap kasih sayang kepada orang tua dalam QS. Al-Isra': 23–24."
  },
  {
    "id": 25,
    "category": "Menghindari Pergaulan Bebas",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menentukan yang termasuk perbuatan yang dihindari agar kita terhindar dari perbuatan zina",
    "stimulus": "Allah Swt. berfirman dalam QS. Al-Isra' ayat 32: وَلَا تَقْرَبُوا الزِّنٰىٓ اِنَّهٗ كَانَ فَاحِشَةً ۗوَسَاۤءَ سَبِيْلًا. Larangan 'mendekati zina' bermakna menutup seluruh pintu yang dapat menjerumuskan pada perzinaan.",
    "question": "Pilihlah semua perbuatan yang harus dihindari agar terhindar dari perbuatan zina! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Berkhalwat (berdua-duaan antara laki-laki dan perempuan bukan mahram di tempat sepi)"
      },
      {
        "key": "B",
        "text": "Ikhtilat bebas tanpa batas serta membuka aurat di depan umum"
      },
      {
        "key": "C",
        "text": "Mengakses konten pornografi dan tontonan yang membangkitkan syahwat"
      },
      {
        "key": "D",
        "text": "Menjaga pandangan (ghadhdhul bashar) dan aktif mengikuti majelis ilmu"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Khalwat (A), ikhtilat bebas/umbar aurat (B), dan konten pornografi (C) merupakan jalan mendekati zina yang wajib dijauhi."
  },
  {
    "id": 26,
    "category": "Menghindari Pergaulan Bebas",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menentukan penjelasan hadits لَا يَزْنِي الزَّانِي حِيْنَ يَزْنِي . وَهُوَ مُؤْ مِنْ وَلَا يَشْرَبُ الْخَمْرَ حِينَ يَشْرَبُ وَهُوَ مُؤْ مِنْ وَلَا يَسْرِقُ السَّارِقُ حِيْنَ يَسْرِقُ وَهُوَ مُؤْ مِنْ وَلَا يَنْتَهِبُ نُهْبَةً يُرْفَعُ النَّاسُ إِلَيْهِ فِيهَا أَبْصَارَهُمْ وَهُوَ مُؤْمِنٌ.",
    "stimulus": "Rasulullah saw. bersabda: لَا يَزْنِي الزَّانِي حِيْنَ يَزْنِي وَهُوَ مُؤْمِنٌ وَلَا يَشْرَبُ الْخَمْرَ حِينَ يَشْرَبُ وَهُوَ مُؤْمِنٌ وَلَا يَسْرِقُ السَّارِقُ حِيْنَ يَسْرِقُ وَهُوَ مُؤْمِنٌ وَلَا يَنْتَهِبُ نُهْبَةً يَرْفَعُ النَّاسُ إِلَيْهِ فِيهَا أَبْصَارَهُمْ وَهُوَ مُؤْمِنٌ (متفق عليه)",
    "question": "Pilihlah semua penjelasan yang BENAR mengenai kandungan hadits tersebut! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Ketika seseorang melakukan dosa besar (zina, minum khamar, mencuri, merampas), kesempurnaan imannya tercabut pada saat perbuatan itu dilakukan"
      },
      {
        "key": "B",
        "text": "Iman yang kokoh di dalam hati berfungsi sebagai benteng pencegah seseorang dari perbuatan keji dan maksiat"
      },
      {
        "key": "C",
        "text": "Hadits tersebut menyebutkan empat dosa besar yang merusak keimanan dan ketertiban sosial: zina, khamar, mencuri, dan merampas harta"
      },
      {
        "key": "D",
        "text": "Pelaku dosa besar otomatis keluar dari Islam selamanya dan tidak diterima taubatnya"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Menurut syarah ulama Ahlussunnah, maksud 'wa huwa mu'min' dalam hadits ini adalah tidak sempurna imannya saat bermaksiat (A, B, C benar); pintu taubat tetap terbuka bagi pelakunya (D salah)."
  },
  {
    "id": 27,
    "category": "Toleransi & Etika Pergaulan",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menentukan beberapa pernyataan yang merupakan wujud nyata contoh sikap toleransi dalam beragama di masyarakat",
    "stimulus": "Islam mengajarkan tasamuh (toleransi) dalam kehidupan sosial bermasyarakat selama tidak melanggar batas akidah dan ibadah.",
    "question": "Pilihlah semua pernyataan yang merupakan wujud nyata sikap toleransi beragama di masyarakat! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Memberikan kesempatan dan rasa aman kepada tetangga berbeda agama untuk menjalankan ibadahnya"
      },
      {
        "key": "B",
        "text": "Bekerja sama dalam kerja bakti lingkungan dan bantuan kemanusiaan tanpa membedakan agama"
      },
      {
        "key": "C",
        "text": "Tidak menghina atau merendahkan simbol dan keyakinan pemeluk agama lain"
      },
      {
        "key": "D",
        "text": "Ikut melaksanakan ritual peribadatan agama lain demi menunjukkan kerukunan"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "A, B, dan C adalah contoh toleransi sosial yang dianjurkan Islam. Adapun ikut dalam ritual ibadah agama lain (D) dilarang karena mencampuradukkan akidah."
  },
  {
    "id": 28,
    "category": "Toleransi & Etika Pergaulan",
    "type": "PGK",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan larangan bagi orang-orang yang beriman dalam QS. Al Hujurat:12",
    "stimulus": "Perhatikan firman Allah Swt. dalam QS. Al-Hujurat ayat 12:\nيٰٓاَيُّهَا الَّذِيْنَ اٰمَنُوا اجْتَنِبُوْا كَثِيْرًا مِّنَ الظَّنِّۖ اِنَّ بَعْضَ الظَّنِّ اِثْمٌ وَّلَا تَجَسَّسُوْا وَلَا يَغْتَبْ بَّعْضُكُمْ بَعْضًاۗ",
    "question": "Pilihlah semua perbuatan yang DILARANG bagi orang-orang beriman berdasarkan QS. Al-Hujurat ayat 12! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Banyak berprasangka buruk (su'uzhan) terhadap sesama"
      },
      {
        "key": "B",
        "text": "Mencari-cari kesalahan atau aib orang lain (tajassus)"
      },
      {
        "key": "C",
        "text": "Menggunjing atau membicarakan keburukan saudara (ghibah)"
      },
      {
        "key": "D",
        "text": "Bertaubat dan bertakwa kepada Allah Swt."
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "Tiga larangan utama dalam QS. Al-Hujurat: 12 adalah prasangka buruk (zhann), mencari-cari kesalahan (tajassus), dan menggunjing (ghibah)."
  },
  {
    "id": 29,
    "category": "Toleransi & Etika Pergaulan",
    "type": "PGK",
    "level": "C4 (Menganalisis)",
    "kategori_kisi": "HOTS",
    "indikator": "Menentukan hal yang dilarang dalam bertoleransi antarumat beragama pada surah al-Kafirun Ayat 1-6",
    "stimulus": "Surah Al-Kafirun ayat 1–6 menegaskan prinsip ketegasan akidah di tengah keberagaman keyakinan.",
    "question": "Pilihlah semua hal yang DILARANG dalam bertoleransi antarumat beragama berdasarkan QS. Al-Kafirun ayat 1–6! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Sinkretisme atau mencampuradukkan ajaran akidah dan tata cara ibadah antaragama"
      },
      {
        "key": "B",
        "text": "Bergantian menyembah Tuhan agama lain sebagai bentuk kompromi keyakinan"
      },
      {
        "key": "C",
        "text": "Memaksakan keyakinan agama kepada orang lain dengan kekerasan"
      },
      {
        "key": "D",
        "text": "Hidup berdampingan secara damai dengan prinsip 'untukmu agamamu, untukku agamaku'"
      }
    ],
    "answer": [
      "A",
      "B",
      "C"
    ],
    "explanation": "QS. Al-Kafirun melarang sinkretisme/kompromi dalam akidah dan ibadah (A, B) serta pemaksaan agama (C), sementara D adalah prinsip yang diajarkan ayat ke-6."
  },
  {
    "id": 30,
    "category": "Toleransi & Etika Pergaulan",
    "type": "PGK",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan beberapa hal yang dapat kita jadikan bahan pemikiran dan perenungan dalam Qs. Al Baqarah:164",
    "stimulus": "QS. Al-Baqarah ayat 164 memaparkan berbagai fenomena alam semesta sebagai tanda-tanda kebesaran Allah bagi kaum yang menggunakan akalnya (لِقَوْمٍ يَّعْقِلُوْنَ).",
    "question": "Pilihlah semua fenomena alam yang disebutkan sebagai bahan perenungan dalam QS. Al-Baqarah ayat 164! (Pilihan jawaban lebih dari satu)",
    "options": [
      {
        "key": "A",
        "text": "Penciptaan langit dan bumi serta silih bergantinya malam dan siang"
      },
      {
        "key": "B",
        "text": "Bahtera yang berlayar di lautan membawa apa yang berguna bagi manusia"
      },
      {
        "key": "C",
        "text": "Air hujan yang diturunkan Allah dari langit lalu menghidupkan bumi yang mati"
      },
      {
        "key": "D",
        "text": "Pengisaran angin dan awan yang dikendalikan antara langit dan bumi"
      }
    ],
    "answer": [
      "A",
      "B",
      "C",
      "D"
    ],
    "explanation": "Keempat fenomena tersebut (penciptaan langit-bumi, pergantian siang-malam, bahtera di laut, hujan yang menghidupkan bumi, serta angin dan awan) seluruhnya tercantum dalam QS. Al-Baqarah: 164."
  },
  {
    "id": 31,
    "category": "Hakikat Penciptaan Manusia",
    "type": "B-S",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan benar/salah pernyataan bahwa maksud potongan ayat yang digaris bawahi pada QS. Al Mu’minun:13 adalah perut.",
    "stimulus": "Pernyataan: Pada QS. Al-Mu'minun ayat 13 (ثُمَّ جَعَلْنٰهُ نُطْفَةً فِيْ قَرَارٍ مَّكِيْنٍ), maksud dari lafadz قَرَارٍ مَّكِيْنٍ (tempat yang kokoh) adalah rahim ibu, bukan perut secara umum.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. Lafadz قَرَارٍ مَّكِيْنٍ dalam QS. Al-Mu'minun: 13 bermakna tempat yang kokoh dan terlindungi, yaitu rahim ibu."
  },
  {
    "id": 32,
    "category": "Hakikat Penciptaan Manusia",
    "type": "B-S",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan benar/salah pernyataan bahwa dalam perkembangan fungsi indera pada seorang bayi menurut ayat di atas, urutan perkembangannya adalah pendengaran, penglihatan, hati nurani.",
    "stimulus": "Pernyataan: Berdasarkan QS. An-Nahl ayat 78 (وَّجَعَلَ لَكُمُ السَّمْعَ وَالْاَبْصَارَ وَالْاَفْـِٕدَةَ), urutan perkembangan potensi indera pada manusia adalah pendengaran, penglihatan, kemudian hati nurani.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. Urutan dalam QS. An-Nahl: 78 adalah السَّمْعَ (pendengaran), الْاَبْصَارَ (penglihatan), lalu الْاَفْـِٕدَةَ (hati nurani)."
  },
  {
    "id": 33,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "B-S",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan benar/salah pernyataan bahwa arti رَبَّيٰنِيْ adalah merawatku.",
    "stimulus": "Pernyataan: Dalam doa untuk kedua orang tua pada QS. Al-Isra' ayat 24 (رَبِّ ارْحَمْهُمَا كَمَا رَبَّيٰنِيْ صَغِيْرًا), arti dari kata رَبَّيٰنِيْ adalah 'keduanya telah merawat/mendidikku'.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. كَمَا رَبَّيٰنِيْ صَغِيْرًا berarti 'sebagaimana keduanya telah merawat/mendidikku sewaktu kecil'."
  },
  {
    "id": 34,
    "category": "Hormat kepada Orang Tua & Guru",
    "type": "B-S",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan benar/salah pernyataan bahwa salah satu bentuk bakti anak terhadap orangtua sesuai kandungan ayat وَقُلْ لَّهُمَا قَوْلًا كَرِيْمًا adalah mendoakan keduanya.",
    "stimulus": "Pernyataan: Perintah mendoakan kedua orang tua secara eksplisit terdapat pada ayat ke-24 (وَقُلْ رَّبِّ ارْحَمْهُمَا...), sedangkan potongan ayat وَقُلْ لَّهُمَا قَوْلًا كَرِيْمًا pada ayat ke-23 mengandung perintah mengucapkan perkataan yang mulia dan santun kepada keduanya.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. وَّقُلْ لَّهُمَا قَوْلًا كَرِيْمًا berarti 'dan ucapkanlah kepada keduanya perkataan yang mulia', sedangkan doa untuk orang tua terdapat pada ayat berikutnya (ayat 24)."
  },
  {
    "id": 35,
    "category": "Menghindari Pergaulan Bebas",
    "type": "B-S",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan benar/salah pernyataan bahwa makna وَلَا تَقْرَبُوا الزِّنٰىٓ adalah kita diperintahkan untuk mendekati zina.",
    "stimulus": "Pernyataan: Makna dari firman Allah Swt. وَلَا تَقْرَبُوا الزِّنٰىٓ dalam QS. Al-Isra' ayat 32 adalah kita diperintahkan untuk mendekati zina.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Salah",
    "explanation": "SALAH. Huruf لَا pada وَلَا تَقْرَبُوا adalah la nahiyah (larangan), sehingga artinya 'Dan janganlah kamu mendekati zina'."
  },
  {
    "id": 36,
    "category": "Menghindari Pergaulan Bebas",
    "type": "B-S",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan benar/salah pernyataan bahwa berdasarkan QS. An-Nur:2 hukuman bagi pelaku zina (ghairu muhshan) adalah dicambuk seratus kali.",
    "stimulus": "Pernyataan: Berdasarkan QS. An-Nur ayat 2 (فَاجْلِدُوْا كُلَّ وَاحِدٍ مِّنْهُمَا مِائَةَ جَلْدَةٍ), hukuman bagi pelaku zina ghairu muhshan (belum menikah) adalah dicambuk/didera sebanyak seratus kali.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. مِائَةَ جَلْدَةٍ berarti 'seratus kali deraan/cambukan' bagi pezina laki-laki dan perempuan yang belum menikah."
  },
  {
    "id": 37,
    "category": "Toleransi & Etika Pergaulan",
    "type": "B-S",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan benar/salah pernyataan bahwa Allah menciptakan manusia di bumi ini secara majemuk agar saling mengenal.",
    "stimulus": "Pernyataan: Berdasarkan QS. Al-Hujurat ayat 13, Allah Swt. menciptakan manusia berbangsa-bangsa dan bersuku-suku secara majemuk agar mereka saling mengenal (lita'arafu).",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. وَجَعَلْنٰكُمْ شُعُوْبًا وَّقَبَاۤىِٕلَ لِتَعَارَفُوْا menegaskan tujuan kemajemukan manusia adalah untuk saling mengenal dan bekerja sama dalam kebaikan."
  },
  {
    "id": 38,
    "category": "Toleransi & Etika Pergaulan",
    "type": "B-S",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan benar/salah pernyataan bahwa yang dimaksud ucapan Nabi Muhammad SAW “bagiku pekerjaanku” dalam surat Yunus ayat 41 adalah tetap akan melaksanakan dakwah menyebarkan Islam.",
    "stimulus": "Pernyataan: Ucapan Nabi Muhammad saw. 'Bagiku pekerjaanku dan bagimu pekerjaanmu' (لِيْ عَمَلِيْ وَلَكُمْ عَمَلُكُمْ) dalam QS. Yunus ayat 41 bermakna beliau tetap istiqamah melaksanakan tugas dakwah menyampaikan risalah Islam meskipun didustakan.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. Ayat tersebut menegaskan keteguhan Nabi Muhammad saw. untuk terus berdakwah menyampaikan kebenaran tanpa memaksa orang lain beriman."
  },
  {
    "id": 39,
    "category": "Menuntut Ilmu",
    "type": "B-S",
    "level": "C2 (Memahami)",
    "kategori_kisi": "Mudah",
    "indikator": "Menentukan benar/salah pernyataan bahwa maksud potongan ayat yang bergaris bawah dalam potongan ayat وَمَا كَانَ الْمُؤْمِنُوْنَ لِيَنْفِرُوْا كَاۤفَّةًۗ adalah menuntut ilmu.",
    "stimulus": "Pernyataan: Pada potongan ayat وَمَا كَانَ الْمُؤْمِنُوْنَ لِيَنْفِرُوْا كَاۤفَّةًۗ (QS. At-Taubah: 122), lafadz لِيَنْفِرُوْا كَاۤفَّةً berarti 'pergi semuanya (ke medan perang)', sedangkan lafadz yang bermakna memperdalam ilmu agama adalah لِّيَتَفَقَّهُوْا فِى الدِّيْنِ.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. لِيَنْفِرُوْا كَاۤفَّةً bermakna 'berangkat semuanya (ke medan perang)', sedangkan perintah mendalami ilmu agama terdapat pada kelanjutannya: لِّيَتَفَقَّهُوْا فِى الدِّيْنِ."
  },
  {
    "id": 40,
    "category": "Menuntut Ilmu",
    "type": "B-S",
    "level": "C3 (Menerapkan)",
    "kategori_kisi": "Sedang",
    "indikator": "Menentukan benar/salah pernyataan bahwa hadits عَنْ أَنَسِ بْنِ مَالِكٍ قَالَ : قَالَ رَسُولُ اللَّهِ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ : طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ وَوَاضِعُ الْعِلْمِ عِنْدَ غَيْرِ أَهْلِهِ كَمُقَلِدِ الْخَنَازِيرِ الْجَوْهَرَ وَاللُّؤْلُوَ وَالذَّهَبَ menjelaskan bahwa meletakkan ilmu kepada orang yang bukan ahlinya seperti orang yang mengalungi beberapa anjing dengan beberapa permata, mutiara, dan emas.",
    "stimulus": "Pernyataan: Dalam hadits riwayat Ibnu Majah dari Anas bin Malik, frasa كَمُقَلِّدِ الْخَنَازِيرِ الْجَوْهَرَ وَاللُّؤْلُؤَ وَالذَّهَبَ mengibaratkan orang yang meletakkan ilmu bukan pada ahlinya seperti mengalungi beberapa babi (الْخَنَازِيرِ) dengan permata, mutiara, dan emas—bukan anjing.",
    "question": "Apakah pernyataan tersebut benar atau salah?",
    "options": [
      {
        "key": "Benar",
        "text": "Benar"
      },
      {
        "key": "Salah",
        "text": "Salah"
      }
    ],
    "answer": "Benar",
    "explanation": "BENAR. Kata الْخَنَازِيرِ (al-khanazir, jamak dari khinzir) berarti 'babi-babi', bukan anjing (al-kilab)."
  }
];


// ==========================================================
// FISIKA KELAS XI - berdasarkan kisi-kisi SAS Ganjil MAN 2 Gresik
// ==========================================================
const FISIKA_SUMMARY = {
  title: "Ringkasan Fisika Kelas XI (SAS Ganjil 2026/2027)",
  sections: [
    { category: "1. Gerak Lurus (GLB & GLBB)", points: [
      {type:"concept", title:"Pengertian gerak", body:"Gerak adalah perubahan posisi benda terhadap titik acuan dalam selang waktu tertentu. Jarak merupakan panjang seluruh lintasan (skalar), sedangkan perpindahan adalah perubahan posisi dari titik awal ke titik akhir (vektor)."},
      {type:"concept", title:"Gerak Lurus Beraturan (GLB)", body:"Gerak pada lintasan lurus dengan kecepatan tetap dan percepatan nol."},
      {type:"formula", title:"Rumus mencari kecepatan rata-rata", formula:"v_{rata-rata}=\\frac{\\Delta x}{\\Delta t}", note:"Δx = perpindahan (m); Δt = selang waktu (s). Arah kecepatan mengikuti arah perpindahan."},
      {type:"formula", title:"Rumus mencari jarak pada GLB", formula:"s=v\\times t", note:"s = jarak (m); v = kelajuan (m/s); t = waktu (s)."},
      {type:"concept", title:"Gerak Lurus Berubah Beraturan (GLBB)", body:"Gerak lurus dengan percepatan tetap. Percepatan positif searah pilihan sumbu positif, sedangkan perlambatan berarti kelajuan berkurang."},
      {type:"formula", title:"Rumus mencari percepatan", formula:"a=\\frac{v_t-v_0}{t}", note:"a = percepatan (m/s²); vt = kecepatan akhir; v0 = kecepatan awal; t = waktu."},
      {type:"formula", title:"Rumus kecepatan akhir GLBB", formula:"v_t=v_0+at", note:"Gunakan saat diketahui kecepatan awal, percepatan, dan waktu."},
      {type:"formula", title:"Rumus perpindahan GLBB", formula:"s=v_0t+\\frac{1}{2}at^2", note:"Gunakan saat diketahui kecepatan awal, percepatan, dan waktu."},
      {type:"formula", title:"Rumus GLBB tanpa waktu", formula:"v_t^2=v_0^2+2as", note:"Berguna untuk soal pengereman atau perubahan kecepatan ketika waktu tidak diketahui."},
      {type:"formula", title:"Rumus jarak pada lintasan melingkar", formula:"K=2\\pi r", note:"K = keliling lintasan; r = jari-jari. Jarak beberapa putaran = jumlah putaran × keliling."},
      {type:"concept", title:"Membaca grafik gerak", body:"Kemiringan grafik posisi-waktu menunjukkan kecepatan. Kemiringan grafik kecepatan-waktu menunjukkan percepatan. Luas daerah di bawah grafik kecepatan-waktu menyatakan perpindahan."}
    ]},
    { category: "2. Gerak Jatuh Bebas & Gerak Parabola", points: [
      {type:"concept", title:"Gerak jatuh bebas (GJB)", body:"Gerak benda yang dilepaskan dari keadaan diam dan hanya dipengaruhi gravitasi. Hambatan udara diabaikan. Gunakan g ≈ 10 m/s² jika soal tidak memberi nilai lain."},
      {type:"formula", title:"Rumus kecepatan saat jatuh", formula:"v=gt", note:"v = kecepatan (m/s); g = percepatan gravitasi (m/s²); t = waktu (s)."},
      {type:"formula", title:"Rumus ketinggian atau jarak jatuh", formula:"h=\\frac{1}{2}gt^2", note:"h = jarak vertikal yang ditempuh (m), untuk kecepatan awal nol."},
      {type:"formula", title:"Rumus kecepatan dari ketinggian", formula:"v=\\sqrt{2gh}", note:"Dipakai jika tinggi jatuh diketahui dan waktu tidak diketahui."},
      {type:"concept", title:"Gerak parabola", body:"Gerak dua dimensi yang merupakan gabungan GLB pada arah horizontal dan GLBB pada arah vertikal. Tanpa hambatan udara, komponen horizontal tetap, sedangkan komponen vertikal dipengaruhi gravitasi."},
      {type:"formula", title:"Menguraikan kecepatan awal", formula:"v_{0x}=v_0\\cos\\theta,\\quad v_{0y}=v_0\\sin\\theta", note:"θ adalah sudut elevasi terhadap arah horizontal."},
      {type:"formula", title:"Rumus waktu total kembali ke ketinggian awal", formula:"t=\\frac{2v_0\\sin\\theta}{g}", note:"Berlaku ketika titik jatuh setinggi titik peluncuran."},
      {type:"formula", title:"Rumus jangkauan horizontal", formula:"R=\\frac{v_0^2\\sin 2\\theta}{g}", note:"Jangkauan maksimum pada kondisi ideal terjadi saat sudut 45°."}
    ]},
    { category: "3. Hukum Newton & Dinamika Partikel", points: [
      {type:"concept", title:"Hukum I Newton", body:"Jika resultan gaya pada benda nol, benda tetap diam atau bergerak lurus beraturan. Kondisi keseimbangan translasi: ΣF = 0."},
      {type:"formula", title:"Syarat benda seimbang", formula:"\\sum F_x=0,\\quad \\sum F_y=0", note:"Pisahkan gaya pada sumbu horizontal dan vertikal. Perhatikan arah setiap gaya."},
      {type:"concept", title:"Hukum II Newton", body:"Percepatan benda sebanding dengan resultan gaya dan berbanding terbalik dengan massanya. Arah percepatan sama dengan arah resultan gaya."},
      {type:"formula", title:"Rumus resultan gaya", formula:"\\sum F=ma", note:"ΣF = resultan gaya (N); m = massa (kg); a = percepatan (m/s²)."},
      {type:"concept", title:"Hukum III Newton", body:"Setiap aksi memiliki reaksi yang sama besar dan berlawanan arah. Pasangan aksi-reaksi bekerja pada dua benda yang berbeda, sehingga tidak saling meniadakan pada satu diagram benda."},
      {type:"concept", title:"Gaya berat dan gaya normal", body:"Gaya berat arahnya menuju pusat Bumi. Gaya normal adalah gaya kontak tegak lurus permukaan. Besar gaya normal tidak selalu sama dengan berat, misalnya pada lift yang dipercepat."},
      {type:"formula", title:"Rumus gaya berat", formula:"w=mg", note:"w = berat (N); m = massa (kg); g = percepatan gravitasi (m/s²)."},
      {type:"formula", title:"Gaya normal pada lift dipercepat ke atas", formula:"N=m(g+a)", note:"Berlaku jika percepatan lift ke atas. Jika percepatan ke bawah: N = m(g − a)."},
      {type:"concept", title:"Gaya gesek", body:"Gaya gesek bekerja sejajar bidang sentuh dan melawan kecenderungan atau arah gerak relatif. Gaya gesek kinetik bekerja saat permukaan saling bergeser."},
      {type:"formula", title:"Rumus gaya gesek kinetik", formula:"f_k=\\mu_k N", note:"μk = koefisien gesek kinetik; N = gaya normal (N)."},
      {type:"formula", title:"Rumus tegangan tali pada sistem sederhana", formula:"\\sum F=ma", note:"Buat diagram gaya untuk setiap benda. Tegangan tali sama pada tali ideal dan katrol ideal; tentukan persamaan tiap benda sesuai arah positif."}
    ]},
    { category: "4. Momentum, Impuls & Tumbukan", points: [
      {type:"concept", title:"Momentum", body:"Momentum adalah ukuran kuantitas gerak benda dan merupakan besaran vektor. Arahnya sama dengan arah kecepatan."},
      {type:"formula", title:"Rumus mencari momentum", formula:"p=mv", note:"p = momentum (kg·m/s); m = massa (kg); v = kecepatan (m/s)."},
      {type:"concept", title:"Impuls", body:"Impuls adalah hasil kali gaya dengan selang waktu bekerjanya gaya dan sama dengan perubahan momentum."},
      {type:"formula", title:"Rumus impuls", formula:"I=F\\Delta t=\\Delta p", note:"I = impuls (N·s); F = gaya rata-rata (N); Δt = waktu kontak (s)."},
      {type:"formula", title:"Rumus gaya rata-rata", formula:"F=\\frac{m(v_t-v_0)}{\\Delta t}", note:"Gunakan perubahan kecepatan bertanda sesuai arah gerak."},
      {type:"concept", title:"Hukum kekekalan momentum", body:"Jika resultan gaya luar pada sistem dapat diabaikan, jumlah momentum sebelum tumbukan sama dengan jumlah momentum sesudah tumbukan."},
      {type:"formula", title:"Rumus kekekalan momentum dua benda", formula:"m_1u_1+m_2u_2=m_1v_1+m_2v_2", note:"u = kecepatan sebelum tumbukan; v = kecepatan sesudah tumbukan. Tetapkan satu arah sebagai positif."},
      {type:"concept", title:"Jenis tumbukan", body:"Lenting sempurna: energi kinetik total dan momentum kekal (e = 1). Lenting sebagian: momentum kekal, energi kinetik berkurang (0 < e < 1). Tidak lenting sama sekali: kedua benda menyatu setelah tumbukan (e = 0)."},
      {type:"formula", title:"Rumus koefisien restitusi", formula:"e=\\frac{v_2-v_1}{u_1-u_2}", note:"Gunakan besar kecepatan relatif sesudah dan sebelum tumbukan dengan arah yang konsisten."},
      {type:"formula", title:"Koefisien restitusi dari tinggi pantulan", formula:"e=\\sqrt{\\frac{h_{pantul}}{h_{jatuh}}}", note:"Berlaku untuk bola yang memantul vertikal pada permukaan diam."}
    ]},
    { category: "5. Dinamika Rotasi & Momen Inersia", points: [
      {type:"concept", title:"Gerak rotasi", body:"Gerak rotasi adalah gerak benda mengelilingi suatu sumbu. Besaran yang digunakan antara lain sudut, kecepatan sudut, percepatan sudut, torsi, dan momen inersia."},
      {type:"concept", title:"Momen gaya (torsi)", body:"Torsi menyatakan kemampuan gaya untuk memutar benda terhadap poros. Torsi dipengaruhi besar gaya, jarak titik kerja gaya dari poros, dan sudut antara gaya dengan lengan gaya."},
      {type:"formula", title:"Rumus momen gaya", formula:"\\tau=rF\\sin\\theta", note:"τ = torsi (N·m); r = lengan gaya (m); F = gaya (N); θ = sudut antara r dan F."},
      {type:"concept", title:"Momen inersia", body:"Momen inersia adalah ukuran kelembaman benda terhadap perubahan gerak rotasi. Bergantung pada massa dan sebaran massa terhadap sumbu putar. Massa yang lebih jauh dari sumbu memberi kontribusi lebih besar."},
      {type:"formula", title:"Rumus umum momen inersia partikel", formula:"I=\\sum mr^2", note:"m = massa partikel; r = jarak tegak lurus partikel ke sumbu putar."},
      {type:"formula", title:"Momen inersia silinder pejal pada sumbu pusat", formula:"I=\\frac{1}{2}MR^2", note:"M = massa silinder; R = jari-jari."},
      {type:"formula", title:"Momen inersia bola pejal pada sumbu pusat", formula:"I=\\frac{2}{5}MR^2", note:"M = massa bola; R = jari-jari."},
      {type:"formula", title:"Teorema sumbu sejajar", formula:"I=I_{cm}+Md^2", note:"Icm = momen inersia pada sumbu melalui pusat massa; d = jarak antarsumbu sejajar."},
      {type:"formula", title:"Energi kinetik rotasi", formula:"E_{k(rot)}=\\frac{1}{2}I\\omega^2", note:"I = momen inersia; ω = kecepatan sudut (rad/s)."},
      {type:"formula", title:"Momentum sudut", formula:"L=I\\omega", note:"L = momentum sudut; I = momen inersia; ω = kecepatan sudut. Jika torsi luar nol, momentum sudut kekal."}
    ]},
    { category: "6. Gravitasi Newton & Hukum Kepler", points: [
      {type:"concept", title:"Hukum Gravitasi Newton", body:"Dua benda bermassa saling tarik-menarik. Besar gaya gravitasi sebanding dengan hasil kali massa dan berbanding terbalik dengan kuadrat jarak antara pusat kedua benda."},
      {type:"formula", title:"Rumus gaya gravitasi", formula:"F=G\\frac{m_1m_2}{r^2}", note:"G = konstanta gravitasi; m1 dan m2 = massa (kg); r = jarak antarpusat (m)."},
      {type:"formula", title:"Rumus percepatan gravitasi di permukaan planet", formula:"g=G\\frac{M}{R^2}", note:"M = massa planet; R = jari-jari planet."},
      {type:"formula", title:"Rumus berat benda di planet", formula:"w=mg", note:"Gunakan nilai g planet tersebut, bukan otomatis g Bumi."},
      {type:"concept", title:"Hukum Kepler I", body:"Planet bergerak mengelilingi Matahari pada orbit elips, dengan Matahari berada di salah satu titik fokus."},
      {type:"concept", title:"Hukum Kepler II", body:"Garis penghubung planet dan Matahari menyapu luas yang sama dalam selang waktu yang sama. Planet bergerak lebih cepat ketika lebih dekat ke Matahari."},
      {type:"concept", title:"Hukum Kepler III", body:"Kuadrat periode revolusi planet sebanding dengan pangkat tiga jarak rata-rata planet ke Matahari."},
      {type:"formula", title:"Rumus Hukum III Kepler", formula:"\\frac{T_1^2}{T_2^2}=\\frac{r_1^3}{r_2^3}", note:"T = periode revolusi; r = jarak rata-rata planet ke Matahari. Berlaku untuk planet yang mengorbit benda pusat yang sama."}
    ]}
  ]
};

const FISIKA_QUESTIONS = [
  {id:1,category:"Gerak Lurus",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Membedakan jarak dan perpindahan",stimulus:"Seorang siswa berjalan 8 m ke timur lalu 3 m ke barat.",question:"Jarak dan besar perpindahannya adalah...",options:[{key:"A",text:"11 m dan 5 m"},{key:"B",text:"5 m dan 11 m"},{key:"C",text:"8 m dan 3 m"},{key:"D",text:"11 m dan 11 m"}],answer:"A",explanation:"Jarak = 8 + 3 = 11 m. Perpindahan = 8 − 3 = 5 m ke timur."},
  {id:2,category:"Gerak Lurus",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menghitung kecepatan rata-rata dan arah",stimulus:"Seseorang berjalan 60 m ke utara lalu 20 m ke selatan selama 20 s.",question:"Kecepatan rata-rata orang tersebut adalah...",options:[{key:"A",text:"4 m/s ke utara"},{key:"B",text:"2 m/s ke utara"},{key:"C",text:"4 m/s ke selatan"},{key:"D",text:"2 m/s ke selatan"}],answer:"B",explanation:"Perpindahan = 60 − 20 = 40 m ke utara. v rata-rata = 40/20 = 2 m/s ke utara."},
  {id:3,category:"GLBB",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menghitung waktu pengereman",stimulus:"Sepeda motor melaju 20 m/s lalu direm dengan perlambatan 4 m/s² hingga berhenti.",question:"Waktu yang diperlukan hingga berhenti adalah...",options:[{key:"A",text:"4 s"},{key:"B",text:"5 s"},{key:"C",text:"6 s"},{key:"D",text:"8 s"}],answer:"B",explanation:"vt = v0 + at. 0 = 20 − 4t, sehingga t = 5 s."},
  {id:4,category:"GLBB",type:"PG",level:"C4",kategori_kisi:"HOTS",indikator:"Menganalisis gerak susul GLB dan GLBB",stimulus:"Benda A bergerak GLB dengan kecepatan 4 m/s. Dua sekon kemudian benda B mulai dari titik yang sama dengan percepatan 2 m/s².",question:"Setelah B mulai bergerak, kapan B menyusul A?",options:[{key:"A",text:"2 s"},{key:"B",text:"4 s"},{key:"C",text:"5,46 s"},{key:"D",text:"8 s"}],answer:"C",explanation:"Saat t sekon setelah B mulai, posisi A = 4(t+2), posisi B = t². Persamaan t² = 4t+8 menghasilkan akar positif t = 2+2√3 ≈ 5,46 s."},
  {id:5,category:"Gerak Lurus",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menghitung jarak beberapa putaran",stimulus:"Pelari mengelilingi lintasan berbentuk lingkaran berjari-jari 35 m sebanyak 2 putaran. Gunakan π = 22/7.",question:"Jarak total yang ditempuh adalah...",options:[{key:"A",text:"110 m"},{key:"B",text:"220 m"},{key:"C",text:"440 m"},{key:"D",text:"770 m"}],answer:"C",explanation:"Keliling = 2πr = 2 × 22/7 × 35 = 220 m. Dua putaran = 440 m."},
  {id:6,category:"Gerak Lurus",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Membandingkan percepatan",stimulus:"Benda P berubah dari 2 ke 10 m/s dalam 4 s; Q dari 0 ke 12 m/s dalam 6 s; R dari 5 ke 9 m/s dalam 2 s.",question:"Benda dengan percepatan terbesar adalah...",options:[{key:"A",text:"P"},{key:"B",text:"Q"},{key:"C",text:"R"},{key:"D",text:"P dan R"}],answer:"B",explanation:"aP=(10−2)/4=2; aQ=(15−0)/5=3; aR=(9−5)/2=2 m/s². Percepatan terbesar dimiliki Q."},
  {id:7,category:"Gerak Lurus",type:"PG",level:"C4",kategori_kisi:"HOTS",indikator:"Menafsirkan grafik kecepatan-waktu",stimulus:"Benda bergerak dengan kecepatan tetap 6 m/s selama 5 s.",question:"Perpindahan benda selama interval tersebut adalah...",options:[{key:"A",text:"11 m"},{key:"B",text:"25 m"},{key:"C",text:"30 m"},{key:"D",text:"36 m"}],answer:"C",explanation:"Luas di bawah grafik v-t = v × t = 6 × 5 = 30 m."},
  {id:8,category:"Gerak Jatuh Bebas",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Membandingkan kecepatan dua benda jatuh bebas",stimulus:"Dua benda dijatuhkan dari ketinggian 20 m dan 80 m. Hambatan udara diabaikan.",question:"Perbandingan kecepatan saat menyentuh tanah (benda pertama : kedua) adalah...",options:[{key:"A",text:"1 : 2"},{key:"B",text:"1 : 4"},{key:"C",text:"2 : 1"},{key:"D",text:"4 : 1"}],answer:"A",explanation:"v = √(2gh), sehingga perbandingan kecepatan = √20 : √80 = 1 : 2."},
  {id:9,category:"Gerak Parabola",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menghitung waktu gerak parabola",stimulus:"Bola ditendang dengan kecepatan awal 20 m/s pada sudut 30° dan kembali ke ketinggian semula. g = 10 m/s².",question:"Waktu total bola di udara adalah...",options:[{key:"A",text:"1 s"},{key:"B",text:"2 s"},{key:"C",text:"3 s"},{key:"D",text:"4 s"}],answer:"B",explanation:"t = 2v0 sinθ/g = 2×20×0,5/10 = 2 s."},
  {id:10,category:"Hukum Newton",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menentukan gaya agar sistem seimbang",stimulus:"Tarik tambang seimbang. Dua gaya ke kanan masing-masing 100 N dan 80 N, sedangkan satu gaya ke kiri 120 N.",question:"Gaya tambahan ke kiri agar seimbang adalah...",options:[{key:"A",text:"40 N"},{key:"B",text:"50 N"},{key:"C",text:"60 N"},{key:"D",text:"80 N"}],answer:"C",explanation:"Total gaya kanan 180 N. Agar seimbang, total gaya kiri juga 180 N. Sudah ada 120 N, jadi gaya tambahan 60 N ke kiri."},
  {id:11,category:"Hukum Newton",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Menganalisis Hukum III Newton",stimulus:"Seorang perenang mendorong air ke belakang.",question:"Mengapa perenang bergerak maju?",options:[{key:"A",text:"Air tidak memberikan gaya pada perenang"},{key:"B",text:"Air memberikan gaya reaksi ke depan pada perenang"},{key:"C",text:"Gaya aksi lebih besar daripada reaksi"},{key:"D",text:"Gaya aksi dan reaksi bekerja pada benda yang sama"}],answer:"B",explanation:"Perenang mendorong air ke belakang; air memberikan gaya sama besar dan berlawanan arah pada perenang."},
  {id:12,category:"Dinamika Partikel",type:"PG",level:"C4",kategori_kisi:"HOTS",indikator:"Menganalisis sistem benda terhubung",stimulus:"Balok di meja kasar dihubungkan tali melalui katrol dengan beban yang menggantung.",question:"Jika berat beban gantung lebih besar daripada gaya gesek maksimum dan sistem dilepas, maka...",options:[{key:"A",text:"Sistem tetap diam"},{key:"B",text:"Beban bergerak turun dan balok bergerak mendatar"},{key:"C",text:"Kedua benda bergerak ke atas"},{key:"D",text:"Tegangan tali pasti nol"}],answer:"B",explanation:"Gaya berat beban mengatasi gaya gesek sehingga sistem bergerak; kedua benda memiliki besar percepatan sama pada tali ideal."},
  {id:13,category:"Gaya Normal",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menghitung gaya normal pada lift",stimulus:"Siswa bermassa 50 kg berada dalam lift yang dipercepat ke atas 2 m/s². Gunakan g = 10 m/s².",question:"Gaya normal lantai lift pada siswa adalah...",options:[{key:"A",text:"400 N"},{key:"B",text:"500 N"},{key:"C",text:"600 N"},{key:"D",text:"700 N"}],answer:"C",explanation:"N = m(g+a) = 50(10+2) = 600 N."},
  {id:14,category:"Dinamika Partikel",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menghitung tegangan tali pada katrol",stimulus:"Dua massa 3 kg dan 2 kg tergantung pada katrol ideal (mesin Atwood). Gunakan g = 10 m/s².",question:"Besar tegangan tali adalah...",options:[{key:"A",text:"12 N"},{key:"B",text:"20 N"},{key:"C",text:"24 N"},{key:"D",text:"30 N"}],answer:"C",explanation:"a=(3−2)10/(3+2)=2 m/s². Untuk massa 3 kg: T=3(10−2)=24 N."},
  {id:15,category:"Tumbukan",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Menganalisis hukum kekekalan momentum dan restitusi",stimulus:"Dalam tumbukan dua benda pada sistem tertutup, gaya luar diabaikan.",question:"Pernyataan yang selalu benar untuk tumbukan tersebut adalah...",options:[{key:"A",text:"Energi kinetik selalu kekal"},{key:"B",text:"Momentum total kekal"},{key:"C",text:"Kedua benda selalu menyatu"},{key:"D",text:"Kecepatan kedua benda selalu tetap"}],answer:"B",explanation:"Momentum total kekal jika resultan impuls gaya luar pada sistem dapat diabaikan. Energi kinetik hanya kekal pada tumbukan lenting sempurna."},
  {id:16,category:"Tumbukan",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Mengidentifikasi tumbukan tidak lenting sama sekali",stimulus:"Mobil boks dan sedan bertabrakan lalu bergerak bersama setelah tumbukan.",question:"Ciri tumbukan tersebut adalah...",options:[{key:"A",text:"Koefisien restitusi 1"},{key:"B",text:"Kedua benda memiliki kecepatan akhir sama"},{key:"C",text:"Energi kinetik total tetap"},{key:"D",text:"Momentum tidak kekal"}],answer:"B",explanation:"Pada tumbukan tidak lenting sama sekali, kedua benda menyatu atau bergerak bersama sehingga kecepatan akhirnya sama."},
  {id:17,category:"Impuls dan Momentum",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menghitung gaya dari perubahan momentum",stimulus:"Bola 0,2 kg berubah kecepatan dari 5 m/s menjadi 15 m/s dalam 0,1 s searah gerak.",question:"Gaya rata-rata yang bekerja pada bola adalah...",options:[{key:"A",text:"10 N"},{key:"B",text:"20 N"},{key:"C",text:"30 N"},{key:"D",text:"40 N"}],answer:"B",explanation:"F=mΔv/Δt = 0,2(15−5)/0,1 = 20 N."},
  {id:18,category:"Dinamika Rotasi",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Menganalisis konsep dinamika rotasi",stimulus:"Sebuah benda tegar dapat berotasi terhadap poros tetap.",question:"Pernyataan yang tepat tentang momen inersia adalah...",options:[{key:"A",text:"Tidak dipengaruhi distribusi massa"},{key:"B",text:"Semakin jauh massa dari poros, kontribusi momen inersia semakin besar"},{key:"C",text:"Selalu sama dengan massa"},{key:"D",text:"Tidak memiliki satuan"}],answer:"B",explanation:"Momen inersia bergantung pada massa dan kuadrat jarak massa terhadap sumbu putar."},
  {id:19,category:"Dinamika Rotasi",type:"PG",level:"C4",kategori_kisi:"HOTS",indikator:"Membandingkan momen inersia silinder dan bola pejal",stimulus:"Silinder pejal dan bola pejal memiliki massa M dan jari-jari R sama, berputar pada sumbu pusat.",question:"Perbandingan I silinder : I bola adalah...",options:[{key:"A",text:"5 : 4"},{key:"B",text:"4 : 5"},{key:"C",text:"1 : 2"},{key:"D",text:"2 : 5"}],answer:"A",explanation:"I silinder=1/2 MR² dan I bola=2/5 MR². Perbandingan = 1/2 : 2/5 = 5 : 4."},
  {id:20,category:"Hukum Newton",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menguraikan gaya tarik pada bidang datar",stimulus:"Balok 10 kg ditarik mendatar tanpa percepatan vertikal. Berat 100 N dan gaya normal 80 N. Gaya tarik membentuk sudut θ ke atas terhadap horizontal.",question:"Besar komponen vertikal gaya tarik adalah...",options:[{key:"A",text:"10 N"},{key:"B",text:"20 N"},{key:"C",text:"80 N"},{key:"D",text:"180 N"}],answer:"B",explanation:"Keseimbangan vertikal: N + F sinθ = w, maka komponen vertikal gaya = 100−80 = 20 N."},
  {id:21,category:"Gaya Gesek",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Menghitung percepatan pada bidang kasar",stimulus:"Balok 5 kg ditarik mendatar dengan gaya 30 N. Koefisien gesek kinetik 0,2 dan g=10 m/s².",question:"Percepatan balok adalah...",options:[{key:"A",text:"2 m/s²"},{key:"B",text:"4 m/s²"},{key:"C",text:"6 m/s²"},{key:"D",text:"8 m/s²"}],answer:"B",explanation:"N=mg=50 N; fk=0,2×50=10 N. Resultan=30−10=20 N, a=20/5=4 m/s²."},
  {id:22,category:"Gaya Normal",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menghitung gaya normal dalam lift",stimulus:"Siswa bermassa 40 kg berada dalam lift yang dipercepat ke atas 1,5 m/s². g=10 m/s².",question:"Gaya normal yang dialami siswa adalah...",options:[{key:"A",text:"340 N"},{key:"B",text:"400 N"},{key:"C",text:"460 N"},{key:"D",text:"500 N"}],answer:"C",explanation:"N=m(g+a)=40(10+1,5)=460 N."},
  {id:23,category:"Momentum",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menentukan kecepatan akhir dari perubahan momentum",stimulus:"Benda bermassa 2 kg memiliki kecepatan awal 3 m/s. Momentumnya bertambah 8 kg m/s searah gerak.",question:"Kecepatan akhirnya adalah...",options:[{key:"A",text:"5 m/s"},{key:"B",text:"7 m/s"},{key:"C",text:"8 m/s"},{key:"D",text:"11 m/s"}],answer:"B",explanation:"Momentum awal=2×3=6. Momentum akhir=6+8=14. v akhir=14/2=7 m/s."},
  {id:24,category:"Impuls dan Momentum",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menghitung gaya rata-rata dari impuls",stimulus:"Bola bermassa 0,5 kg berubah kecepatan dari 2 m/s menjadi 10 m/s dalam 0,2 s.",question:"Gaya rata-rata yang bekerja adalah...",options:[{key:"A",text:"10 N"},{key:"B",text:"15 N"},{key:"C",text:"20 N"},{key:"D",text:"25 N"}],answer:"C",explanation:"F=mΔv/Δt=0,5(8)/0,2=20 N."},
  {id:25,category:"Jenis Tumbukan",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Mengidentifikasi tumbukan setelah benda menyatu",stimulus:"Dua benda bertumbukan kemudian menempel dan bergerak bersama.",question:"Jenis tumbukan yang terjadi adalah...",options:[{key:"A",text:"Lenting sempurna"},{key:"B",text:"Lenting sebagian"},{key:"C",text:"Tidak lenting sama sekali"},{key:"D",text:"Tidak terjadi tumbukan"}],answer:"C",explanation:"Benda menyatu setelah tumbukan merupakan ciri tumbukan tidak lenting sama sekali, dengan e=0."},
  {id:26,category:"Tumbukan",type:"PG",level:"C4",kategori_kisi:"HOTS",indikator:"Menghitung kecepatan setelah tumbukan tidak lenting sama sekali",stimulus:"Benda 2 kg bergerak ke kanan 4 m/s menumbuk benda 2 kg yang diam. Keduanya menyatu.",question:"Kecepatan gabungan setelah tumbukan adalah...",options:[{key:"A",text:"1 m/s ke kanan"},{key:"B",text:"2 m/s ke kanan"},{key:"C",text:"4 m/s ke kanan"},{key:"D",text:"8 m/s ke kanan"}],answer:"B",explanation:"v=(2×4+2×0)/(2+2)=2 m/s ke kanan."},
  {id:27,category:"Koefisien Restitusi",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Menghitung koefisien restitusi dari tinggi pantulan",stimulus:"Bola dijatuhkan dari ketinggian 5 m dan memantul hingga 1,25 m.",question:"Koefisien restitusi bola adalah...",options:[{key:"A",text:"0,25"},{key:"B",text:"0,5"},{key:"C",text:"0,75"},{key:"D",text:"1"}],answer:"B",explanation:"e=√(h pantul/h jatuh)=√(1,25/5)=√0,25=0,5."},
  {id:28,category:"Gravitasi Newton",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Menganalisis pengaruh massa dan jarak terhadap gravitasi",stimulus:"Massa salah satu benda dibuat 2 kali, sedangkan jarak antarpusat kedua benda dibuat 2 kali.",question:"Gaya gravitasi baru dibanding semula menjadi...",options:[{key:"A",text:"1/4 kali"},{key:"B",text:"1/2 kali"},{key:"C",text:"2 kali"},{key:"D",text:"4 kali"}],answer:"B",explanation:"F sebanding m/r². Perubahan = 2/(2²)=1/2 kali."},
  {id:29,category:"Hukum Kepler",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Menganalisis kecepatan planet pada orbit",stimulus:"Sebuah planet bergerak pada orbit elips mengelilingi Matahari.",question:"Menurut Hukum Kepler II, planet bergerak paling cepat ketika...",options:[{key:"A",text:"Paling jauh dari Matahari"},{key:"B",text:"Paling dekat dari Matahari"},{key:"C",text:"Berada di titik mana pun dengan kecepatan tetap"},{key:"D",text:"Tidak dipengaruhi jarak"}],answer:"B",explanation:"Planet menyapu luas yang sama dalam waktu sama; ketika dekat Matahari, kecepatannya lebih besar."},
  {id:30,category:"Gravitasi Planet",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menghitung berat benda pada planet lain",stimulus:"Sebuah planet memiliki massa 2 kali massa Bumi dan jari-jari 2 kali jari-jari Bumi.",question:"Berat benda di permukaan planet dibanding beratnya di Bumi adalah...",options:[{key:"A",text:"1/2 kali"},{key:"B",text:"1 kali"},{key:"C",text:"2 kali"},{key:"D",text:"4 kali"}],answer:"A",explanation:"g planet/g Bumi = (2)/(2²)=1/2. Berat juga menjadi setengah."},
  {id:31,category:"Hukum III Kepler",type:"PG",level:"C3",kategori_kisi:"Sedang",indikator:"Menggunakan Hukum III Kepler",stimulus:"Planet A berjarak 1 satuan astronomi dan periodenya 1 tahun. Planet B berjarak 4 satuan astronomi dari Matahari.",question:"Periode revolusi planet B adalah...",options:[{key:"A",text:"2 tahun"},{key:"B",text:"4 tahun"},{key:"C",text:"8 tahun"},{key:"D",text:"16 tahun"}],answer:"C",explanation:"T² ∝ r³, sehingga T=√(4³)=√64=8 tahun."},
  {id:32,category:"Momen Inersia",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Mengidentifikasi faktor momen inersia",stimulus:"Dua sistem memiliki bentuk berbeda tetapi massa total sama.",question:"Faktor yang menentukan momen inersia adalah...",options:[{key:"A",text:"Massa dan distribusinya terhadap sumbu"},{key:"B",text:"Warna benda"},{key:"C",text:"Suhu ruangan saja"},{key:"D",text:"Kecepatan translasi saja"}],answer:"A",explanation:"Momen inersia ditentukan massa dan kuadrat jarak tiap bagian massa terhadap sumbu putar."},
  {id:33,category:"Momen Gaya",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Menganalisis pengaruh sudut gaya pada torsi",stimulus:"Gaya sama diberikan pada kunci pas dengan panjang lengan gaya tetap.",question:"Torsi terbesar diperoleh ketika gaya membentuk sudut ... terhadap lengan gaya.",options:[{key:"A",text:"0°"},{key:"B",text:"30°"},{key:"C",text:"60°"},{key:"D",text:"90°"}],answer:"D",explanation:"τ=rF sinθ. Nilai sinθ maksimum 1 saat θ=90°."},
  {id:34,category:"Teorema Sumbu Sejajar",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Menerapkan teorema sumbu sejajar",stimulus:"Sumbu putar baru sejajar dengan sumbu melalui pusat massa dan berjarak d.",question:"Momen inersia terhadap sumbu baru adalah...",options:[{key:"A",text:"I=Icm−Md²"},{key:"B",text:"I=Icm+Md²"},{key:"C",text:"I=Md"},{key:"D",text:"I=Icm/Md²"}],answer:"B",explanation:"Teorema sumbu sejajar menyatakan I=Icm+Md²."},
  {id:35,category:"Momentum Sudut",type:"PG",level:"C4",kategori_kisi:"Sedang",indikator:"Menerapkan kekekalan momentum sudut",stimulus:"Penari berputar lalu menarik kedua tangannya mendekati tubuh. Torsi eksternal diabaikan.",question:"Apa yang terjadi pada kecepatan sudut penari?",options:[{key:"A",text:"Berkurang karena momen inersia berkurang"},{key:"B",text:"Bertambah karena momentum sudut tetap"},{key:"C",text:"Tetap karena massa tetap"},{key:"D",text:"Menjadi nol"}],answer:"B",explanation:"L=Iω tetap. Saat tangan ditarik, I berkurang sehingga ω bertambah."}
];


const SUBJECTS_CONFIG = {
  INDO: {
    accent: "#4f46e5",
    code: "BI",
    name: "Bahasa Indonesia XI",
    icon: "🇮🇩",
    badgeBg: "linear-gradient(135deg, #4f46e5, #7c3aed)",
    desc: "40 Soal • Teks Argumentasi, Berita, & Cerpen Sejarah",
    summaryData: INDO_SUMMARY,
    questionsData: INDO_QUESTIONS,
    categories: ["Teks Argumentasi", "Teks Berita", "Cerpen & Sejarah"]
  },
  INGGRIS: {
    accent: "#e11d48",
    code: "ENG",
    name: "Bahasa Inggris XI",
    icon: "🇬🇧",
    badgeBg: "linear-gradient(135deg, #e11d48, #f43f5e)",
    desc: "40 Soal • Digital Literacies, Environment, & Healthy Life",
    summaryData: INGGRIS_SUMMARY,
    questionsData: INGGRIS_QUESTIONS,
    categories: ["Digital Literacies", "Environment", "Healthy Life"]
  },
  ARAB: {
    accent: "#15803d",
    code: "ARB",
    name: "Bahasa Arab XI",
    icon: "🇸🇦",
    badgeBg: "linear-gradient(135deg, #15803d, #22c55e)",
    desc: "40 Soal • الصِّحَّة (الفعل المضارع) & السِّيَاحَة (الفعل الماضي)",
    summaryData: ARAB_SUMMARY,
    questionsData: ARAB_QUESTIONS,
    categories: ["الفعل المضارع", "الفعل الماضي"]
  },
  SEJARAH: {
    accent: "#b45309",
    code: "SEJ",
    name: "Sejarah Kelas XI",
    icon: "🏛️",
    badgeBg: "linear-gradient(135deg, #92400e, #d97706)",
    desc: "40 Soal • Kolonialisme, Perlawanan Daerah, & Pergerakan Nasional",
    summaryData: SEJARAH_SUMMARY,
    questionsData: SEJARAH_QUESTIONS,
    categories: [
      "Kolonialisme & Bangsa Eropa",
      "Monopoli VOC",
      "Kebijakan Gubernur Jenderal",
      "Sistem Tanam Paksa",
      "Politik Etis",
      "Dampak Penjajahan Belanda",
      "Perlawanan Daerah",
      "Nasionalisme Asia",
      "Kebangkitan Nasional",
      "Organisasi Pergerakan",
      "Pendidikan Pergerakan",
      "Strategi Pergerakan Nasional",
      "Peran Pers Nasional",
      "Kongres Pemuda I & II",
      "Kongres Perempuan Indonesia",
      "Nilai Perjuangan Tokoh"
    ]
  },
  FIKIH: {
    accent: "#d97706",
    code: "FKH",
    name: "Fikih Kelas XI",
    icon: "⚖️",
    badgeBg: "linear-gradient(135deg, #d97706, #f59e0b)",
    desc: "40 Soal • Jinayah, Hudud, Bughat, & Peradilan Islam",
    summaryData: FIKIH_SUMMARY,
    questionsData: FIKIH_QUESTIONS,
    categories: ["Pembunuhan & Diyat", "Zina", "Qadzaf & Li'an", "Sariqah", "Hirabah", "Bughat", "Peradilan Islam"]
  },
  AQIDAH: {
    accent: "#0d9488",
    code: "AA",
    name: "Akidah Akhlak XI",
    icon: "🕌",
    badgeBg: "linear-gradient(135deg, #0f766e, #14b8a6)",
    desc: "40 Soal • Ilmu Kalam, Tasawuf, Akhlak Tercela, & Keteladanan Tokoh",
    summaryData: AQIDAH_SUMMARY,
    questionsData: AQIDAH_QUESTIONS,
    categories: ["Ilmu Kalam", "Ahlussunnah & Syiah", "Tasawuf", "Akhlak Tercela", "Keteladanan Tokoh"]
  },
  KIMIA: {
    accent: "#c026d3",
    code: "KIM",
    name: "Kimia Kelas XI",
    icon: "⚗️",
    badgeBg: "linear-gradient(135deg, #a21caf, #d946ef)",
    desc: "35 Soal • Ikatan Kimia, Stoikiometri, Termokimia, Laju Reaksi, & Kesetimbangan",
    summaryData: KIMIA_SUMMARY,
    questionsData: KIMIA_QUESTIONS,
    categories: ["Ikatan Kimia", "Persamaan Reaksi & Mol", "Stoikiometri", "Termokimia", "Laju Reaksi", "Kesetimbangan"]
  },
  BIOLOGI: {
    accent: "#059669",
    code: "BIO",
    name: "Biologi Kelas XI",
    icon: "🧬",
    badgeBg: "linear-gradient(135deg, #059669, #10b981)",
    desc: "40 Soal • Sel, Jaringan, Sirkulasi, Respirasi, Digesti, & Ekskresi",
    summaryData: BIOLOGI_SUMMARY,
    questionsData: BIOLOGI_QUESTIONS,
    categories: ["Struktur & Fungsi Sel", "Jaringan", "Sistem Peredaran Darah", "Sistem Pernapasan", "Sistem Pencernaan", "Sistem Ekskresi"]
  },
  MTK_LANJUT: {
    accent: "#0284c7",
    code: "MTK+",
    name: "Matematika Tingkat Lanjut XI",
    icon: "📐",
    badgeBg: "linear-gradient(135deg, #0284c7, #38bdf8)",
    desc: "35 Soal • Transformasi Geometri, Polinomial, & Matriks",
    summaryData: MATEMATIKA_SUMMARY,
    questionsData: MATEMATIKA_QUESTIONS,
    categories: ["Transformasi Geometri", "Polinomial", "Matriks"]
  },
  MTK_WAJIB: {
    accent: "#7c3aed",
    code: "MTK",
    name: "Matematika Wajib XI",
    icon: "🧮",
    badgeBg: "linear-gradient(135deg, #7c3aed, #a855f7)",
    desc: "35 Soal • Barisan & Deret, Matematika Keuangan, & Transformasi Fungsi",
    summaryData: MTKW_SUMMARY,
    questionsData: MTKW_QUESTIONS,
    categories: ["Barisan & Deret", "Matematika Keuangan", "Transformasi Fungsi"]
  },
  FISIKA: {
    accent: "#0f766e",
    code: "FIS",
    name: "Fisika Kelas XI",
    icon: "⚛️",
    badgeBg: "linear-gradient(135deg, #0f766e, #14b8a6)",
    desc: "35 Soal • Gerak, Hukum Newton, Momentum, Rotasi, & Gravitasi",
    summaryData: FISIKA_SUMMARY,
    questionsData: FISIKA_QUESTIONS,
    categories: ["Gerak Lurus", "GLBB", "Gerak Jatuh Bebas", "Gerak Parabola", "Hukum Newton", "Dinamika Partikel", "Gaya Gesek", "Gaya Normal", "Tumbukan", "Impuls dan Momentum", "Dinamika Rotasi", "Gravitasi Newton", "Hukum Kepler", "Momen Inersia", "Momen Gaya", "Momentum Sudut"]
  },
  PANCASILA: {
    accent: "#dc2626",
    code: "PKN",
    name: "Pendidikan Pancasila XI",
    icon: "🦅",
    badgeBg: "linear-gradient(135deg, #b91c1c, #ef4444)",
    desc: "40 Soal • Pancasila, Ideologi Negara, Periodisasi & Amandemen UUD 1945, & Demokrasi",
    summaryData: PANCASILA_SUMMARY,
    questionsData: PANCASILA_QUESTIONS,
    categories: [
      "Keterkaitan Antarsila Pancasila",
      "Makna Sila-Sila Pancasila",
      "Pancasila sebagai Ideologi Negara",
      "Meja Statis & Leitstar Dinamis",
      "Periodisasi UUD di Indonesia",
      "Perubahan UUD NRI Tahun 1945",
      "Perilaku Demokratis Era Informasi"
    ]
  },
  QURDIS: {
    accent: "#047857",
    code: "QH",
    name: "Al-Qur'an Hadits XI",
    icon: "📖",
    badgeBg: "linear-gradient(135deg, #065f46, #10b981)",
    desc: "40 Soal • Khalifah di Bumi, Birrul Walidain, Jauhi Zina, Toleransi, & Menuntut Ilmu",
    summaryData: QURDIS_SUMMARY,
    questionsData: QURDIS_QUESTIONS,
    categories: [
      "Hakikat Penciptaan Manusia",
      "Hormat kepada Orang Tua & Guru",
      "Menghindari Pergaulan Bebas",
      "Toleransi & Etika Pergaulan",
      "Menuntut Ilmu"
    ]
  },
};

let activeExamInstance = null;

function setAccent(color, badge) {
  document.documentElement.style.setProperty("--accent", color);
  const pb = document.getElementById("progress-fill");
  if (pb) pb.style.width = "0%";
}

function renderHomeCards() {
  const grid = document.getElementById("subject-cards-grid");
  if (!grid) return;
  grid.innerHTML = "";

  Object.entries(SUBJECTS_CONFIG).forEach(([key, cfg]) => {
    const card = document.createElement("div");
    card.className = "subject-card";
    card.style.setProperty("--card-accent", cfg.accent);
    card.innerHTML = `
      <div>
        <div class="subject-card-top">
          <div class="subject-card-icon" style="background: ${cfg.badgeBg};">${cfg.code}</div>
          <div class="subject-card-title">
            <h3>${cfg.icon} ${cfg.name}</h3>
            <span>${cfg.questionsData.length} Butir Soal & Ringkasan</span>
          </div>
        </div>
        <p class="subject-card-desc" style="margin-top: 12px;">${cfg.desc}</p>
      </div>
      <div class="subject-card-actions">
        <button type="button" class="card-btn card-btn-primary" data-open="${key}" data-tab="soal">🎯 Latihan Soal</button>
        <button type="button" class="card-btn card-btn-secondary" data-open="${key}" data-tab="ringkasan">📖 Ringkasan</button>
      </div>
    `;
    grid.appendChild(card);
  });

  const stats = document.getElementById("hero-stats");
  if (stats) {
    const all = Object.values(SUBJECTS_CONFIG);
    const total = all.reduce((n, c) => n + c.questionsData.length, 0);
    stats.innerHTML = `<div class="hero-stat"><strong>${all.length}</strong><span>Mata pelajaran</span></div><div class="hero-stat"><strong>${total}</strong><span>Butir soal</span></div>`;
  }

  grid.querySelectorAll("[data-open]").forEach(btn => {
    btn.addEventListener("click", () => {
      const subj = btn.getAttribute("data-open");
      const tab = btn.getAttribute("data-tab");
      openSubject(subj, tab);
    });
  });
}

function showHome() {
  document.getElementById("home-view").style.display = "block";
  document.getElementById("exam-view").style.display = "none";
  document.getElementById("back-home-btn").style.display = "none";

  document.getElementById("brand-badge").textContent = "XI";
  document.getElementById("brand-badge").style.background = "linear-gradient(135deg, #4f46e5, #7c3aed)";
  document.getElementById("brand-title").textContent = "Portal Belajar Kelas XI";
  document.getElementById("brand-subtitle").textContent = "Ringkasan materi & latihan soal CBT";
  setAccent("#4f46e5");

  document.querySelectorAll(".subject-btn").forEach(b => b.classList.remove("active"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSubject(subjectKey, initialTab = "soal") {
  const cfg = SUBJECTS_CONFIG[subjectKey];
  if (!cfg) return;

  document.getElementById("home-view").style.display = "none";
  document.getElementById("exam-view").style.display = "block";
  document.getElementById("back-home-btn").style.display = "inline-block";

  // Update Navbar Brand
  document.getElementById("brand-badge").textContent = cfg.code;
  document.getElementById("brand-badge").style.background = cfg.badgeBg;
  document.getElementById("brand-title").textContent = cfg.name;
  setAccent(cfg.accent, cfg.badgeBg);
  document.getElementById("brand-subtitle").textContent = cfg.desc;

  // Update Active Button in Navbar
  document.querySelectorAll(".subject-btn").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-subject") === subjectKey);
  });

  // Reset mode pills UI
  document.getElementById("mode-latihan").classList.add("active");
  document.getElementById("mode-ujian").classList.remove("active");

  // Clone buttons to clear previous ExamApp event listeners cleanly
  const idsToClone = ["mode-latihan", "mode-ujian", "tab-soal-btn", "tab-ringkasan-btn", "btn-prev", "btn-next", "btn-doubt", "finish-btn", "reset-btn"];
  idsToClone.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const clone = el.cloneNode(true);
      el.parentNode.replaceChild(clone, el);
    }
  });

  // Initialize new ExamApp instance
  activeExamInstance = new ExamApp({
    subject: subjectKey,
    summaryData: cfg.summaryData,
    questionsData: cfg.questionsData,
    categories: cfg.categories
  });

  // Activate requested tab
  if (initialTab === "ringkasan") {
    document.getElementById("tab-ringkasan-btn").click();
  } else {
    document.getElementById("tab-soal-btn").click();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHomeCards();

  // Tema terang / gelap
  const themeBtn = document.getElementById("theme-toggle");
  const syncThemeIcon = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.textContent = dark ? "☀️" : "🌙";
  };
  syncThemeIcon();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncThemeIcon();
  });

  // Pintasan keyboard
  document.addEventListener("keydown", (e) => {
    const app = activeExamInstance;
    if (!app || app.activeTab !== "soal" || e.ctrlKey || e.metaKey || e.altKey) return;
    if (document.getElementById("exam-view").style.display === "none") return;
    if (/input|textarea|select/i.test((e.target.tagName || ""))) return;
    if (document.getElementById("score-modal")) return;
    const list = app.getFilteredQuestions();
    if (e.key === "ArrowRight" && app.currentIndex < list.length - 1) { app.goToQuestion(app.currentIndex + 1); }
    else if (e.key === "ArrowLeft" && app.currentIndex > 0) { app.goToQuestion(app.currentIndex - 1); }
    else {
      const q = app.getCurrentQuestion();
      if (!q) return;
      let key = e.key.length === 1 ? e.key.toUpperCase() : "";
      if (/^[1-5]$/.test(key)) key = "ABCDE"[Number(key) - 1];
      let opt = q.options.find(o => o.key === key);
      if (!opt && (q.type === "B-S")) { if (e.key === "b" || e.key === "B") opt = q.options[0]; if (e.key === "s" || e.key === "S") opt = q.options[1]; }
      if (opt && !app.isSubmitted) app.selectOption(q, opt.key);
    }
  });

  document.getElementById("nav-home-brand").addEventListener("click", (e) => {
    e.preventDefault();
    showHome();
  });

  document.getElementById("back-home-btn").addEventListener("click", showHome);

  document.querySelectorAll(".subject-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      openSubject(btn.getAttribute("data-subject"), "soal");
    });
  });
});
