# Draft copy bahasa Indonesia (untuk direview)

Versi Indonesia akan jadi halaman utama di `/`. Versi Inggris pindah ke `/en/` dengan isi yang sama seperti sekarang.

Pilihan gaya bahasa di draft ini:
- Pakai **saya / Anda**. Ini register yang biasa dipakai engineering lead dan founder saat bicara dengan vendor. Kalau mau lebih santai (aku / kamu), bilang saja dan aku ganti semuanya.
- Istilah teknis tetap dalam bahasa Inggris karena begitulah engineer menyebutnya: module, codebase, release, pull request, code review, crash, shared code.
- Nama layanan dibiarkan dalam bahasa Inggris kalau memang istilah pasar (Kotlin Multiplatform, fractional lead). Penjelasannya pakai bahasa Indonesia.
- Angka, nama klien, dan klaim **tidak ada yang ditambah atau diubah**. Semua berasal dari versi Inggris yang sudah kamu setujui.

Format: setiap baris memuat teks **EN** lalu **ID**.

---

## Meta dan header

| | EN | ID |
|---|---|---|
| Title | Iqbal Fauzi, Android and Kotlin Multiplatform consultant in Bandung | Iqbal Fauzi, konsultan Android dan Kotlin Multiplatform di Bandung |
| Description | I help Indonesian product teams move Android apps to Kotlin Multiplatform, clean up legacy Android code, set up AI coding workflows, and lead mobile teams part-time. | Saya membantu tim produk di Indonesia memindahkan aplikasi Android ke Kotlin Multiplatform, merapikan kode Android lama, menyiapkan alur kerja coding dengan AI, dan memimpin tim mobile secara paruh waktu. |
| Role | Mobile & AI Engineering Consultant | Konsultan Mobile & AI Engineering |
| Availability | Taking one new project from January 2027 | Menerima satu proyek baru mulai Januari 2027 |
| Nav | Services · Work · Readiness check · About · FAQ | Layanan · Proyek · Cek kesiapan · Tentang · FAQ |
| Header button | WhatsApp | WhatsApp |
| Menu (screen reader) | Open menu / Close menu | Buka menu / Tutup menu |
| Skip link | Skip to content | Langsung ke konten |
| Language toggle (baru) | – | ID / EN, label untuk screen reader: "Baca dalam bahasa Inggris" / "Read in Indonesian" |

## Hero

| | EN | ID |
|---|---|---|
| Headline | I fix and extend Android apps that have been **in production for years**. | Saya memperbaiki dan mengembangkan aplikasi Android yang **sudah bertahun-tahun di production**. |
| Sub | Kotlin Multiplatform migration, legacy cleanup, AI coding setups for the whole team, and part-time mobile leadership. At Bobobox, where I've worked since 2020, I led the move from a single-module MVP codebase to multi-module MVVM, and later moved the Android and iOS apps onto shared Kotlin Multiplatform code. | Migrasi ke Kotlin Multiplatform, merapikan kode lama, menyiapkan AI coding untuk satu tim, dan memimpin tim mobile paruh waktu. Di Bobobox, tempat saya bekerja sejak 2020, saya memimpin perpindahan dari codebase MVP satu module ke MVVM multi-module, lalu memindahkan aplikasi Android dan iOS ke shared code Kotlin Multiplatform. |
| CTA 1 | Run the readiness check | Coba cek kesiapan |
| CTA 2 | Message me on WhatsApp | Chat saya di WhatsApp |
| Pesan WA default | Hi Iqbal, I found your site and want to talk about our mobile app. | Halo Iqbal, saya menemukan situs Anda dan ingin ngobrol soal aplikasi mobile kami. |
| Caption kode | An illustrative example, not client code. | Contoh ilustrasi, bukan kode klien. |
| Komentar di kode | // Written once in Kotlin, used by both apps. | Tetap dalam bahasa Inggris (komentar kode memang lazim berbahasa Inggris). |

## Bukti (proof ledger)

| | EN | ID |
|---|---|---|
| 60K | monthly active users on the Bobobox Android app, after I led its move from MVP to multi-module MVVM. NPS 8.5 out of 10. | pengguna aktif bulanan di aplikasi Android Bobobox, setelah saya memimpin perpindahannya dari MVP ke MVVM multi-module. NPS 8,5 dari 10. |
| Sumber | Bobobox, 2020 to now | Bobobox, 2020 sampai sekarang |
| 99.9% | crash-free rate in Firebase Crashlytics, kept there by fixing production crashes as they showed up. | crash-free rate di Firebase Crashlytics, dijaga dengan memperbaiki crash di production begitu muncul. |
| 50% | lower cost for the Google Maps display feature in the app. | lebih hemat biaya untuk fitur tampilan Google Maps di aplikasi. |
| 99% | fewer application bugs three months after my architecture changes. The app reached 200K monthly active users within a year. | lebih sedikit bug aplikasi tiga bulan setelah perubahan arsitektur saya. Aplikasinya mencapai 200 ribu pengguna aktif bulanan dalam setahun. |
| Sumber | Quran Belajar Indonesia, consulting | Quran Belajar Indonesia, konsultasi |

