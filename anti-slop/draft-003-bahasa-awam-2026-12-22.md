# Draft 003: copy bahasa awam untuk founder dan pemilik bisnis (2026-12-22)

Ini draft untuk direview, belum dipasang di site.

**Pembaca baru:** founder dan pemilik bisnis yang punya aplikasi dan bujetnya, tapi bukan engineer. Mereka paham gejalanya (crash, iOS ketinggalan, fitur lama selesainya), tapi tidak paham istilahnya.

**Aturan yang aku pegang:**
- Tidak ada angka, nama, atau klaim baru. Semua metrik tetap sama.
- Istilah teknis diganti dengan gejala atau hasil yang dirasakan pemilik bisnis. Nama teknologi tetap muncul sekali, di dalam kurung, supaya tim teknis klien masih bisa mengenalinya.
- Detail teknis (stack di case study, chip skill di Tentang) tetap ada, di posisi yang sama. Di sana fungsinya sebagai bukti untuk CTO atau engineer yang ikut mengecek.
- Headline yang baru kamu pilih tidak diubah.

**Kamus yang dipakai di seluruh halaman:**

| Istilah lama | Jadi (ID) | Jadi (EN) |
|---|---|---|
| Kotlin Multiplatform, shared code | berbagi kode Android dan iOS | Android and iOS sharing one codebase |
| business logic | logika aplikasi (booking, login, penyimpanan data) | the app's logic (bookings, login, saved data) |
| module, multi-module | bagian aplikasi | parts of the app |
| MVP ke MVVM, arsitektur | merombak struktur aplikasi | restructuring the app |
| MQTT | membuka pintu dan mengatur lampu dari aplikasi | opening doors and changing lights from the app |
| crash-free rate | bebas crash (aplikasi tertutup sendiri) | crash-free (the app closing on its own) |
| pull request, code review | pemeriksaan kode | code reviews |
| MCP server | menghubungkan AI ke dokumentasi tim | connecting AI tools to your team's docs |
| contract-first | spesifikasi ditulis dulu, baru kodenya | the spec is written before the code |
| Maestro, test end-to-end | test otomatis | automated tests |
| team charter | aturan kerja tertulis untuk tim | written working rules for the team |
| Remote Config | satu sistem pengaturan fitur | one feature-settings system |

---

## 1. Hero, paragraf di bawah headline

- **ID sebelum:** Di Bobobox, tempat saya bekerja sejak 2020, saya membawa aplikasi Android MVP satu module ke MVVM multi-module, lalu memindahkan aplikasi Android dan iOS-nya ke shared code Kotlin Multiplatform. Pekerjaan yang sama saya kerjakan untuk tim lain: migrasi KMP, merapikan kode Android lama, setup AI untuk coding, dan lead paruh waktu.
- **ID sesudah:** Sejak 2020 saya bekerja di Bobobox. Di sana saya merombak aplikasi Android yang dipakai 60 ribu orang setiap bulan, lalu membuat aplikasi Android dan iOS-nya berbagi kode. Pekerjaan seperti ini juga saya kerjakan untuk perusahaan lain: membuat Android dan iOS berbagi kode, membenahi aplikasi lama, menyiapkan AI untuk tim engineering, dan memimpin tim mobile paruh waktu.
- **EN sesudah:** I've worked at Bobobox since 2020. There I restructured an Android app used by 60,000 people a month, then got its Android and iOS apps sharing one codebase. I do the same kind of work for other companies: Android and iOS code sharing, fixing up older apps, setting up AI tools for engineering teams, and leading mobile teams part-time.

## 2. Visual di samping headline (perlu keputusanmu)

Kartu kode Kotlin dan Swift tidak berarti apa-apa untuk founder. Pilihannya ada di pertanyaan setelah file ini.

## 3. Angka bukti (proof ledger)

Angka dan sumbernya sama. Yang berubah cuma kalimat penjelasnya.

- **60K**
  - ID: pengguna aktif bulanan di aplikasi Android Bobobox, setelah saya memimpin perombakan struktur aplikasinya. Skor kepuasan pengguna (NPS) 8,5 dari 10.
  - EN: monthly active users on the Bobobox Android app, after I led its restructuring. User satisfaction score (NPS) of 8.5 out of 10.
