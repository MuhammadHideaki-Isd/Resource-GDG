# 07 — Struktur File Proyek ReSource

**Proyek:** ReSource — Material Readiness & B2B Resource Matching Platform
**Framework:** Next.js App Router
**Bahasa:** TypeScript
**Tujuan dokumen:** Menentukan struktur direktori, tanggung jawab file, dan pemisahan logika aplikasi agar implementasi ReSource konsisten dengan PRD.

---

## 1. Prinsip Arsitektur

ReSource menggunakan Next.js App Router dengan pemisahan tanggung jawab berikut:

- `app/`: routing, layout, halaman, dan API Route Handlers.
- `components/`: komponen UI yang dapat digunakan kembali.
- `features/`: aturan bisnis dan layanan berdasarkan fitur.
- `lib/`: utilitas, konfigurasi, dan sumber data.
- `types/`: kontrak tipe TypeScript bersama.

Prinsip implementasi:

1. Jangan menaruh seluruh aplikasi dalam satu file `page.tsx`.
2. Jangan menempatkan logika matching dan perhitungan ekonomi di komponen visual.
3. Gunakan satu sumber data yang konsisten.
4. Bedakan data simulasi dengan transaksi nyata.
5. Jangan membuat file kosong hanya untuk melengkapi struktur.
6. Implementasikan fitur berdasarkan prioritas MVP, bukan berdasarkan banyaknya folder.

Struktur berikut merupakan target arsitektur. File opsional hanya dibuat ketika dibutuhkan.

## 2. Struktur Folder

```text
resource/
├── public/
│   ├── images/
│   └── icons/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── resources/
│   │   │   ├── page.tsx
│   │   │   └── new/
│   │   │       └── page.tsx
│   │   ├── requirements/
│   │   │   └── page.tsx
│   │   ├── matches/
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   └── api/
│   │       ├── resources/
│   │       │   └── route.ts
│   │       ├── requirements/
│   │       │   └── route.ts
│   │       ├── match/
│   │       │   └── route.ts
│   │       └── matches/
│   │           └── [id]/
│   │               └── confirm/
│   │                   └── route.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── app-header.tsx
│   │   │   └── app-sidebar.tsx
│   │   ├── resources/
│   │   │   ├── resource-card.tsx
│   │   │   ├── resource-form.tsx
│   │   │   ├── readiness-checklist.tsx
│   │   │   └── evidence-status.tsx
│   │   ├── matching/
│   │   │   ├── match-card.tsx
│   │   │   └── match-reasons.tsx
│   │   └── dashboard/
│   │       └── impact-summary.tsx
│   ├── features/
│   │   ├── resources/
│   │   │   ├── resource.schema.ts
│   │   │   ├── resource.service.ts
│   │   │   └── resource.repository.ts
│   │   ├── requirements/
│   │   │   ├── requirement.schema.ts
│   │   │   ├── requirement.service.ts
│   │   │   └── requirement.repository.ts
│   │   ├── matching/
│   │   │   ├── matching.service.ts
│   │   │   ├── scoring.ts
│   │   │   └── value-calculator.ts
│   │   ├── transactions/
│   │   │   └── transaction.service.ts
│   │   └── dashboard/
│   │       └── dashboard.service.ts
│   ├── lib/
│   │   ├── data/
│   │   │   └── demo-data.ts
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   └── server.ts
│   │   └── utils.ts
│   └── types/
│       ├── resource.ts
│       ├── requirement.ts
│       ├── matching.ts
│       └── transaction.ts
├── .env.example
├── package.json
├── tsconfig.json
└── README.md
```

**Catatan:** Jika proyek yang sudah dibuat menggunakan `app/` di root tanpa folder `src/`, pertahankan struktur yang sudah ada. Jangan memindahkan folder hanya demi mengikuti diagram ini.

## 3. Tanggung Jawab Direktori