Catatan angka: di versi ID, desimal pakai koma (8,5 dan 99,9%) sesuai kebiasaan Indonesia. Kalau kamu lebih suka titik seperti versi Inggris, bilang saja.

## Masalah

| | EN | ID |
|---|---|---|
| Judul | Problems I've fixed before | Masalah yang pernah saya bereskan |
| 1 | **The iOS app is always behind Android.** Two codebases means every feature gets built twice, and the second one ships late. | **Aplikasi iOS selalu ketinggalan dari Android.** Dua codebase berarti setiap fitur dibuat dua kali, dan yang kedua selalu rilis belakangan. |
| 2 | **Nobody wants to touch the oldest module.** It's still Java or one huge Activity. Every fix there breaks something on another screen, so people work around it. | **Tidak ada yang mau menyentuh module paling lama.** Isinya masih Java atau satu Activity raksasa. Setiap perbaikan di sana merusak layar lain, jadi orang memilih memutarinya. |
| 3 | **Everyone uses AI tools, each in their own way.** Some engineers use Claude, some use Copilot, nobody shares rules, and code review is where you find out what the tool did. | **Semua orang pakai AI, tapi caranya masing-masing.** Ada yang pakai Claude, ada yang pakai Copilot, tidak ada aturan bersama, dan baru ketahuan apa yang dikerjakan AI-nya saat code review. |
| 4 | **The mobile team has no senior lead.** Architecture decisions get postponed or made by whoever touches the code first, and juniors copy whatever pattern they saw last. | **Tim mobile tidak punya senior lead.** Keputusan arsitektur ditunda atau diambil oleh siapa pun yang duluan menyentuh kodenya, dan engineer junior meniru pola apa saja yang terakhir mereka lihat. |

## Layanan

| | EN | ID |
|---|---|---|
| Judul bagian | Four kinds of work | Empat jenis pekerjaan |
| Label | Good fit when | Cocok kalau |
| Label | Where I've done it | Pernah saya kerjakan di |

### Kotlin Multiplatform migration → Migrasi ke Kotlin Multiplatform

| | EN | ID |
|---|---|---|
| Ringkasan | Move business logic into shared Kotlin one module at a time, while the Android app keeps shipping. Your iOS team keeps its Swift UI and calls the shared code. | Pindahkan business logic ke shared Kotlin satu module demi satu module, sementara aplikasi Android tetap rilis seperti biasa. Tim iOS Anda tetap memakai UI Swift dan tinggal memanggil shared code-nya. |
| Isi 1 | A module-by-module plan: what moves first, what stays native, what it costs | Rencana per module: apa yang dipindah duluan, apa yang tetap native, dan berapa biayanya |
| Isi 2 | Shared networking and storage with Ktor and SQLDelight | Networking dan storage bersama dengan Ktor dan SQLDelight |
| Isi 3 | The iOS side: Swift framework packaging, async calls from Swift, CI builds | Sisi iOS: packaging framework untuk Swift, pemanggilan async dari Swift, build di CI |
| Isi 4 | Pairing with your Android and iOS engineers so they own it after I leave | Pairing dengan engineer Android dan iOS Anda, supaya mereka bisa melanjutkan sendiri setelah saya selesai |
| Cocok kalau | You have a Kotlin Android app and an iOS app, or you plan one. | Anda punya aplikasi Android berbasis Kotlin dan aplikasi iOS, atau berencana membuatnya. |
| Bukti | Bobobox (Android and iOS on one KMP codebase), Robithoh, Talangraga Umroh. | Bobobox (Android dan iOS di satu codebase KMP), Robithoh, Talangraga Umroh. |
| Pesan WA | Hi Iqbal, we want to talk about moving our app to Kotlin Multiplatform. | Halo Iqbal, kami ingin ngobrol soal memindahkan aplikasi kami ke Kotlin Multiplatform. |
| CTA | Ask about a KMP migration | Tanya soal migrasi KMP |

### Legacy Android modernization → Modernisasi aplikasi Android lama