- **99,9%**
  - ID: pemakaian aplikasi Bobobox bebas crash, yaitu tidak tertutup sendiri, menurut laporan Firebase Crashlytics. Angka ini dijaga dengan memperbaiki setiap crash begitu muncul.
  - EN: of Bobobox app use is crash-free, meaning the app doesn't close on its own, according to Firebase Crashlytics. I keep it there by fixing each crash as it shows up.
- **50%**: tidak diubah, karena sudah bahasa awam.
- **99%**
  - ID: lebih sedikit bug tiga bulan setelah saya merombak struktur aplikasinya. Aplikasinya mencapai 200 ribu pengguna aktif bulanan dalam setahun.
  - EN: fewer bugs three months after I restructured the app. It reached 200,000 monthly active users within a year.

## 4. Masalah yang pernah saya bereskan

1. **Aplikasi iOS selalu ketinggalan dari Android.**
   - ID: Android dan iOS dibuat terpisah, jadi setiap fitur dikerjakan dua kali, dan versi iOS selalu rilis belakangan.
   - EN: Android and iOS are built separately, so every feature gets built twice and the iOS version always ships late.
2. **Bagian aplikasi yang paling lama tidak berani disentuh tim.** (sebelumnya: "Tidak ada yang mau menyentuh module paling lama.")
   - ID: Kodenya sudah bertahun-tahun ditambal. Setiap perbaikan di sana merusak fitur lain, jadi tim memilih menghindarinya.
   - EN: **Your team avoids the oldest part of the app.** It has been patched for years. Every fix there breaks another feature, so people stay away from it.
3. **Engineer Anda sudah pakai AI, tapi masing-masing dengan caranya sendiri.**
   - ID: Ada yang pakai ChatGPT, ada yang pakai Claude atau Copilot, dan tidak ada aturan yang sama. Masalah di kode buatan AI baru ketahuan saat kodenya diperiksa.
   - EN: **Your engineers use AI tools, each in their own way.** Some use ChatGPT, some use Claude or Copilot, and nobody shares rules. Problems in AI-written code only show up when someone reviews it.
4. **Tim mobile tidak punya orang senior yang memimpin.**
   - ID: Keputusan teknis ditunda, atau diambil oleh siapa saja yang duluan mengerjakan. Engineer junior meniru apa saja yang terakhir mereka lihat.
   - EN: **Nobody senior leads the mobile team.** Technical decisions get postponed or made by whoever gets there first, and junior engineers copy whatever they saw last.

## 5. Layanan

Nama layanan sekarang menyebut hasilnya, bukan nama teknologinya.

### 5a. Berbagi kode Android dan iOS (sebelumnya: Migrasi ke Kotlin Multiplatform)

- **Ringkasan ID:** Logika aplikasi seperti booking, login, dan penyimpanan data cukup ditulis sekali, lalu dipakai oleh Android dan iOS. Teknologinya bernama Kotlin Multiplatform. Tampilan tetap dibuat khusus untuk masing-masing platform, dan aplikasi Android tetap rilis seperti biasa selama pemindahannya berjalan bertahap.
- **Yang termasuk (ID):**
  - Rencana tertulis: bagian mana yang dipindah duluan, mana yang tetap terpisah, dan berapa biayanya
  - Koneksi ke server dan penyimpanan data yang dipakai bersama oleh kedua aplikasi
  - Menyiapkan sisi iOS, supaya tim iOS Anda bisa langsung memakai kode bersama itu
  - Bekerja berdampingan dengan engineer Anda, supaya mereka bisa melanjutkan sendiri setelah saya selesai