| Direktori         | Fungsi                                            |
| ----------------- | ------------------------------------------------- |
| `src/app/`        | Menentukan halaman, layout, dan endpoint API.     |
| `src/components/` | Menampilkan UI yang digunakan ulang.              |
| `src/features/`   | Menjalankan aturan bisnis dan use case.           |
| `src/lib/`        | Menyediakan utilitas, konfigurasi, dan data demo. |
| `src/types/`      | Menyimpan tipe data bersama.                      |
| `public/`         | Menyimpan aset statis yang digunakan UI.          |

### 3.1 Direktori `app/`

- `layout.tsx`: layout global dan metadata.
- `page.tsx`: halaman awal.
- `resources/page.tsx`: katalog material.
- `resources/new/page.tsx`: formulir pemasok.
- `requirements/page.tsx`: formulir kebutuhan buyer.
- `matches/page.tsx`: daftar kandidat matching.
- `dashboard/page.tsx`: ringkasan aktivitas dan metrik.

Gunakan Server Components secara default. Tambahkan `"use client"` hanya pada komponen yang memerlukan interaksi browser, seperti state form atau filter interaktif.

### 3.2 Direktori `components/`

Komponen harus berfokus pada penyajian UI dan interaksi pengguna.

- `resource-card.tsx`: ringkasan material.
- `resource-form.tsx`: input material.
- `readiness-checklist.tsx`: informasi yang tersedia dan belum tersedia.
- `evidence-status.tsx`: status bukti informasi.
- `match-card.tsx`: kandidat material yang cocok.
- `match-reasons.tsx`: alasan dan faktor kecocokan.
- `impact-summary.tsx`: ringkasan metrik dashboard.

Komponen tidak boleh menjadi sumber utama perhitungan skor matching, biaya layanan, atau penghematan bersih.

### 3.3 Direktori `features/`

Direktori ini berisi logika aplikasi yang tidak bergantung pada presentasi UI.

- `resources/`: validasi, pengelolaan, dan penyimpanan listing.
- `requirements/`: validasi dan pengelolaan kebutuhan buyer.
- `matching/`: pencarian kandidat, skor, alasan kecocokan, dan kalkulasi ekonomi.
- `transactions/`: validasi konfirmasi transaksi.
- `dashboard/`: agregasi data untuk ringkasan aktivitas.

### 3.4 Direktori `lib/`

- `data/demo-data.ts`: satu sumber data simulasi.
- `supabase/client.ts`: koneksi Supabase untuk penggunaan sisi klien jika diperlukan.
- `supabase/server.ts`: koneksi Supabase untuk penggunaan sisi server jika diperlukan.
- `utils.ts`: utilitas umum yang digunakan lintas fitur.

File Supabase tidak wajib dibuat jika MVP masih menggunakan mock data.

## 4. Kontrak Tipe Data

Semua bagian aplikasi harus menggunakan bentuk data yang konsisten.

### 4.1 Resource

```ts
// src/types/resource.ts

export type EvidenceStatus = "reported" | "document_available" | "unknown";

export type ResourceStatus = "draft" | "published" | "unavailable";

export interface Resource {
  id: string;
  providerId: string;
  name: string;
  category: string;
  description?: string;
  quantityKg: number;
  location: string;
  availableFrom: string;
  indicativePricePerKg: number | null;

  conditionStatus: EvidenceStatus;
  qualityStatus: EvidenceStatus;
  documentStatus: EvidenceStatus;

  status: ResourceStatus;
  isDemo: boolean;
  createdAt: string;
}
```

### 4.2 Requirement

```ts
// src/types/requirement.ts

export interface BuyerRequirement {
  id: string;
  buyerId: string;
  materialCategory: string;
  quantityNeededKg: number;
  destination: string;
  neededBy: string | null;
  requiredSpecifications: string[];
  isDemo: boolean;
  createdAt: string;
}
```

### 4.3 Matching

