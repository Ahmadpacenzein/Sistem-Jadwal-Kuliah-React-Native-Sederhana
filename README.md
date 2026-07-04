# Sistem Jadwal Kuliah - React Native (Expo Go)

Nama : Ahmad Zaini
Kelas : 6D

Aplikasi **Sistem Jadwal Kuliah** berbasis React Native yang dikembangkan menggunakan **Expo (Expo Go)** dengan **TypeScript**. Aplikasi ini mengimplementasikan konsep **Soft Clay Campus UI** (Claymorphism) secara konsisten dan terstruktur dengan design token yang rapi.

---

##  Instalasi & Menjalankan Aplikasi

### Prasyarat
Pastikan Anda sudah menginstal Node.js (versi terbaru direkomendasikan) di komputer Anda.

### Langkah Instalasi
1. Clone atau salin folder project ini.
2. Buka terminal di direktori root project.
3. Instal dependencies dengan menjalankan perintah:
   ```bash
   npm install
   ```

### Menjalankan di Expo Go
1. Mulai server pengembangan Expo dengan perintah:
   ```bash
   npx expo start
   ```
2. Hubungkan perangkat Anda:
   - **Android**: Scan QR code yang muncul di terminal menggunakan aplikasi **Expo Go** (unduh dari Google Play Store).
   - **iOS**: Scan QR code yang muncul di terminal menggunakan kamera bawaan iPhone Anda (pastikan aplikasi **Expo Go** sudah terinstal dari App Store).
   - Anda juga dapat menekan tombol `a` untuk emulator Android atau `i` untuk simulator iOS jika sudah terpasang di komputer Anda.

---

## Struktur Folder Project

Aplikasi ini menggunakan struktur folder yang bersih dan modular (Clean Architecture):

```text
├── app/                  # Folder navigasi utama menggunakan Expo Router
│   ├── (tabs)/           # Grouping navigasi bawah (Tabs Layout)
│   │   ├── _layout.tsx   # Konfigurasi tab menu utama & visual styling
│   │   ├── index.tsx     # Layar Ringkasan Mata Kuliah
│   │   ├── meetings.tsx  # Layar Daftar Pertemuan
│   │   └── schedule.tsx  # Layar Jadwal per Hari
│   └── _layout.tsx       # Root layout Stack navigation & StatusBar
├── components/           # Reusable UI components
│   ├── CourseCard.tsx    # Card untuk menampilkan informasi ringkasan mata kuliah
│   ├── MeetingCard.tsx   # Card untuk menampilkan informasi daftar pertemuan
│   └── ScheduleCard.tsx  # Card untuk menampilkan informasi jadwal kuliah per hari
├── data/                 # Data statis ter-hardcode (Single Source of Truth)
│   ├── courses.ts        # Data array mata kuliah
│   ├── meetings.ts       # Data array pertemuan (min. 10 item)
│   └── schedule.ts       # Data array jadwal kuliah harian (grouped by day)
├── styles/               # Global styles & layout helpers
│   └── global.ts         # Utility style global
├── theme/                # Design tokens & color system
│   ├── colors.ts         # Palette warna tema Soft Clay Campus
│   ├── spacing.ts        # Ukuran padding/margin
│   ├── radius.ts         # Ukuran rounded corner
│   ├── shadows.ts        # Efek shadow claymorphism
│   ├── typography.ts     # Ukuran font dan weight
│   └── index.ts          # Entry point export design tokens
├── app.json              # Konfigurasi Expo & Plugins (Expo Router)
├── package.json          # Manajemen package & scripts
└── tsconfig.json         # Konfigurasi TypeScript compiler
```

---

##  Detail Implementasi & Kebutuhan Praktikum

Sesuai dengan spesifikasi tugas praktikum, aplikasi ini menerapkan tiga jenis rendering list dasar pada React Native:

### 1. Implementasi `.map()` (Ringkasan Mata Kuliah)
Pada layar **Ringkasan Mata Kuliah** (`app/(tabs)/index.tsx`), list di-render menggunakan metode `.map()` JavaScript di dalam `ScrollView` React Native.
```tsx
import { courses } from '../../data/courses';
import { CourseCard } from '../../components/CourseCard';

// Di dalam component:
<ScrollView contentContainerStyle={styles.scrollContent}>
  {courses.map((course) => (
    <CourseCard key={course.code} course={course} />
  ))}
</ScrollView>
```
* **Karakteristik**: Memetakan array data statis langsung ke komponen `CourseCard` secara sinkron. Sangat cocok untuk daftar dengan jumlah item yang relatif sedikit dan statis.

### 2. Implementasi `FlatList` (Daftar Pertemuan)
Pada layar **Daftar Pertemuan** (`app/(tabs)/meetings.tsx`), list di-render menggunakan component bawaan `FlatList` dengan minimal 10 item perkuliahan. Sesuai checklist, FlatList wajib menyertakan properti berikut:
- **`keyExtractor`**: Mengidentifikasi id unik tiap pertemuan.
- **`ListHeaderComponent`**: Menampilkan ringkasan statistik pertemuan di atas list.
- **`ItemSeparatorComponent`**: Memberi jarak antar item secara konsisten menggunakan spacing token.
- **`ListEmptyComponent`**: Menampilkan UI fallback jika data kosong.

```tsx
<FlatList
  data={meetings}
  renderItem={({ item }) => <MeetingCard meeting={item} />}
  keyExtractor={(item) => item.id}
  ListHeaderComponent={renderHeader}
  ItemSeparatorComponent={renderSeparator}
  ListEmptyComponent={renderEmpty}
/>
```

### 3. Implementasi `SectionList` (Jadwal per Hari)
Pada layar **Jadwal** (`app/(tabs)/schedule.tsx`), list di-render menggunakan `SectionList` untuk mengelompokkan jadwal kuliah berdasarkan harinya (Senin, Selasa, Rabu).
- **`sections`**: Data yang terstruktur dengan format `{ title: string, data: [...] }`.
- **`renderSectionHeader`**: Menghasilkan visual header hari yang berbeda (ikon & warna disesuaikan dengan hari).

```tsx
<SectionList
  sections={daySchedules}
  keyExtractor={(item, index) => item.code + index}
  renderItem={({ item }) => <ScheduleCard item={item} />}
  renderSectionHeader={renderSectionHeader}
/>
```

---

## Visual Design - Soft Clay Campus UI
Mengadopsi estetika **Claymorphism** yang konsisten dengan karakteristik:
- **Warna Pastel & Lembut**: Menggunakan background abu-abu sangat muda (`#F4F6F9`), warna utama biru lembut (`#4D96FF`), dan aksen sian (`#06B6D4`).
- **Rounded Besar**: Radius sudut 24px (`radius.xl`) untuk seluruh card dan radius 9999px (`radius.round`) untuk pill badge.
- **Soft Shadows**: Drop shadow bernuansa abu-abu biru (`#A3B1C6`) yang menyebar lembut untuk memberikan efek melayang (floating).
- **Light Border Highlight**: Menggunakan border transparan putih tipis (`rgba(255, 255, 255, 0.8)`) untuk meniru bias cahaya di sisi atas/samping card, memperkuat kesan clay 3D.

---

## Screenshots & Antarmuka Aplikasi

Berikut adalah screenshot tampilan aplikasi **Sistem Jadwal Kuliah** saat dijalankan di perangkat:

| **1. Splash / Bundling** | **2. Ringkasan Matkul (.map())** |
|:---:|:---:|
| ![Splash / Bundling](./screenshot/photo_1_2026-07-04_15-06-37.jpg) | ![Ringkasan Matkul](./screenshot/photo_2_2026-07-04_15-06-37.jpg) |
| *Tampilan proses bundling Expo Go.* | *Menampilkan ringkasan mata kuliah aktif.* |
| **3. Daftar Pertemuan (FlatList)** | **4. Jadwal Kuliah (SectionList)** |
| ![Daftar Pertemuan](./screenshot/photo_3_2026-07-04_15-06-37.jpg) | ![Jadwal Kuliah](./screenshot/photo_4_2026-07-04_15-06-37.jpg) |
| *Daftar pertemuan dengan statistik & status.* | *Jadwal kuliah mingguan yang dikelompokkan harian.* |