- **Cocok kalau (ID):** Anda punya aplikasi Android dan ingin punya aplikasi iOS, atau sudah punya keduanya dan setiap fitur dikerjakan dua kali.
- **Pernah saya kerjakan di (ID):** Bobobox (Android dan iOS berbagi kode), Robithoh, Talangraga Umroh.
- **Tombol (ID):** Tanya soal berbagi kode Android dan iOS
- **EN:** *Android and iOS from one codebase.* The app's logic, like bookings, login and saved data, is written once and used by both Android and iOS. The technology is called Kotlin Multiplatform. Each platform keeps its own screens, and the Android app keeps shipping as usual while the move happens step by step. Includes: a written plan of which parts move first, which stay separate, and what it costs; server connections and data storage shared by both apps; the iOS side set up so your iOS team can use the shared code straight away; working alongside your engineers so they can carry on after I leave. Good fit when you have an Android app and want an iOS one, or you have both and build every feature twice. Button: *Ask about sharing code between Android and iOS.*

### 5b. Membenahi aplikasi Android lama (sebelumnya: Modernisasi aplikasi Android lama)

- **Ringkasan ID:** Aplikasi yang sudah bertahun-tahun ditambal saya benahi bagian demi bagian: kode lama ditulis ulang dengan cara yang sekarang jadi standar Android, dan bagian yang saling bergantung dipisahkan. Setiap bagian ikut rilis rutin Anda, jadi fitur baru tetap jalan selama perbaikan berlangsung.
- **Yang termasuk (ID):**
  - Membaca kodenya, lalu membuat daftar tertulis: apa yang dibenahi duluan, dan apa yang dibiarkan saja
  - Memisahkan bagian-bagian aplikasi, supaya perbaikan di satu bagian tidak merusak bagian lain
  - Memantau crash dan memperbaikinya
  - Test otomatis untuk alur utama aplikasi, plus pelatihan untuk tim QA yang menjalankannya
- **Cocok kalau:** tidak diubah. Kalimatnya sudah bahasa awam.
- **Pernah saya kerjakan di (ID):** Bobobox (perombakan struktur aplikasi), Jasamedika (kode Java dipindah ke Kotlin), Quran Belajar Indonesia.
- **Tombol (ID):** Tanya soal membenahi aplikasi
- **EN:** *Fixing up an older Android app.* An app that has been patched for years gets fixed part by part: old code is rewritten the way Android apps are built today, and parts that depend on each other are pulled apart. Each part ships with your normal releases, so new features keep coming while the work happens. Includes: reading the code and writing down what to fix first and what to leave alone; separating parts of the app so a fix in one stops breaking another; crash monitoring and fixes; automated tests for the app's main flows, with training for the QA team that runs them. Button: *Ask about fixing up your app.*

### 5c. AI untuk tim engineering, dengan aturan yang sama (sebelumnya: Setup engineering dengan bantuan AI)

- **Ringkasan ID:** Saya menyiapkan aturan yang sama untuk semua AI yang dipakai engineer Anda, menghubungkan AI itu ke dokumentasi internal Anda, dan membiasakan tim menulis spesifikasi sebelum AI menulis kodenya. Dengan begitu, kode buatan AI sudah mengikuti standar tim sebelum diperiksa.
- **Yang termasuk (ID):**
  - Aturan tim yang dibaca oleh AI setiap engineer
  - Menghubungkan AI ke dokumentasi, sistem, dan tiket kerja yang sudah dipakai tim Anda
  - Alur kerja di mana spesifikasi ditulis dulu, baru AI menulis kodenya
  - Panduan untuk memeriksa kode yang ditulis AI
- **Cocok kalau:** tidak diubah.
- **Pernah saya kerjakan di (ID):** Standar pemakaian AI yang saya susun bersama CTO untuk tim tech Bobobox.
- **Tombol (ID):** Tanya soal AI untuk tim Anda
- **EN:** *AI tools your whole team uses the same way.* I set up one set of rules for every AI tool your engineers use, connect those tools to your internal docs, and get the team writing a spec before the AI writes code. AI-written code then follows your team's standards before anyone reviews it. Includes: team rules every engineer's AI tool reads; AI tools connected to the docs, systems and tickets your team already uses; a flow where the spec comes first and the code second; a guide for reviewing AI-written code. Button: *Ask about AI tools for your team.*

### 5d. Pemimpin tim mobile paruh waktu (sebelumnya: Mobile lead paruh waktu)