```ts
// src/types/matching.ts

export interface MatchFactor {
  key: string;
  label: string;
  status: "match" | "partial" | "unknown" | "mismatch";
  explanation: string;
}

export interface MatchResult {
  id: string;
  resourceId: string;
  requirementId: string;
  score: number | null;
  factors: MatchFactor[];
  missingInformation: string[];
  estimatedQuantityKg: number;
  estimatedTransactionValue: number | null;
  status: "potential_match" | "needs_review" | "confirmed" | "rejected";
}
```

### 4.4 Transaction

```ts
// src/types/transaction.ts

export type TransactionStatus =
  "pending" | "confirmed" | "completed" | "cancelled";

export interface Transaction {
  id: string;
  matchId: string;
  quantityKg: number;
  pricePerKg: number;
  transactionValue: number;
  platformFee: number | null;
  status: TransactionStatus;
  confirmedAt: string | null;
  completedAt: string | null;
  isDemo: boolean;
}
```

Tipe tersebut adalah model aplikasi, bukan SQL schema final. Jika database menggunakan nama kolom `snake_case`, repository bertanggung jawab memetakan data ke tipe TypeScript yang menggunakan `camelCase`.

Nilai yang belum diketahui harus direpresentasikan secara eksplisit. Jangan mengisi data yang hilang dengan angka tebakan.

## 5. Alur Data

Alur utama:

```text
Halaman Next.js
      ↓
Komponen UI
      ↓
Feature Service
      ↓
Repository
      ↓
Mock Data atau Supabase
      ↓
Hasil dikembalikan ke UI
```

### 5.1 Pemasok membuat listing

1. Pemasok membuka halaman `/resources/new`.
2. `ResourceForm` mengumpulkan input.
3. Input divalidasi.
4. `resource.service.ts` menjalankan use case pembuatan resource.
5. `resource.repository.ts` menyimpan data ke sumber data aktif.
6. Katalog `/resources` menampilkan listing terbaru.

### 5.2 Buyer mencari material

1. Buyer memasukkan kebutuhan.
2. Requirement divalidasi dan disimpan.
3. `matching.service.ts` mengambil requirement dan kandidat resource.
4. `scoring.ts` menghitung faktor kecocokan berdasarkan aturan yang ditentukan.
5. Hasil menyertakan alasan kecocokan dan informasi yang belum diketahui.
6. `value-calculator.ts` menghitung estimasi nilai secara terpisah dari skor matching.
7. Halaman `/matches` menampilkan hasil.

### 5.3 Konfirmasi transaksi

1. Pengguna memilih kandidat.
2. Sistem memeriksa jumlah dan harga yang disepakati.
3. `transaction.service.ts` memvalidasi konfirmasi.
4. Status transaksi diperbarui.
5. Dashboard membaca data berdasarkan status transaksi.

Kecocokan yang direkomendasikan tidak boleh otomatis dianggap sebagai transaksi berhasil.

## 6. Aturan Matching

Matching MVP harus deterministik dan dapat dijelaskan.

Faktor yang dapat digunakan:

- kategori material;
- jumlah tersedia dibandingkan kebutuhan;
- tanggal ketersediaan;
- lokasi, jika data lokasi memadai;
- spesifikasi material yang relevan.

Ketentuan:

1. Kandidat harus melewati filter dasar sebelum diberi rekomendasi.
2. Jika jumlah material tidak mencukupi, tampilkan jumlah yang kurang.
3. Jika data suatu faktor tidak tersedia, tandai sebagai `unknown`.
4. Jangan memperlakukan data yang tidak diketahui sebagai kecocokan penuh.
5. Tampilkan alasan mengapa kandidat direkomendasikan.
6. Skor matching bukan probabilitas keberhasilan transaksi dan bukan jaminan kualitas material.

## 7. Perhitungan Nilai Ekonomi

File `value-calculator.ts` harus memisahkan metrik berikut:

- **Nilai transaksi indikatif:** kuantitas × harga per satuan.
- **Biaya layanan:** nilai transaksi × tarif layanan yang dikonfigurasi.
- **Selisih harga kotor:** nilai berdasarkan harga pembanding dikurangi nilai berdasarkan harga material.
- **Penghematan bersih:** hanya dapat dihitung jika harga pembanding relevan dan biaya tambahan utama diketahui.

Contoh simulasi:

- Kuantitas: 300 kg.
- Harga material: Rp500/kg.
- Nilai transaksi indikatif: Rp150.000.
- Harga pembanding simulasi: Rp600/kg.
- Selisih harga kotor: Rp30.000.
- Asumsi biaya layanan 5%: Rp7.500.

Selisih Rp30.000 tidak boleh disebut penghematan bersih sebelum biaya transportasi, penanganan, pengujian, dan biaya relevan lainnya diperhitungkan.

Semua nilai simulasi harus diberi label.

## 8. API Route Handlers

Jika aplikasi memerlukan API, gunakan kontrak berikut:

| Route                            | Fungsi                      |
| -------------------------------- | --------------------------- |
| `GET /api/resources`             | Mengambil katalog resource. |
| `POST /api/resources`            | Membuat resource.           |
| `POST /api/requirements`         | Membuat kebutuhan buyer.    |
| `POST /api/match`                | Menjalankan matching.       |
| `POST /api/matches/[id]/confirm` | Mengonfirmasi kesepakatan.  |

Setiap endpoint yang dibuat harus memiliki validasi input dan penanganan error yang jelas. Tambahkan pemeriksaan otorisasi sebelum menangani data bisnis nyata.

Route Handlers ini opsional. Jangan membuat endpoint yang tidak digunakan hanya untuk melengkapi struktur folder.

## 9. State Management

Mulai dengan state lokal React jika data hanya digunakan pada satu halaman atau komponen.

Contoh:

| State               | Lokasi yang disarankan               |
| ------------------- | ------------------------------------ |
| Input form resource | `ResourceForm`                       |
| Status submit form  | Form terkait                         |
| Filter katalog      | Halaman katalog                      |
| Hasil matching      | Halaman matches atau feature terkait |
| Status konfirmasi   | Service transaksi dan sumber data    |
| Metrik dashboard    | `dashboard.service.ts`               |

Gunakan Context atau library state global hanya jika ada kebutuhan nyata untuk membagikan state lintas halaman.

State React lokal tidak otomatis bertahan ketika halaman dimuat ulang. Tentukan satu strategi penyimpanan yang konsisten untuk demo.

## 10. Mock Data dan Supabase

### Mock data

Untuk MVP cepat, gunakan `demo-data.ts` sebagai sumber data simulasi.

Pastikan:

- seluruh halaman membaca sumber data yang sama;
- data demo ditandai dengan `isDemo`;
- perubahan data ditangani secara konsisten;
- pengguna tidak diberi kesan bahwa data simulasi merupakan transaksi nyata.

### Supabase

Jika Supabase digunakan:

- lakukan operasi sensitif pada sisi server;
- jangan mengekspos secret key ke browser;
- gunakan autentikasi dan otorisasi sebelum menyimpan data bisnis nyata;
- konfigurasi Row Level Security (RLS);
- validasi input di server.