| | EN | ID |
|---|---|---|
| Ringkasan | MVP or oversized Activities to multi-module MVVM, Java to Kotlin, XML to Compose. Done in small pieces that ship with your normal releases, so nobody has to stop feature work for a rewrite. | Dari MVP atau Activity yang kebesaran ke MVVM multi-module, dari Java ke Kotlin, dari XML ke Compose. Dikerjakan sedikit demi sedikit dan ikut rilis rutin Anda, jadi pengembangan fitur tidak perlu berhenti demi menulis ulang aplikasi. |
| Isi 1 | A read of the codebase and a written list of what to change first, and what to leave alone | Membaca codebase lalu membuat daftar tertulis: apa yang diubah duluan, dan apa yang dibiarkan saja |
| Isi 2 | Module boundaries and dependency injection that make the next change cheaper | Batas module dan dependency injection yang membuat perubahan berikutnya lebih murah |
| Isi 3 | Crash and stability work with Firebase Crashlytics | Menangani crash dan stabilitas dengan Firebase Crashlytics |
| Isi 4 | End-to-end tests with Maestro, and training for the QA team that runs them | Test end-to-end dengan Maestro, plus pelatihan untuk tim QA yang menjalankannya |
| Cocok kalau | Your app is a few years old, still earns money, and every release feels risky. | Aplikasi Anda sudah berumur beberapa tahun, masih menghasilkan uang, dan setiap rilis terasa berisiko. |
| Bukti | Bobobox (MVP to multi-module MVVM), Jasamedika (Java to Kotlin), Quran Belajar Indonesia. | Bobobox (MVP ke MVVM multi-module), Jasamedika (Java ke Kotlin), Quran Belajar Indonesia. |
| Pesan WA | Hi Iqbal, our Android codebase needs modernizing and I want to talk about it. | Halo Iqbal, codebase Android kami perlu dimodernisasi dan saya ingin membahasnya. |
| CTA | Ask about modernizing your app | Tanya soal modernisasi aplikasi |

### AI-assisted engineering setup → Setup engineering dengan bantuan AI

| | EN | ID |
|---|---|---|
| Ringkasan | Shared rules and an AI harness for your team, MCP servers connected to your own docs and APIs, and a contract-first workflow, so AI-written code reaches review already following your conventions. | Aturan bersama dan AI harness untuk tim Anda, MCP server yang terhubung ke dokumentasi dan API internal Anda, serta alur kerja contract-first. Hasilnya, kode yang ditulis AI sudah mengikuti konvensi tim sebelum sampai ke code review. |
| Isi 1 | Team rules and project context files that every engineer's AI tool reads | Aturan tim dan file konteks proyek yang dibaca oleh AI tool setiap engineer |
| Isi 2 | MCP servers for the internal docs, APIs and tickets your team already uses | MCP server untuk dokumentasi internal, API, dan tiket yang sudah dipakai tim Anda |
| Isi 3 | Contract-first flow: API and module contracts written before any code is generated | Alur contract-first: kontrak API dan module ditulis sebelum kode apa pun di-generate |
| Isi 4 | Review guidelines for AI-written pull requests | Panduan review untuk pull request yang ditulis AI |
| Cocok kalau | Your engineers already use AI tools and you want the output to be consistent. | Engineer Anda sudah memakai AI tool dan Anda ingin hasilnya konsisten. |
| Bukti | The AI harness standard I wrote with the CTO for the Bobobox tech team. | Standar AI harness yang saya susun bersama CTO untuk tim tech Bobobox. |
| Pesan WA | Hi Iqbal, I want to talk about setting up AI-assisted engineering for our team. | Halo Iqbal, saya ingin ngobrol soal menyiapkan engineering dengan bantuan AI untuk tim kami. |
| CTA | Ask about an AI setup for your team | Tanya soal setup AI untuk tim |

### Fractional mobile lead → Mobile lead paruh waktu

| | EN | ID |
|---|---|---|
| Ringkasan | A senior mobile engineer for part of the week: architecture decisions, code review, hiring interviews and mentoring, inside your team's own tools. | Senior mobile engineer untuk sebagian hari dalam seminggu: keputusan arsitektur, code review, interview rekrutmen, dan mentoring, dengan tools yang sudah dipakai tim Anda. |
| Isi 1 | Architecture reviews and written decisions your team can refer back to | Review arsitektur dan keputusan tertulis yang bisa dirujuk tim kapan saja |
| Isi 2 | Pull request reviews with explanations, not only approvals | Review pull request dengan penjelasan, bukan cuma approve |
| Isi 3 | Technical interviews for mobile hires | Interview teknis untuk rekrutmen engineer mobile |
| Isi 4 | Mentoring and a team charter for how the mobile team works | Mentoring dan team charter tentang cara kerja tim mobile |
| Cocok kalau | You have mobile engineers but nobody senior enough to set direction. | Anda punya engineer mobile, tapi belum ada yang cukup senior untuk menentukan arah. |
| Bukti | Mentoring and team charters at Bobobox, Maestro training for the QA team. | Mentoring dan team charter di Bobobox, pelatihan Maestro untuk tim QA. |
| Pesan WA | Hi Iqbal, we're looking for a part-time mobile lead. | Halo Iqbal, kami sedang mencari mobile lead paruh waktu. |
| CTA | Ask about part-time lead work | Tanya soal lead paruh waktu |

## Proyek (case studies)

| | EN | ID |
|---|---|---|
| Judul bagian | Apps I've worked on | Aplikasi yang pernah saya kerjakan |
| Label | The problem. | Masalahnya. |
| Label | What I did | Yang saya kerjakan |
| Label (screen reader) | Role · Period · Stack · Results | Peran · Periode · Stack · Hasil |