- **Ringkasan ID:** Orang senior untuk beberapa hari dalam seminggu: mengambil keputusan teknis, memeriksa kode, membantu merekrut engineer, dan membimbing tim, dengan alat kerja yang sudah dipakai tim Anda.
- **Yang termasuk (ID):**
  - Keputusan teknis yang ditulis, supaya tim bisa merujuknya kapan saja
  - Pemeriksaan kode yang menjelaskan alasan di balik setiap perubahan yang diminta
  - Interview teknis untuk merekrut engineer mobile
  - Mentoring dan aturan kerja tertulis untuk tim mobile
- **Pernah saya kerjakan di (ID):** Mentoring dan aturan kerja tim di Bobobox, pelatihan test otomatis untuk tim QA.
- **Tombol (ID):** Tanya soal pemimpin tim paruh waktu
- **EN:** *A part-time senior lead for your mobile team.* Someone senior for a few days a week: technical decisions, code reviews, help hiring engineers, and mentoring, using the tools your team already has. Includes: technical decisions written down so the team can refer back to them; code reviews that explain the reason behind each requested change; technical interviews for mobile hires; mentoring and written working rules for the team. Button: *Ask about a part-time lead.*

Pesan WhatsApp yang terisi otomatis di tiap tombol ikut diganti, misalnya "Halo Iqbal, kami ingin aplikasi Android dan iOS kami berbagi kode."

## 6. Proyek (case study)

Baris **Teknologi** (sebelumnya "Stack") tetap ada di setiap case study. Yang diganti adalah kondisi awal dan daftar pekerjaannya.

**Bobobox**
- Konteks: Aplikasi hotel kapsul dan kabin, dengan kamar yang dikendalikan dari aplikasi
- Kondisi awal: Aplikasi Android yang semua kodenya bertumpuk di satu tempat, padahal harus menangani booking sekaligus mengendalikan kamar fisik. Aplikasi iOS-nya dibuat terpisah.
- Yang saya kerjakan:
  - Memimpin perombakan struktur aplikasi, dari satu tumpukan kode menjadi bagian-bagian yang terpisah
  - Membangun kontrol kamar: tamu membuka pintu dan mengatur lampu dari aplikasi
  - Memasang laporan crash dan memperbaiki masalah begitu muncul
  - Memangkas biaya fitur peta (Google Maps) sampai setengahnya
  - Membuat aplikasi Android dan iOS berbagi kode, plus satu sistem pengaturan fitur untuk Android, iOS, dan web
  - Melatih tim QA membuat test otomatis, dan menyusun standar pemakaian AI tim tech bersama CTO
- Hasil: 60 ribu pengguna aktif bulanan · NPS 8,5 / 10 · 99,9% bebas crash · Biaya peta turun 50%

**Quran Belajar Indonesia**
- Kondisi awal: Bug sering muncul, rilis lambat, dan penanda ayat harus pas persis dengan halaman Mushaf hasil scan di semua ukuran layar.
- Yang saya kerjakan:
  - Merencanakan dan mengerjakan perombakan struktur yang menghilangkan sebagian besar bug berulang
  - Membuat penanda ayat yang tetap pas di halaman Mushaf, di layar ukuran berapa pun
  - Membuat pengingat waktu salat yang dirancang supaya hemat baterai

**PSC 119 dan Buku Dokter**
- Yang saya kerjakan:
  - Membangun kedua aplikasi dari nol
  - Memasang navigasi peta untuk mengarahkan ambulans secara langsung di PSC 119
  - Memindahkan kode lama perusahaan dari Java ke Kotlin
- Hasil: PSC 119 diluncurkan · Kode Java dipindah ke Kotlin

**Pengantar bagian Proyek (ID):** Aplikasi hotel kapsul yang pintunya dibuka lewat aplikasi, aplikasi Al-Qur'an yang penanda ayatnya harus pas dengan halaman hasil scan, dan aplikasi panggilan ambulans yang saya bangun dari nol.

Versi EN mengikuti kalimat yang sama, misalnya "Led the restructuring of the app, from one pile of code into separate parts" dan "Built room control: guests open doors and change the lights from the app".

## 7. Lab

