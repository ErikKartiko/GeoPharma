import type { Mission } from "@/types";

export const missions: Mission[] = [
  {
    id: "rumah",
    title: "Rumah — Penyimpanan Obat",
    category: "Keamanan Obat di Rumah",
    objective: "Mengidentifikasi praktik penyimpanan obat yang aman di rumah.",
    scenario: [
      "Anda membantu merapikan kotak obat keluarga dan menemukan beberapa obat yang disimpan di tempat berbeda: sebuah strip tablet di dekat jendela dapur yang terkena sinar matahari, salep di laci kamar mandi yang lembap, dan botol sirup di dalam mobil yang sering terparkir di bawah terik matahari.",
      "Beberapa kemasan tampak rusak, dan ada tablet yang sudah lepas dari kemasan aslinya. Anda perlu menentukan praktik penyimpanan mana yang aman.",
    ],
    learningObjectives: [
      "Menjelaskan kondisi penyimpanan obat yang umum dianjurkan.",
      "Mengenali obat yang memerlukan instruksi penyimpanan khusus.",
      "Menjelaskan pentingnya memeriksa kemasan dan tanggal kedaluwarsa.",
    ],
    instructions: [
      "Baca skenario dengan cermat.",
      "Jawab tiga pertanyaan pilihan ganda.",
      "Setiap jawaban benar bernilai 10 XP, ditambah 20 XP bonus untuk menyelesaikan misi.",
    ],
    questions: [
      {
        id: "rumah-1",
        focus: "Kondisi penyimpanan yang sesuai",
        question:
          "Manakah tempat penyimpanan obat tablet dan kapsul yang paling sesuai untuk penggunaan di rumah, bila label tidak menyebutkan instruksi khusus?",
        options: [
          "Di laci kamar mandi agar mudah dijangkau setelah mandi",
          "Di dasbor mobil agar selalu tersedia saat bepergian",
          "Di tempat sejuk, kering, terlindung dari cahaya matahari langsung, dan jauh dari jangkauan anak",
          "Di rak dekat jendela dapur agar terlihat dan tidak terlupa",
        ],
        correctIndex: 2,
        explanation:
          "Panas, kelembapan, dan cahaya dapat mempercepat penguraian zat aktif sehingga mutu dan efektivitas obat menurun. Tempat yang sejuk, kering, dan terlindung dari cahaya menjaga stabilitas obat, sedangkan tempat yang jauh dari jangkauan anak mencegah keracunan akibat tertelan tidak sengaja. Kamar mandi, dasbor mobil, dan jendela dapur adalah lokasi yang lembap atau bersuhu tinggi.",
      },
      {
        id: "rumah-2",
        focus: "Obat dengan instruksi penyimpanan khusus",
        question:
          "Pernyataan mana yang paling tepat tentang obat yang memerlukan instruksi penyimpanan khusus?",
        options: [
          "Semua obat sebaiknya dibekukan di freezer agar tahan lebih lama",
          "Insulin yang belum dibuka umumnya disimpan di lemari es (2–8 °C) dan tidak boleh dibekukan; ikuti selalu petunjuk pada label",
          "Petunjuk penyimpanan pada label hanya saran dan boleh diabaikan",
          "Obat cair sebaiknya dipindahkan ke botol minuman bekas agar mudah digunakan",
        ],
        correctIndex: 1,
        explanation:
          "Beberapa obat, misalnya insulin yang belum dibuka, memerlukan suhu 2–8 °C, dan pembekuan dapat merusak strukturnya. Tidak semua obat harus didinginkan: ada obat yang justru rusak bila dibekukan. Karena itu, petunjuk penyimpanan pada label atau brosur harus diikuti. Memindahkan obat ke wadah lain berisiko menimbulkan salah penggunaan dan menghilangkan informasi penting pada kemasan.",
      },
      {
        id: "rumah-3",
        focus: "Kemasan dan tanggal kedaluwarsa",
        question:
          "Anda menemukan tablet tanpa kemasan asli, tidak ada label maupun tanggal kedaluwarsa, dan warnanya tampak berubah. Tindakan yang paling tepat adalah…",
        options: [
          "Tetap digunakan karena bentuk tabletnya masih utuh",
          "Tidak digunakan, lalu dibuang dengan cara yang aman atau ditanyakan kepada apoteker mengenai cara pembuangannya",
          "Digunakan setengah dosis agar risikonya lebih kecil",
          "Dicampurkan dengan obat lain agar mudah dikenali",
        ],
        correctIndex: 1,
        explanation:
          "Obat tanpa identitas, tanpa tanggal kedaluwarsa, atau yang berubah warna tidak dapat dipastikan jenis, kekuatan, maupun mutunya. Menggunakannya berisiko tidak efektif atau berbahaya, dan mengurangi dosis tidak membuatnya lebih aman. Cara yang tepat adalah tidak menggunakannya dan membuangnya dengan aman sesuai arahan apoteker atau petunjuk setempat.",
      },
    ],
    takeaway:
      "Obat yang disimpan dengan benar tetap aman dan efektif. Simpan dalam kemasan asli, jauhkan dari panas, lembap, cahaya, dan anak-anak, serta periksa tanggal kedaluwarsa dan kondisi fisik obat secara berkala.",
    summary:
      "Penyimpanan yang tepat menjaga stabilitas obat. Ikuti petunjuk label, simpan dalam kemasan asli, dan jangan gunakan obat yang tidak jelas identitas atau kondisinya.",
  },
  {
    id: "apotek",
    title: "Apotek — Penggunaan Obat yang Benar",
    category: "Penggunaan Obat Rasional",
    objective: "Memahami penggunaan obat yang benar dan pentingnya membaca label obat.",
    scenario: [
      "Seorang pasien membeli obat flu bebas di apotek simulasi. Di rumah ia bingung membaca aturan pakai di kemasan: tertulis “3 × 1 tablet sehari sesudah makan”. Ia juga sedang memakai obat pereda nyeri yang dibelinya terpisah dan tidak yakin apakah keduanya boleh digunakan bersamaan.",
      "Label memuat banyak peringatan yang tidak ia pahami, dan ia ragu apakah harus bertanya atau menebak sendiri.",
    ],
    learningObjectives: [
      "Menginterpretasikan aturan pakai obat dengan benar.",
      "Menjelaskan pentingnya memeriksa zat aktif untuk menghindari duplikasi.",
      "Menjelaskan peran apoteker saat petunjuk penggunaan tidak jelas.",
    ],
    instructions: [
      "Bayangkan Anda adalah mahasiswa farmasi yang mendampingi pasien tersebut.",
      "Pilih jawaban paling tepat untuk setiap pertanyaan.",
      "Baca umpan balik edukatif sebelum melanjutkan.",
    ],
    questions: [
      {
        id: "apotek-1",
        focus: "Interpretasi aturan pakai",
        question:
          "Label tertulis “3 × 1 tablet sehari sesudah makan”. Interpretasi yang paling tepat adalah…",
        options: [
          "Minum 3 tablet sekaligus satu kali sehari setelah makan",
          "Minum 1 tablet setiap kali minum, sebanyak 3 kali dalam sehari dengan jarak yang kira-kira merata, setelah makan",
          "Minum 1 tablet tiga kali sehari, dan boleh sebelum atau sesudah makan sesuka hati",
          "Minum 3 tablet bila gejala berat, dan 1 tablet bila gejala ringan",
        ],
        correctIndex: 1,
        explanation:
          "Angka pertama menunjukkan frekuensi (3 kali sehari) dan angka kedua menunjukkan jumlah per pemakaian (1 tablet). Jarak waktu yang kira-kira merata menjaga kadar obat dalam tubuh lebih stabil, dan keterangan “sesudah makan” sering bertujuan mengurangi iritasi lambung atau memperbaiki penyerapan. Mengubah dosis sendiri berdasarkan berat gejala tidak dianjurkan.",
      },
      {
        id: "apotek-2",
        focus: "Zat aktif dan duplikasi",
        question:
          "Mengapa pasien perlu memeriksa zat aktif pada setiap obat yang digunakan bersamaan, bukan hanya nama mereknya?",
        options: [
          "Karena nama merek yang berbeda selalu berarti obat yang berbeda",
          "Karena beberapa obat dengan merek berbeda dapat mengandung zat aktif yang sama sehingga berisiko terjadi duplikasi dan dosis berlebih",
          "Karena zat aktif hanya penting bagi apoteker, bukan pasien",
          "Karena obat dengan zat aktif sama otomatis meningkatkan efek dengan aman",
        ],
        correctIndex: 1,
        explanation:
          "Obat flu kombinasi sering mengandung parasetamol, dan pasien dapat tanpa sadar menambah parasetamol dari obat lain sehingga melampaui batas dosis harian yang aman. Duplikasi zat aktif dapat meningkatkan risiko efek samping, termasuk kerusakan organ. Komposisi pada label adalah petunjuk paling andal untuk mengenali duplikasi.",
      },
      {
        id: "apotek-3",
        focus: "Bertanya kepada apoteker",
        question:
          "Bila petunjuk penggunaan atau peringatan pada label tidak dipahami, langkah terbaik adalah…",
        options: [
          "Menebak berdasarkan pengalaman teman yang pernah memakai obat serupa",
          "Menggunakan dosis terkecil yang terlihat aman",
          "Bertanya kepada apoteker sebelum menggunakan obat",
          "Menunda membaca label sampai muncul efek samping",
        ],
        correctIndex: 2,
        explanation:
          "Apoteker adalah tenaga kesehatan yang kompeten dalam informasi dan konseling obat. Bertanya sebelum menggunakan obat mencegah kesalahan dosis, interaksi, dan efek samping yang sebenarnya dapat dihindari. Menebak atau menunggu efek samping meningkatkan risiko bahaya.",
      },
    ],
    takeaway:
      "Baca label dengan teliti: aturan pakai, zat aktif, peringatan, dan tanggal kedaluwarsa. Periksa zat aktif untuk menghindari duplikasi, dan jangan ragu bertanya kepada apoteker.",
    summary:
      "Penggunaan obat rasional dimulai dari membaca label, memahami aturan pakai, memeriksa zat aktif agar tidak terjadi duplikasi, dan berkonsultasi bila ragu.",
  },
  {
    id: "puskesmas",
    title: "Puskesmas — Penggunaan Antibiotik",
    category: "Kewaspadaan Antibiotik",
    objective: "Memahami penggunaan antibiotik yang tepat dan resistensi antimikroba.",
    scenario: [
      "Seseorang mengalami gejala mirip flu: hidung berair, bersin, tenggorokan tidak nyaman, dan demam ringan. Ia teringat masih memiliki sisa antibiotik dari sakit sebelumnya dan berpikir untuk meminumnya agar cepat sembuh.",
      "Ia berada di ruang tunggu Puskesmas simulasi dan bertanya-tanya apakah antibiotik memang diperlukan.",
    ],
    learningObjectives: [
      "Menjelaskan bahwa antibiotik tidak sesuai untuk infeksi virus biasa.",
      "Menjelaskan bahwa penggunaan antibiotik harus berdasarkan penilaian tenaga kesehatan.",
      "Menjelaskan kaitan penggunaan antibiotik yang tidak tepat dengan resistensi antimikroba.",
    ],
    instructions: [
      "Pelajari skenario pasien di ruang tunggu.",
      "Jawab tiga pertanyaan tentang antibiotik dan resistensi antimikroba.",
      "Ingat: simulasi ini tidak memberikan diagnosis atau terapi bagi individu.",
    ],
    questions: [
      {
        id: "puskesmas-1",
        focus: "Antibiotik dan infeksi virus",
        question:
          "Gejala flu biasa pada umumnya disebabkan oleh virus. Pernyataan yang paling tepat mengenai antibiotik pada kondisi ini adalah…",
        options: [
          "Antibiotik efektif membunuh virus penyebab flu bila diminum lebih awal",
          "Antibiotik bekerja terhadap bakteri, bukan virus, sehingga umumnya tidak bermanfaat untuk flu biasa",
          "Antibiotik mencegah flu menjadi lebih parah pada semua orang",
          "Antibiotik sebaiknya selalu diminum bersama obat flu agar lebih cepat sembuh",
        ],
        correctIndex: 1,
        explanation:
          "Antibiotik menyerang bakteri melalui mekanisme yang tidak ada pada virus, sehingga tidak mengobati infeksi virus seperti flu biasa. Penggunaannya pada infeksi virus tidak mempercepat kesembuhan, tetapi tetap berisiko menimbulkan efek samping dan resistensi.",
      },
      {
        id: "puskesmas-2",
        focus: "Penilaian profesional dan resep",
        question:
          "Mengenai sisa antibiotik dari sakit sebelumnya, sikap yang paling tepat adalah…",
        options: [
          "Diminum kembali karena gejalanya mirip dengan sakit sebelumnya",
          "Dibagikan kepada anggota keluarga yang bergejala serupa",
          "Tidak digunakan sendiri; keputusan penggunaan antibiotik perlu berdasarkan penilaian tenaga kesehatan dan, bila diperlukan, resep",
          "Diminum separuh dosis agar sisa obat tidak terbuang",
        ],
        correctIndex: 2,
        explanation:
          "Jenis, dosis, dan lama pemberian antibiotik bergantung pada diagnosis, kemungkinan bakteri penyebab, kondisi pasien, dan pola resistensi setempat. Sisa antibiotik biasanya tidak lengkap dan belum tentu sesuai dengan penyakit yang baru. Penggunaan dosis atau durasi yang tidak tepat meningkatkan risiko kegagalan terapi dan resistensi.",
      },
      {
        id: "puskesmas-3",
        focus: "Resistensi antimikroba",
        question:
          "Bagaimana penggunaan antibiotik yang tidak tepat dapat berkontribusi pada resistensi antimikroba?",
        options: [
          "Antibiotik mengubah tubuh manusia menjadi kebal terhadap obat",
          "Paparan antibiotik yang tidak perlu memberi tekanan seleksi sehingga bakteri yang resisten bertahan dan berkembang biak",
          "Resistensi hanya terjadi bila antibiotik disimpan terlalu lama",
          "Resistensi hanya memengaruhi pasien yang menggunakan antibiotik tersebut",
        ],
        correctIndex: 1,
        explanation:
          "Resistensi terjadi pada bakteri, bukan pada tubuh manusia. Paparan antibiotik menyingkirkan bakteri yang peka, sedangkan bakteri resisten bertahan dan dapat berkembang serta menyebar ke orang lain. Akibatnya infeksi menjadi lebih sulit diobati. Itulah sebabnya antibiotik hanya digunakan bila memang diperlukan.",
      },
    ],
    takeaway:
      "Antibiotik hanya untuk infeksi bakteri dan digunakan berdasarkan penilaian tenaga kesehatan. Jangan menyimpan, membagikan, atau meminum sisa antibiotik sendiri, karena penggunaan yang tidak tepat mempercepat resistensi antimikroba.",
    summary:
      "Antibiotik tidak efektif untuk infeksi virus. Gunakan hanya sesuai penilaian dan arahan tenaga kesehatan agar resistensi antimikroba dapat dicegah.",
  },
  {
    id: "sekolah",
    title: "Sekolah — Swamedikasi",
    category: "Swamedikasi yang Bertanggung Jawab",
    objective: "Memahami swamedikasi yang bertanggung jawab.",
    scenario: [
      "Seorang pelajar mengalami sakit kepala ringan saat jam istirahat. Di kantin sekolah, ia menimbang apakah akan membeli obat bebas untuk meredakan keluhannya.",
      "Ia melihat beberapa kemasan obat dengan klaim berbeda dan ingin memilih secara bertanggung jawab, termasuk mengetahui kapan keluhan tidak boleh ditangani sendiri.",
    ],
    learningObjectives: [
      "Mengenali tanda bahaya yang memerlukan pemeriksaan medis.",
      "Membaca label obat dan mengikuti petunjuk penggunaan.",
      "Mengenali situasi yang memerlukan konsultasi apoteker.",
    ],
    instructions: [
      "Pertimbangkan situasi pelajar dalam skenario.",
      "Jawab pertanyaan sebagai bagian dari pembelajaran swamedikasi.",
      "Simulasi ini bersifat edukatif dan bukan anjuran terapi pribadi.",
    ],
    questions: [
      {
        id: "sekolah-1",
        focus: "Tanda bahaya",
        question:
          "Manakah kondisi berikut yang merupakan tanda bahaya sehingga sakit kepala sebaiknya tidak ditangani sendiri dan perlu pemeriksaan tenaga kesehatan?",
        options: [
          "Sakit kepala ringan yang muncul setelah kurang tidur dan membaik setelah istirahat",
          "Sakit kepala setelah membaca lama dan membaik setelah minum air",
          "Sakit kepala hebat yang muncul mendadak, atau disertai demam tinggi, leher kaku, kelemahan, gangguan bicara atau penglihatan, atau setelah cedera kepala",
          "Sakit kepala ringan yang hilang sendiri dalam beberapa jam",
        ],
        correctIndex: 2,
        explanation:
          "Sakit kepala mendadak yang sangat hebat, atau disertai demam tinggi dengan leher kaku, kelemahan, gangguan bicara, gangguan penglihatan, kejang, atau terjadi setelah cedera kepala, dapat menandakan kondisi serius yang membutuhkan penilaian medis segera. Swamedikasi hanya sesuai untuk keluhan ringan tanpa tanda bahaya.",
      },
      {
        id: "sekolah-2",
        focus: "Membaca label obat",
        question:
          "Sebelum menggunakan obat bebas, informasi apa pada label yang perlu dibaca dan dipatuhi?",
        options: [
          "Hanya merek dan warna kemasan",
          "Hanya harga dan ukuran kemasan",
          "Indikasi, zat aktif, aturan pakai, peringatan atau kontraindikasi, batas lama penggunaan, dan tanggal kedaluwarsa",
          "Hanya testimoni pada iklan kemasan",
        ],
        correctIndex: 2,
        explanation:
          "Label memuat informasi untuk penggunaan yang aman: kegunaan obat (indikasi), zat aktif untuk menghindari duplikasi, dosis, peringatan, kondisi yang tidak boleh menggunakan obat tersebut, batas lama pemakaian, dan tanggal kedaluwarsa. Merek, harga, dan iklan tidak menunjukkan keamanan penggunaan.",
      },
      {
        id: "sekolah-3",
        focus: "Kapan berkonsultasi dengan apoteker",
        question:
          "Dalam situasi mana konsultasi dengan apoteker atau tenaga kesehatan paling dianjurkan sebelum menggunakan obat bebas?",
        options: [
          "Bila sedang hamil atau menyusui, memiliki penyakit kronis, atau sedang menggunakan obat lain",
          "Hanya bila obat berharga mahal",
          "Hanya bila kemasan berwarna mencolok",
          "Tidak pernah, karena obat bebas pasti aman untuk semua orang",
        ],
        correctIndex: 0,
        explanation:
          "Kehamilan, menyusui, penyakit kronis (misalnya gangguan lambung, ginjal, atau hati), dan penggunaan obat lain dapat mengubah keamanan suatu obat atau menimbulkan interaksi. Obat bebas pun dapat menimbulkan efek samping. Keluhan yang tidak membaik dalam jangka waktu yang disebutkan pada label juga perlu dikonsultasikan.",
      },
    ],
    takeaway:
      "Swamedikasi hanya untuk keluhan ringan tanpa tanda bahaya. Baca label dengan cermat, patuhi aturan pakai, dan konsultasikan kepada apoteker bila ragu atau keluhan tidak membaik.",
    summary:
      "Swamedikasi yang bertanggung jawab berarti mengenali tanda bahaya, membaca label, dan mengetahui kapan harus bertanya kepada apoteker atau tenaga kesehatan.",
  },
  {
    id: "masyarakat",
    title: "Lingkungan Masyarakat — Literasi Obat",
    category: "Literasi Informasi Obat",
    objective: "Mengevaluasi informasi obat secara kritis.",
    scenario: [
      "Seorang warga menerima pesan berantai di media sosial yang menyebut sebuah produk “obat ajaib” dapat menyembuhkan banyak penyakit dalam sehari tanpa efek samping, lengkap dengan testimoni dan ajakan untuk segera membagikannya.",
      "Ia ragu apakah informasi tersebut dapat dipercaya dan ingin tahu bagaimana menilainya.",
    ],
    learningObjectives: [
      "Mengidentifikasi sumber informasi kesehatan yang andal.",
      "Mengenali klaim obat yang menyesatkan.",
      "Memahami peran apoteker dan tenaga kesehatan dalam informasi obat.",
    ],
    instructions: [
      "Telaah pesan berantai dalam skenario.",
      "Pilih jawaban yang mencerminkan evaluasi informasi yang kritis.",
      "Perhatikan penjelasan setiap jawaban sebagai bahan refleksi.",
    ],
    questions: [
      {
        id: "masyarakat-1",
        focus: "Sumber informasi yang andal",
        question: "Manakah sumber informasi obat yang paling dapat diandalkan?",
        options: [
          "Pesan berantai dari kenalan yang tidak mencantumkan sumber",
          "Apoteker atau tenaga kesehatan, serta lembaga resmi seperti BPOM dan Kementerian Kesehatan",
          "Unggahan dengan jumlah “suka” terbanyak",
          "Testimoni pengguna tanpa identitas jelas",
        ],
        correctIndex: 1,
        explanation:
          "Informasi yang andal berasal dari tenaga kesehatan yang kompeten dan lembaga resmi yang berwenang, serta didukung bukti ilmiah. Jumlah “suka”, popularitas, atau testimoni tidak membuktikan keamanan dan khasiat. Produk obat yang beredar di Indonesia juga dapat diperiksa nomor izin edarnya melalui kanal resmi BPOM.",
      },
      {
        id: "masyarakat-2",
        focus: "Klaim yang menyesatkan",
        question: "Manakah ciri klaim obat yang patut dicurigai sebagai menyesatkan?",
        options: [
          "Menyebutkan indikasi, aturan pakai, dan peringatan secara jelas beserta nomor izin edar",
          "Menyarankan konsultasi kepada tenaga kesehatan bila gejala berlanjut",
          "Mengklaim menyembuhkan banyak penyakit sekaligus dengan cepat, tanpa efek samping, dan hanya didukung testimoni",
          "Mencantumkan sumber ilmiah yang dapat ditelusuri",
        ],
        correctIndex: 2,
        explanation:
          "Tidak ada obat yang menyembuhkan semua penyakit dan bebas dari efek samping. Klaim berlebihan, janji hasil instan, dan hanya mengandalkan testimoni adalah tanda khas misinformasi. Informasi yang kredibel biasanya seimbang: menjelaskan manfaat, keterbatasan, risiko, dan sumbernya.",
      },
      {
        id: "masyarakat-3",
        focus: "Peran apoteker dan tenaga kesehatan",
        question:
          "Apa peran apoteker dan tenaga kesehatan dalam membantu masyarakat menilai informasi obat?",
        options: [
          "Hanya menjual obat tanpa memberikan penjelasan",
          "Memberikan informasi dan konseling obat berbasis bukti, membantu memverifikasi klaim, serta mendukung penggunaan obat yang aman",
          "Menggantikan semua sumber informasi lain, termasuk label obat",
          "Hanya bertugas ketika pasien sudah mengalami efek samping berat",
        ],
        correctIndex: 1,
        explanation:
          "Apoteker memberi informasi dan konseling obat berbasis bukti, membantu pasien memahami cara pakai dan risiko, serta meluruskan informasi keliru. Peran ini bersifat pencegahan dan berjalan bersama sumber lain seperti label dan informasi resmi, bukan hanya setelah terjadi masalah.",
      },
    ],
    takeaway:
      "Kritis terhadap informasi obat: periksa sumber, waspadai klaim berlebihan, cek izin edar, dan verifikasi kepada apoteker atau tenaga kesehatan sebelum mempercayai atau membagikan informasi.",
    summary:
      "Literasi obat berarti menilai sumber, mengenali klaim yang menyesatkan, dan memanfaatkan apoteker serta tenaga kesehatan sebagai rujukan yang terpercaya.",
  },
];

export function getMission(id: string): Mission | undefined {
  return missions.find((m) => m.id === id);
}

export const TOTAL_MISSIONS = missions.length;