### Bobobox

| | EN | ID |
|---|---|---|
| Konteks | Capsule hotel and cabin app with smart pods | Aplikasi hotel kapsul dan kabin dengan smart pod |
| Peran | Android Engineer, now Senior Android Engineer (full-time employee) | Android Engineer, sekarang Senior Android Engineer (karyawan tetap) |
| Periode | March 2020 to now | Maret 2020 sampai sekarang |
| Masalah | A single-module MVP Android app that had to handle bookings and control physical pods, with a separate iOS codebase next to it. | Aplikasi Android MVP satu module yang harus menangani booking sekaligus mengendalikan pod fisik, dengan codebase iOS terpisah di sebelahnya. |
| 1 | Led the move from MVP to MVVM and from one module to many | Memimpin perpindahan dari MVP ke MVVM, dan dari satu module ke banyak module |
| 2 | Built pod control over MQTT: guests open doors and change lighting from the app | Membangun kontrol pod lewat MQTT: tamu membuka pintu dan mengatur lampu dari aplikasi |
| 3 | Set up crash monitoring in Firebase Crashlytics and fixed issues as they appeared | Menyiapkan pemantauan crash di Firebase Crashlytics dan memperbaiki masalah begitu muncul |
| 4 | Cut the cost of the Google Maps display feature by half | Memangkas biaya fitur tampilan Google Maps sampai setengahnya |
| 5 | Unified the Android and iOS apps on Kotlin Multiplatform, and one Remote Config setup across Android, iOS and web | Menyatukan aplikasi Android dan iOS di Kotlin Multiplatform, serta satu setup Remote Config untuk Android, iOS, dan web |
| 6 | Trained the QA team on Maestro automation and wrote the tech team's AI harness standard with the CTO | Melatih tim QA untuk otomasi Maestro dan menyusun standar AI harness tim tech bersama CTO |
| Hasil | 60K monthly active users · NPS 8.5 / 10 · 99.9% crash-free · Maps cost down 50% | 60 ribu pengguna aktif bulanan · NPS 8,5 / 10 · 99,9% crash-free · Biaya Maps turun 50% |
| Link | Bobobox on Google Play | Bobobox di Google Play |
| Alt gambar | Bobobox app screenshots from its Google Play listing: … | Screenshot aplikasi Bobobox dari halaman Google Play-nya: layar beranda, kode promo, cabang Bobopod, dan kamar Bobocabin. |

### Quran Belajar Indonesia

| | EN | ID |
|---|---|---|
| Konteks | Quran reading and learning app | Aplikasi membaca dan belajar Al-Qur'an |
| Peran | Senior Android Engineer, part-time consultant for PT Al Qosbah Inovasi Digital | Senior Android Engineer, konsultan paruh waktu untuk PT Al Qosbah Inovasi Digital |
| Periode | October 2021 to November 2023 | Oktober 2021 sampai November 2023 |
| Masalah | Frequent bugs, slow releases, and verse highlighting that had to line up exactly with scanned Mushaf pages on every screen size. | Bug yang sering muncul, rilis yang lambat, dan highlight ayat yang harus pas persis dengan hasil scan halaman Mushaf di semua ukuran layar. |
| 1 | Planned and made the architecture changes that removed most of the recurring bugs | Merencanakan dan mengerjakan perubahan arsitektur yang menghilangkan sebagian besar bug berulang |
| 2 | Built verse highlighting that maps each verse's coordinates from the original page image to the device's scaled image | Membangun highlight ayat yang memetakan koordinat setiap ayat dari gambar halaman asli ke gambar yang sudah diskalakan di perangkat |
| 3 | Built prayer-time scheduling on WorkManager and AlarmManager, designed to stay light on battery | Membangun penjadwalan waktu salat dengan WorkManager dan AlarmManager, dirancang supaya hemat baterai |
| Hasil | 99% fewer bugs in 3 months · 200K monthly active users within a year | Bug turun 99% dalam 3 bulan · 200 ribu pengguna aktif bulanan dalam setahun |
| Link | Quran Belajar Indonesia on Google Play | Quran Belajar Indonesia di Google Play |
| Alt gambar | Quran Belajar Indonesia on two phones: … | Quran Belajar Indonesia di dua ponsel: layar beranda dengan jadwal salat, dan surah Al-Fatihah dengan terjemahan di bawah setiap ayat. |

### PSC 119 dan Buku Dokter