- **Pengantar (ID):** Dua aplikasi yang saya bangun sendiri dan masih saya rawat, plus dua demo di browser dari masalah yang pernah saya selesaikan di tempat kerja.
- **Robithoh:** "Dibuat dengan Kotlin dan Compose Multiplatform" jadi "Dibuat dengan Kotlin Multiplatform". "Dibuat dengan Jetpack Glance" dihapus. Selebihnya sama.
- **Talangraga Umroh (ID):** Buku kas bersama untuk program tabungan umrah berkelompok, menggantikan pencatatan manual di buku. Dibuat dengan Kotlin Multiplatform, dan datanya tetap bisa dibuka tanpa internet.
- **Demo (ID):** Dua simulasi yang berjalan di browser: pengendali smart pod yang mengirim perintah untuk pintu dan lampu, dan perhitungan penanda ayat dari Quran Belajar Indonesia dengan slider ukuran layar. Tidak ada perangkat sungguhan yang terlibat. Ukuran unduhannya sekitar 13 MB.

## 8. Bagaimana proyek dimulai

Yang berubah cuma kata-kata teknisnya:
- **Langkah 1:** "tim dan codebase-nya" jadi "tim dan aplikasinya".
- **Langkah 2:** "akses baca ke repository" jadi "akses baca ke kode aplikasi Anda".
- **Langkah 3:** "satu module dipindah ke KMP" jadi "satu bagian aplikasi dipindah ke kode bersama".
- **Langkah 4:** "Saya bekerja langsung di kode dan pemeriksaan kode tim Anda, dan ikut rapat harian kalau diminta. Yang saya bangun saya dokumentasikan, supaya tim Anda bisa merawatnya setelah saya selesai."

## 9. FAQ

1. **Pertanyaannya:** "Apakah aplikasinya harus ditulis ulang untuk memakai Kotlin Multiplatform?" jadi "Apakah aplikasinya harus dibuat ulang dari awal supaya Android dan iOS bisa berbagi kode?"
   - **Jawabannya:** Tidak. Kodenya dipindah sedikit demi sedikit, dan aplikasi Android tetap rilis selama itu. Bagian pertama yang dipindah biasanya koneksi ke server atau penyimpanan data, karena tidak punya tampilan dan mudah dites di kedua platform.
2. **Pertanyaannya:** "Engineer iOS kami menulis Swift..." jadi "Apakah tim iOS kami harus belajar bahasa pemrograman baru?"
   - **Jawabannya:** Tidak banyak. Mereka tetap membuat tampilan iOS dengan cara yang biasa, dan memakai kode bersama seperti memakai library lain. Sebaiknya ada satu orang di tim iOS yang bisa membaca Kotlin untuk memeriksa kode, dan saya bantu soal itu selama proyek berjalan.
3. **NDA:** tidak diubah.
4. **Penyimpanan jawaban cek kesiapan:** tidak diubah.

## 10. Cek kesiapan (ditulis ulang jadi pertanyaan bisnis)

**Pengantar (ID):** Enam pertanyaan singkat tentang aplikasi dan tim Anda, tanpa istilah teknis. Kalau tidak yakin, pilih "Tidak tahu". Anda akan mendapat dua skor, layanan yang saya sarankan, dan pesan berisi jawaban Anda yang siap dikirim ke saya.

**Nama skor:**
- "Kecocokan KMP" jadi **Kesiapan berbagi kode** (EN: *Ready to share code*). Hasilnya: Perlu dibenahi dulu / Bisa, setelah sedikit dirapikan / Sudah siap.
- "Kematangan AI" jadi **Pemakaian AI di tim** (EN: *AI use in your team*). Hasilnya: Masih per orang / Sebagian sudah seragam / Sudah seragam di seluruh tim.

**Pertanyaan.** Angka di dalam kurung adalah bobot skornya. Logika rekomendasinya tidak berubah: bobot maksimum skor kesiapan tetap 18, dan jawaban yang memberi tanda "kode lama" tetap memicu saran membenahi aplikasi lebih dulu.