Contoh `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Nilai aktual disimpan di `.env.local` dan tidak boleh dimasukkan ke Git. Variabel Supabase tidak diperlukan jika proyek hanya menggunakan mock data.

## 11. Urutan Implementasi MVP

Untuk prototipe awal, ikuti urutan ini:

1. Pastikan aplikasi Next.js dapat dijalankan.
2. Buat layout, halaman awal, dan navigasi.
3. Buat tipe data dan sumber mock data.
4. Buat katalog resource.
5. Buat form resource dan tampilkan hasilnya di katalog.
6. Buat form kebutuhan buyer.
7. Implementasikan matching dan alasan kecocokan.
8. Implementasikan estimasi nilai ekonomi.
9. Buat konfirmasi transaksi simulasi.
10. Tampilkan dashboard yang memisahkan data demo dan transaksi terkonfirmasi.
11. Uji alur lengkap dari pembuatan resource hingga dashboard.

Prioritaskan satu alur yang benar-benar berfungsi daripada banyak halaman yang hanya tampak selesai.

## 12. Checklist Implementasi

- [ ] Aplikasi Next.js dapat dijalankan.
- [ ] Navigasi utama berfungsi.
- [ ] Pemasok dapat membuat listing.
- [ ] Listing dapat dilihat kembali sesuai strategi penyimpanan.
- [ ] Form menampilkan validasi input.
- [ ] Buyer dapat membuat requirement.
- [ ] Matching menampilkan alasan dan informasi yang belum diketahui.
- [ ] Kekurangan jumlah material ditampilkan dengan benar.
- [ ] Nilai transaksi dan biaya dihitung terpisah.
- [ ] Data simulasi diberi label.
- [ ] Dashboard tidak menganggap listing sebagai transaksi selesai.
- [ ] Tombol utama memiliki aksi nyata.
- [ ] Tidak ada secret key di kode klien.
- [ ] Tidak ada file kosong atau endpoint yang tidak digunakan.
- [ ] Alur utama bebas dari error runtime.

## 13. Instruksi untuk AI Code Generator

Gunakan instruksi berikut saat membangun ReSource:

> Bangun ReSource berdasarkan PRD utama dan dokumen `07structurefile.md`. Gunakan Next.js App Router dan TypeScript. Periksa struktur proyek yang sudah ada sebelum membuat atau memindahkan file.
>
> Pisahkan routing di `app`, komponen UI di `components`, aturan bisnis di `features`, utilitas dan sumber data di `lib`, serta kontrak data bersama di `types`.
>
> Implementasikan alur MVP secara end-to-end: pemasok membuat resource, katalog menampilkan listing, buyer membuat requirement, matching menampilkan kandidat beserta alasan dan informasi yang belum diketahui, kalkulasi nilai ekonomi, konfirmasi transaksi simulasi, dan dashboard.
>
> Jika Supabase belum disiapkan, gunakan satu sumber mock data yang konsisten. Jangan mencampur mock data dengan database nyata. Jangan mengklaim readiness sebagai verifikasi kualitas, jangan mengklaim simulasi sebagai transaksi nyata, dan jangan menyebut selisih harga kotor sebagai penghematan bersih.
>
> Jangan membuat file kosong, endpoint yang tidak digunakan, atau dependensi yang tidak diperlukan. Pertahankan konfigurasi proyek yang sudah ada. Setelah implementasi, laporkan file yang dibuat, fitur yang berfungsi, data yang masih berupa simulasi, dan pekerjaan yang belum selesai.

## 14. Hubungan dengan Dokumen Proyek

| Dokumen                                           | Fungsi                                                                          |
| ------------------------------------------------- | ------------------------------------------------------------------------------- |
| `01_ReSource_PRD_Lengkap_Revisi_NextJS.md`        | Kebutuhan produk, pengguna, ruang lingkup, dan kriteria keberhasilan.           |
| `02_DATABASE_SCHEMA_DAN_DATA_ReSource.md`         | Struktur database, relasi, constraint, dan data awal jika digunakan.            |
| `03_DATA_FLOW_STATE_MANAGEMENT_KONTRAK_FUNGSI.md` | Alur data, state management, dan kontrak fungsi jika digunakan.                 |
| `07structurefile.md`                              | Struktur file, tanggung jawab direktori, kontrak tipe, dan urutan implementasi. |

Jika ada konflik antar dokumen, jangan menebak diam-diam. Catat konflik dan selaraskan kontrak produk, data, serta fungsi sebelum mengimplementasikan bagian yang bertentangan.