| | EN | ID |
|---|---|---|
| Judul | PSC 119 and Buku Dokter | PSC 119 dan Buku Dokter |
| Konteks | Emergency dispatch and healthcare apps | Aplikasi layanan gawat darurat dan kesehatan |
| Periode | February 2019 to March 2020 | Februari 2019 sampai Maret 2020 |
| Masalah | Two healthcare apps to build from nothing, one of them guiding ambulance drivers to patients in real time. | Dua aplikasi kesehatan yang dibangun dari nol, salah satunya memandu sopir ambulans ke lokasi pasien secara real time. |
| 1 | Built both apps from scratch on a multi-module structure with Koin | Membangun kedua aplikasi dari nol dengan struktur multi-module dan Koin |
| 2 | Integrated Mapbox routing for live ambulance navigation in PSC 119 | Mengintegrasikan routing Mapbox untuk navigasi ambulans secara langsung di PSC 119 |
| 3 | Migrated older Java codebases at the company to Kotlin | Memigrasikan codebase Java yang lebih lama di perusahaan ke Kotlin |
| Hasil | PSC 119 launched · Java to Kotlin migration | PSC 119 diluncurkan · Migrasi Java ke Kotlin |

## Lab

| | EN | ID |
|---|---|---|
| Judul | Things I build on my own time | Yang saya bangun di waktu luang |
| Intro | Two Kotlin Multiplatform apps I built and still maintain, and two browser demos of problems I solved at work. | Dua aplikasi Kotlin Multiplatform yang saya bangun dan masih saya rawat, plus dua demo di browser untuk masalah yang pernah saya selesaikan di tempat kerja. |
| Robithoh | An offline worship companion for the TQN Suryalaya community. Kotlin and Compose Multiplatform, the 604-page Kemenag RI Mushaf, prayer times, a Qibla compass and 8 home-screen widgets built with Jetpack Glance. No ads. | Aplikasi pendamping ibadah offline untuk jamaah TQN Suryalaya. Dibuat dengan Kotlin dan Compose Multiplatform, berisi Mushaf Kemenag RI 604 halaman, jadwal salat, kompas kiblat, dan 8 widget layar utama yang dibuat dengan Jetpack Glance. Tanpa iklan. |
| Talangraga | A shared ledger for a group Umrah savings program, replacing a hand-kept book. Shared Kotlin logic, Compose Multiplatform UI, SQLDelight for offline data, a FastAPI backend. | Buku kas bersama untuk program tabungan umrah berkelompok, menggantikan pencatatan manual di buku. Logic Kotlin bersama, UI Compose Multiplatform, SQLDelight untuk data offline, dan backend FastAPI. |
| Link | Source on GitHub | Source code di GitHub |
| Demo | Two simulations running in the browser on Kotlin/Wasm: a smart pod controller that publishes MQTT messages for the door and lights, and the verse-highlighting math from Quran Belajar Indonesia, with a slider for device scale. No real broker or device is involved. The download is about 13 MB. | Dua simulasi yang berjalan di browser dengan Kotlin/Wasm: pengendali smart pod yang mengirim pesan MQTT untuk pintu dan lampu, serta perhitungan highlight ayat dari Quran Belajar Indonesia dengan slider untuk skala perangkat. Tidak ada broker atau perangkat sungguhan yang terlibat. Ukuran unduhannya sekitar 13 MB. |
| Link demo | Pod controller demo · Verse highlighting demo | Demo pengendali pod · Demo highlight ayat |

Catatan: halaman demo Compose-nya sendiri (label "Simulated in the browser…") tetap berbahasa Inggris, karena teks itu ada di dalam build Wasm. Kalau mau diterjemahkan juga, perlu build ulang di repo lama.

## Cara memulai proyek

| | EN | ID |
|---|---|---|
| Judul | How a project starts | Bagaimana proyek dimulai |
| 1 | **We talk about the app.** On a call or over WhatsApp. You tell me what's breaking or what you want to ship, and I ask about the team and the codebase. | **Kita ngobrol soal aplikasinya.** Lewat call atau WhatsApp. Anda cerita apa yang bermasalah atau apa yang ingin dirilis, lalu saya bertanya soal tim dan codebase-nya. |
| 2 | **I read the code.** With read access to the repository, I write up what I'd change first, what I'd leave alone, and roughly how long each part takes. | **Saya membaca kodenya.** Dengan akses baca ke repository, saya menuliskan apa yang akan saya ubah duluan, apa yang saya biarkan, dan perkiraan waktu untuk setiap bagian. |
| 3 | **We agree on scope.** A fixed piece of work, like one module moved to KMP, or a set number of days per week for lead work. | **Kita sepakati ruang lingkupnya.** Bisa berupa pekerjaan dengan batas yang jelas, misalnya satu module dipindah ke KMP, atau sejumlah hari tetap per minggu untuk pekerjaan lead. |
| 4 | **I work inside your team.** Your repository, your pull request reviews, your standups if you want me there. Everything I build is documented for the people who stay. | **Saya bekerja di dalam tim Anda.** Di repository Anda, lewat review pull request Anda, dan ikut standup kalau Anda mau. Semua yang saya bangun didokumentasikan untuk tim yang akan melanjutkannya. |

## Tentang