1. **Aplikasi Anda sekarang tersedia di mana?** (sebelumnya: "Aplikasi apa saja yang sudah Anda rilis?")
   - Baru di Android, iOS direncanakan (3)
   - Android dan iOS, dibuat terpisah (4)
   - Android dan iOS dari satu kode, misalnya Flutter atau React Native (1)
   - Android dan iOS, tapi saya tidak tahu cara pembuatannya (2) **[baru]**
   - Belum punya aplikasi (1)
2. **Sudah berapa lama aplikasi Android-nya berjalan?** (menggantikan "Kode Android-nya ditulis dengan apa?")
   - Kurang dari 2 tahun (4)
   - 2 sampai 5 tahun (3)
   - Lebih dari 5 tahun (1, ditandai kode lama)
   - Tidak tahu (2)
   - **Alasan:** umur aplikasi jadi pengganti pertanyaan Java atau Kotlin. Aplikasi yang dimulai sebelum sekitar 2019 kemungkinan besar masih berisi Java. Founder tahu umur aplikasinya, tapi belum tentu tahu bahasanya.
3. **Kalau tim menambah fitur kecil, apa yang biasanya terjadi?** (menggantikan "Bagaimana business logic dipisahkan dari UI?")
   - Selesai sesuai rencana (4)
   - Sering molor, tapi tidak merusak yang lain (2)
   - Sering ada fitur lain yang ikut rusak (0, ditandai kode lama)
   - Tidak tahu (1)
   - **Alasan:** gejala yang dilihat founder menggantikan pertanyaan soal arsitektur.
4. **Siapa yang mengerjakan aplikasinya?**
   - Satu atau dua engineer
   - Tim kecil tanpa orang senior yang memimpin
   - Tim dengan orang senior yang memimpin
   - Agensi atau vendor dari luar
   - Bobotnya sama seperti sebelumnya. Pertanyaan ini sengaja tanpa "Tidak tahu", karena pemilik bisnis pasti tahu siapa yang mengerjakan aplikasinya.
5. **Apakah engineer Anda memakai AI (misalnya ChatGPT, Claude, atau Copilot) untuk menulis kode?**
   - Tidak (0)
   - Ya, masing-masing dengan caranya sendiri (1)
   - Ya, dengan aturan yang sama untuk semua (4)
   - Tidak tahu (0)
   - Opsi "Aturan bersama, MCP server, dan pengecekan di CI" dihapus karena terlalu teknis. Akibatnya, nilai maksimum skor AI turun dari 7 ke 6.
6. **Apa yang paling ingin Anda bereskan duluan?**
   - Punya aplikasi iOS tanpa membuat setiap fitur dua kali
   - Aplikasi sering crash atau error
   - Fitur baru lama selesainya
   - Tidak ada orang senior untuk keputusan teknis
   - Bobotnya sama seperti sebelumnya. Pertanyaan ini juga tanpa "Tidak tahu".

**Satu tambahan kecil di logika (perlu persetujuanmu):** kalau ada 2 atau lebih jawaban "Tidak tahu", hasilnya ditambah satu kalimat: *"Beberapa jawaban Anda 'Tidak tahu', jadi saya perlu melihat kodenya dulu sebelum memastikan saran ini."* Tujuannya supaya hasil yang dihitung dari tebakan tidak terlihat pasti.