| | EN | ID |
|---|---|---|
| Judul | About me | Tentang saya |
| P1 | I'm Iqbal Fauzi, an Android engineer in Bandung. I started in 2018 on an internal HR app at Kinest, then built healthcare and emergency apps at Jasamedika. Since March 2020 I've worked at Bobobox, where I'm now a Senior Android Engineer. | Saya Iqbal Fauzi, Android engineer di Bandung. Saya mulai pada 2018 dengan aplikasi HR internal di Kinest, lalu membangun aplikasi kesehatan dan gawat darurat di Jasamedika. Sejak Maret 2020 saya bekerja di Bobobox, sekarang sebagai Senior Android Engineer. |
| P2 | From 2021 to 2023 I also consulted part-time for Al Qosbah on Quran Belajar Indonesia. | Dari 2021 sampai 2023 saya juga menjadi konsultan paruh waktu untuk Al Qosbah di Quran Belajar Indonesia. |
| P3 | I studied Informatics Engineering at Universitas Siliwangi in Tasikmalaya. | Saya kuliah Teknik Informatika di Universitas Siliwangi, Tasikmalaya. |
| Label | What I work with | Yang saya pakai sehari-hari |
| Stack | Swift (working level) | Swift (level kerja) |
| Alt foto | Iqbal Fauzi at a desk, with a laptop and a monitor in the background. | Iqbal Fauzi di meja kerja, dengan laptop dan monitor di belakangnya. |

## FAQ

| | EN | ID |
|---|---|---|
| Judul | Before you hire me | Sebelum Anda merekrut saya |
| Q1 | Do we have to rewrite the app to use Kotlin Multiplatform? | Apakah aplikasinya harus ditulis ulang untuk memakai Kotlin Multiplatform? |
| A1 | No. KMP lets you move one module at a time. The Android app keeps shipping while the shared code grows underneath it. The first module is usually networking or data storage, because it has no UI and is easy to test from both platforms. | Tidak. Dengan KMP, Anda bisa memindahkan satu module demi satu module. Aplikasi Android tetap rilis sementara shared code-nya bertambah di bawahnya. Module pertama biasanya networking atau penyimpanan data, karena tidak punya UI dan mudah dites dari kedua platform. |
| Q2 | Our iOS engineers write Swift. Do they have to learn Kotlin? | Engineer iOS kami menulis Swift. Apakah mereka harus belajar Kotlin? |
| A2 | Not much. They call the shared code from Swift as a normal framework and keep building the UI in SwiftUI or UIKit. Someone on the iOS side should be able to read Kotlin for code review, and I help with that while I'm on the project. | Tidak banyak. Mereka memanggil shared code dari Swift seperti framework biasa, dan tetap membangun UI dengan SwiftUI atau UIKit. Sebaiknya ada satu orang di tim iOS yang bisa membaca Kotlin untuk code review, dan saya bantu soal itu selama proyek berjalan. |
| Q3 | Can we work in Bahasa Indonesia? | Bisa kerja dalam bahasa Indonesia? |
| A3 | Yes. Calls, written plans and review comments can be in Indonesian or English, whichever your team uses. | Bisa. Call, rencana tertulis, dan komentar review bisa dalam bahasa Indonesia atau Inggris, sesuai yang dipakai tim Anda. |
| Q4 | Will you sign an NDA? | Apakah Anda bersedia menandatangani NDA? |
| A4 | Yes. I sign your NDA before I see any code, and I don't name clients on this site without permission. | Ya. Saya menandatangani NDA Anda sebelum melihat kode apa pun, dan saya tidak menyebut nama klien di situs ini tanpa izin. |
| Q5 | What happens to my answers in the readiness check? | Jawaban saya di cek kesiapan disimpan ke mana? |
| A5 | Nothing leaves your browser. The scores are calculated on this page. The message it writes goes to my WhatsApp or email only if you press send. | Tidak ada yang keluar dari browser Anda. Skornya dihitung di halaman ini. Pesan yang dibuatnya baru terkirim ke WhatsApp atau email saya kalau Anda menekan tombol kirim. |

Catatan Q3: di versi Indonesia pertanyaan ini agak janggal, karena pembacanya sudah membaca dalam bahasa Indonesia. Usulku: Q3 hanya tampil di versi Inggris, dan di versi ID diganti dengan pertanyaan berikut (jawabannya diambil dari fakta yang sudah ada di situs):
- **Q:** Bisa kerja remote? **A:** Bisa. Saya di Bandung (GMT+7) dan terbiasa bekerja lewat repository, pull request, dan chat tim. → **Perlu konfirmasimu**, karena kalimat "terbiasa remote" belum pernah kamu sebut. Kalau nggak yakin, Q3 di versi ID dihapus saja.

## Kontak dan footer

| | EN | ID |
|---|---|---|
| Judul | Tell me what's breaking, or what you want to ship. | Ceritakan apa yang bermasalah, atau apa yang ingin Anda rilis. |
| Teks | WhatsApp is the fastest way to reach me, and email works too. I'm in Bandung, GMT+7. | Cara tercepat menghubungi saya lewat WhatsApp, tapi email juga bisa. Saya di Bandung, GMT+7. |
| Tombol | Message me on WhatsApp · Email work.iqbalfauzi@gmail.com · Book a call | Chat saya di WhatsApp · Email work.iqbalfauzi@gmail.com · Jadwalkan call |
| Subjek email | Mobile project / Hi Iqbal, | Proyek mobile / Halo Iqbal, |
| Footer | © 2026 Iqbal Fauzi. Built with Astro, no tracking. | © 2026 Iqbal Fauzi. Dibuat dengan Astro, tanpa tracking. |
| Link | Back to top | Kembali ke atas |

## Cek kesiapan (readiness check)

| | EN | ID |
|---|---|---|
| Judul | Readiness check | Cek kesiapan |
| Intro | Six questions about your app and team. You get two scores, the service I'd suggest, and a message you can send me with your answers already in it. | Enam pertanyaan tentang aplikasi dan tim Anda. Anda akan mendapat dua skor, layanan yang saya sarankan, dan pesan berisi jawaban Anda yang siap dikirim ke saya. |
| Privasi | Calculated in your browser. Nothing is stored or sent until you press send. | Dihitung di browser Anda. Tidak ada yang disimpan atau dikirim sebelum Anda menekan tombol kirim. |
| Submit | Show my result | Lihat hasil saya |
| Reset | Start over | Ulangi dari awal |
| Belum lengkap | Answer N more question(s) to see your result. | Jawab N pertanyaan lagi untuk melihat hasilnya. |
| Error per soal | Pick one answer for this question. | Pilih satu jawaban untuk pertanyaan ini. |
| Skor | KMP fit · AI maturity | Kecocokan KMP · Kematangan AI |
| Noscript | The readiness check needs JavaScript. You can send me the same information on WhatsApp instead. | Cek kesiapan membutuhkan JavaScript. Anda bisa mengirim informasi yang sama lewat WhatsApp. |
| Pesan | Your message. Edit it before you send. | Pesan Anda. Silakan ubah sebelum dikirim. |
| Tombol | Send on WhatsApp · Send by email | Kirim lewat WhatsApp · Kirim lewat email |
| Judul hasil | I'd start with … | Saya akan mulai dengan … |

### Pertanyaan

| | EN | ID |
|---|---|---|
| 1 | Which apps do you ship today? | Aplikasi apa saja yang sudah Anda rilis? |
| | Android only, iOS is planned · Android and a separate native iOS app · Flutter or React Native · No app yet | Baru Android, iOS direncanakan · Android dan aplikasi iOS native terpisah · Flutter atau React Native · Belum punya aplikasi |
| 2 | What's the Android code written in? | Kode Android-nya ditulis dengan apa? |
| | Kotlin, split into modules · Kotlin, mostly one module · A mix of Kotlin and Java · Mostly Java | Kotlin, sudah dipecah ke beberapa module · Kotlin, sebagian besar satu module · Campuran Kotlin dan Java · Sebagian besar Java |
| 3 | How is business logic separated from the UI? | Bagaimana business logic dipisahkan dari UI? |
| | Repositories or use cases, away from Android classes · Mostly in ViewModels · Inside Activities and Fragments · Not sure | Di repository atau use case, terpisah dari class Android · Sebagian besar di ViewModel · Di dalam Activity dan Fragment · Kurang tahu |
| 4 | Who works on the mobile apps? | Siapa yang mengerjakan aplikasi mobile-nya? |
| | One or two engineers · A small team without a senior lead · A team with a senior lead · An outside agency | Satu atau dua engineer · Tim kecil tanpa senior lead · Tim dengan senior lead · Agensi dari luar |
| 5 | How does your team use AI coding tools? | Bagaimana tim Anda memakai AI untuk coding? |
| | We don't use them · Some people use them, each in their own way · We share rules or prompts across the team · Shared rules, MCP servers, checks in CI | Belum dipakai · Sebagian orang memakainya, dengan cara masing-masing · Ada aturan atau prompt bersama di tim · Aturan bersama, MCP server, dan pengecekan di CI |
| 6 | What would you fix first? | Apa yang paling ingin Anda bereskan duluan? |
| | Shipping iOS without building every feature twice · Crashes and bugs in the Android app · Slow delivery and inconsistent code · Nobody senior to make mobile decisions | Merilis iOS tanpa membuat setiap fitur dua kali · Crash dan bug di aplikasi Android · Delivery lambat dan kode tidak konsisten · Tidak ada orang senior untuk keputusan mobile |

### Label skor

| | EN | ID |
|---|---|---|
| KMP ≥70 | Good fit for KMP now | Sudah cocok untuk KMP |
| KMP 40–69 | Workable after some cleanup | Bisa, setelah sedikit dirapikan |
| KMP <40 | Fix the foundations first | Benahi fondasinya dulu |
| AI ≥70 | Team-wide and checked | Sudah menyeluruh dan terkontrol |
| AI 40–69 | Some shared habits | Sebagian kebiasaan sudah sama |
| AI <40 | Individual and ad hoc | Masih per orang dan seadanya |