**Alasan di hasil (ID sesudah):**
- **cross:** Aplikasi Anda sudah memakai satu kode untuk Android dan iOS (Flutter atau React Native), jadi keputusan untuk pindah terlalu besar untuk dijawab cek ini. Lebih aman diputuskan setelah beberapa minggu saya bekerja sebagai pemimpin tim.
- **none:** Karena aplikasinya belum ada, yang dibutuhkan pertama adalah orang senior yang mengambil keputusan teknis di awal, bukan pemindahan kode.
- **iosLegacy:** Anda ingin aplikasi iOS, tapi kode Android-nya perlu dirapikan dulu sebelum bisa dipakai bersama. Perapian itu dikerjakan duluan, dan aplikasi Android langsung ikut merasakan manfaatnya.
- **iosReady:** Aplikasi Android Anda sudah cukup rapi untuk mulai berbagi kode dengan iOS, satu bagian demi satu bagian.
- **stability:** Crash dan bug berulang biasanya berasal dari bagian-bagian aplikasi yang saling kusut. Saya akan mulai dengan memisahkan bagian itu, memasang laporan crash, dan menulis test otomatis.
- **speedAi:** Engineer Anda memakai AI tanpa aturan yang sama. Aturan bersama, dan AI yang terhubung ke dokumentasi Anda, membuat hasilnya cukup konsisten untuk diperiksa dengan cepat.
- **speedCode:** Tim Anda sudah memakai AI dengan cukup teratur, jadi lambatnya lebih mungkin berasal dari kode aplikasinya sendiri.
- **lead:** Anda bilang yang kurang adalah orang senior untuk mengambil keputusan. Pemimpin tim paruh waktu menangani keputusan teknis, pemeriksaan kode, dan mentoring tanpa perlu merekrut karyawan penuh waktu.
- **noLead:** Tim Anda belum punya orang senior yang memimpin, jadi saya akan menambahkan waktu untuk memeriksa kode dan membimbing tim di pekerjaan apa pun yang kita mulai.
- **kmpHigh:** Skor kesiapan berbagi kode Anda {n}/100, jadi membuat Android dan iOS berbagi kode layak dibahas setelahnya.
- **aiLow:** Skor pemakaian AI Anda {n}/100. Menyiapkan aturan AI untuk tim adalah pekerjaan kecil yang terpisah, kapan pun Anda siap.

Versi EN ditulis dengan pilihan kata yang sama, misalnya "Ready to share code", "Your Android app is tidy enough to start sharing code with iOS, one part at a time."

## 11. Teks kecil lainnya

- **Pengantar Layanan:** "di aplikasi yang sudah live" jadi "di aplikasi yang sudah dipakai pengguna sungguhan". EN: "on apps real people use".
- **Label Stack:** "Stack" jadi "Teknologi". EN: "Technology".
- **Deskripsi SEO (ID):** Saya membantu perusahaan di Indonesia membuat aplikasi Android dan iOS berbagi kode, membenahi aplikasi Android lama, menyiapkan AI untuk tim engineering, dan memimpin tim mobile paruh waktu.
- **Judul tab browser:** tetap "konsultan Android dan Kotlin Multiplatform". Alasannya, tim teknis klien yang mencari di Google memakai istilah itu.

---

## Yang sengaja tidak diubah

- **Headline:** pilihanmu yang terakhir.
- **Semua angka, nama klien, dan periode kerja.**
- **Baris teknologi di case study dan chip skill di Tentang:** jadi bukti untuk pembaca teknis.
- **FAQ soal NDA dan penyimpanan data:** sudah bahasa awam.
- **Pesan WhatsApp yang terisi otomatis:** tetap santai.

---

## Follow-up (2026-12-22)

The owner approved everything ("Pasang semua") and chose the photo for the hero.

**What changed:**
- `src/data/en.ts` and `src/data/id.ts`: all copy above, in both languages.
- `src/components/Hero.astro`: the code card is replaced by the photo, which has `fetchpriority="high"` and is not lazy-loaded.
- `src/components/More.astro`: the About heading now holds the left column, since the photo moved to the hero.
- `src/lib/readiness.ts`:
  - Adds the "Tidak tahu" note when two or more answers are `unsure`.
  - **Change outside the draft:** the answer "Sering ada fitur lain yang ikut rusak" now leads to "rapikan dulu" on its own. Without it, that answer still produced "kode Android Anda sudah cukup rapi", because the new questions give fewer old-code signals than the old ones.
- `PRODUCT.md`: the audience line now names founders and business owners.

**Checked:**
- Build: 0 errors, 0 warnings.
- No em dash in `src/data`.
- Hero, Services and About checked at 1366 px in both languages.
- No horizontal overflow at 390 px on `/` or `/en/`.
- Readiness check, three answer sets:
  - Unsure answers plus "breaks" leads to *Membenahi aplikasi Android lama*, with the "Tidak tahu" note.
  - A tidy app with two native apps leads to *Berbagi kode*, scoring 100/100 and 83/100.
  - EN "speed" with ad-hoc AI use leads to *AI tools your whole team uses the same way*.
- No console errors.