### Alasan rekomendasi

| | EN | ID |
|---|---|---|
| Flutter/RN | You already share code with Flutter or React Native, so moving to KMP is a bigger decision than this check can make. A few weeks of lead work is the safer way to decide. | Anda sudah berbagi kode lewat Flutter atau React Native, jadi pindah ke KMP adalah keputusan yang lebih besar dari yang bisa dijawab cek ini. Beberapa minggu kerja sebagai lead adalah cara yang lebih aman untuk memutuskannya. |
| Belum ada app | Without an app yet, the first need is someone to make the early architecture calls, not a migration. | Karena aplikasinya belum ada, yang dibutuhkan pertama adalah orang yang mengambil keputusan arsitektur awal, bukan migrasi. |
| iOS + legacy | You want iOS, but logic that lives in Activities or Java has to move into Kotlin classes before it can be shared. That cleanup comes first, and it pays off on Android straight away. | Anda ingin merilis iOS, tapi logic yang masih ada di Activity atau Java harus dipindah ke class Kotlin dulu sebelum bisa dibagi. Perapian itu dikerjakan duluan, dan manfaatnya langsung terasa di Android. |
| iOS siap | Your Android code is in a state where business logic can move into shared Kotlin module by module, and the iOS app calls it from Swift. | Kode Android Anda sudah siap untuk memindahkan business logic ke shared Kotlin satu module demi satu module, lalu aplikasi iOS memanggilnya dari Swift. |
| Stabilitas | Crashes and recurring bugs usually come from tangled modules. Splitting them and adding crash monitoring and Maestro tests is where I'd start. | Crash dan bug berulang biasanya berasal dari module yang saling kusut. Saya akan mulai dengan memecah module-nya, menambah pemantauan crash, dan menulis test Maestro. |
| Speed + AI rendah | Your team uses AI tools without shared rules. Shared context files, MCP servers and a contract-first flow make the output consistent enough to review quickly. | Tim Anda memakai AI tanpa aturan bersama. File konteks bersama, MCP server, dan alur contract-first membuat hasilnya cukup konsisten untuk direview dengan cepat. |
| Speed + AI ok | Your team already uses AI tools with some structure, so the slowdown is more likely in the codebase itself. | Tim Anda sudah memakai AI dengan cukup terstruktur, jadi lambatnya lebih mungkin berasal dari codebase-nya sendiri. |
| Lead | You told me the gap is senior judgment. Part-time lead work covers architecture decisions, reviews and mentoring without a full-time hire. | Anda bilang yang kurang adalah penilaian dari orang senior. Lead paruh waktu menangani keputusan arsitektur, review, dan mentoring tanpa harus merekrut karyawan penuh waktu. |
| Tanpa lead | Your team has no senior mobile lead, so I'd add some review and mentoring time to whatever we start with. | Tim Anda belum punya senior mobile lead, jadi saya akan menambahkan waktu untuk review dan mentoring di pekerjaan apa pun yang kita mulai. |
| KMP tinggi | Your KMP fit is N/100, so sharing code between the two apps is worth a conversation afterwards. | Kecocokan KMP Anda N/100, jadi berbagi kode antara kedua aplikasi layak dibahas setelahnya. |
| AI rendah | AI maturity is N/100. A shared setup for AI tools is a small, separate piece of work when you're ready. | Kematangan AI Anda N/100. Setup AI bersama adalah pekerjaan kecil dan terpisah, kapan pun Anda siap. |

### Pesan yang dikirim (versi ID)

```
Halo Iqbal, saya sudah mencoba cek kesiapan di situs Anda.

Kecocokan KMP: 83/100. Kematangan AI: 0/100.
Saran untuk mulai: Migrasi ke Kotlin Multiplatform.

Jawaban saya:
- Aplikasi apa saja yang sudah Anda rilis? Android dan aplikasi iOS native terpisah
- …

Tentang aplikasi dan tim kami: 
```

---

## Yang berubah selain teks

- `/` jadi versi Indonesia (`<html lang="id">`), `/en/` jadi versi Inggris.
- Ada tombol **ID | EN** kecil di header, yang membawa ke halaman yang sama di bahasa lain.
- Pengunjung pertama kali dengan browser berbahasa non-Indonesia akan melihat satu baris kecil di atas halaman, tanpa popup dan tanpa redirect otomatis: "This page is also available in English →". Kalau ditutup, nggak muncul lagi. **Ini opsional**, bilang kalau nggak mau.
- Meta tag `hreflang` supaya Google menampilkan versi yang tepat ke tiap orang.
- og.png dibuat dua: versi ID dengan headline Indonesia dan versi EN.
- JSON-LD (FAQ dan deskripsi layanan) ikut bahasa halaman.
