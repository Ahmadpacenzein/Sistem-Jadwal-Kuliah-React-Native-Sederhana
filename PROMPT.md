# PROMPT.md

# Sistem Jadwal Kuliah - React Native (Expo Go)

> Dokumen ini merupakan Software Requirement Specification (SRS), UI
> Guideline, dan Agent Instruction untuk membangun aplikasi sesuai PDF
> tugas praktikum. **Spesifikasi PDF adalah sumber kebenaran utama.**
> Jangan menambahkan fitur di luar yang diminta.

------------------------------------------------------------------------

# 1. Project Objective

Bangun aplikasi **Sistem Jadwal Kuliah** menggunakan:

-   Expo (Expo Go)
-   React Native
-   TypeScript

Aplikasi memiliki **3 halaman**:

1.  Ringkasan Mata Kuliah (.map())
2.  Daftar Pertemuan (FlatList)
3.  Jadwal Per Hari (SectionList)

Semua data berasal dari array statis.

------------------------------------------------------------------------

# 2. Project Initialization

Gunakan template Expo TypeScript yang kompatibel dengan Expo Go.

Contoh:

``` bash
npx create-expo-app@latest AcademicSchedule --template expo-template-blank-typescript
```

Project harus dapat dijalankan dengan:

``` bash
npm install
npx expo start
```

Tanpa EAS Build. Tanpa Development Build.

------------------------------------------------------------------------

# 3. Scope

WAJIB: - mengikuti PDF 100% - TypeScript - Expo Go - Clean Architecture

DILARANG: - Login - Register - Splash Screen - CRUD - Firebase - API -
Backend - AsyncStorage - SQLite - Push Notification - Authentication -
Search - Filter - Dashboard tambahan

------------------------------------------------------------------------

# 4. Folder Structure

``` text
app/
components/
data/
theme/
styles/
assets/
README.md
```

------------------------------------------------------------------------

# 5. Navigation

Gunakan Expo Router.

Buat 3 tab:

-   Ringkasan
-   Pertemuan
-   Jadwal

Tidak ada screen tambahan.

------------------------------------------------------------------------

# 6. Data

Buat tiga file:

-   data/courses.ts
-   data/meetings.ts
-   data/schedule.ts

Semua berupa hardcode array.

------------------------------------------------------------------------

# 7. Screen Specification

## Ringkasan Mata Kuliah

Gunakan:

-   SafeAreaView
-   ScrollView
-   .map()

Setiap item:

-   Nama
-   Kode
-   SKS
-   Dosen

------------------------------------------------------------------------

## Daftar Pertemuan

Gunakan FlatList.

Wajib:

-   keyExtractor
-   ListHeaderComponent
-   ItemSeparatorComponent
-   ListEmptyComponent

Minimal 10 item.

------------------------------------------------------------------------

## Jadwal

Gunakan SectionList.

Section:

-   Senin
-   Selasa
-   Rabu

Item:

-   Mata kuliah
-   Ruangan
-   Jam

Header section harus berbeda secara visual.

------------------------------------------------------------------------

# 8. Design Language

Nama:

Soft Clay Campus UI

Karakter:

-   clean
-   modern
-   minimal
-   premium
-   academic

Gunakan Claymorphism secara konsisten.

------------------------------------------------------------------------

# 9. Color System

Background: - very light gray

Primary: - soft blue

Accent: - cyan

Text: - dark gray

Secondary text: - medium gray

------------------------------------------------------------------------

# 10. Design Tokens

Buat folder:

``` text
theme/
├── colors.ts
├── spacing.ts
├── radius.ts
├── shadows.ts
├── typography.ts
└── index.ts
```

Semua komponen wajib menggunakan design token.

Tidak boleh hardcode warna atau spacing di component.

------------------------------------------------------------------------

# 11. Clay Rules

Semua card:

-   rounded besar
-   soft shadow
-   floating
-   padding lega

Semua screen menggunakan visual language yang sama.

------------------------------------------------------------------------

# 12. Components

Reusable:

-   CourseCard
-   MeetingCard
-   ScheduleCard

------------------------------------------------------------------------

# 13. Coding Standard

-   TypeScript strict
-   Clean code
-   Nama variabel jelas
-   Tidak ada duplicated code
-   Tidak ada TODO
-   Tidak ada FIXME

------------------------------------------------------------------------

# 14. README

README wajib menjelaskan:

-   instalasi
-   menjalankan Expo Go
-   struktur folder
-   implementasi .map()
-   implementasi FlatList
-   implementasi SectionList

------------------------------------------------------------------------

# 15. Quality Checklist

Pastikan:

-   Expo Go berjalan
-   Tidak ada error
-   Tidak ada warning penting
-   Semua import dipakai
-   Struktur folder rapi
-   UI konsisten

------------------------------------------------------------------------

# 16. PDF Validation

Checklist akhir:

-   [ ] Ringkasan memakai .map()
-   [ ] Pertemuan memakai FlatList
-   [ ] keyExtractor digunakan
-   [ ] ItemSeparatorComponent digunakan
-   [ ] ListHeaderComponent digunakan
-   [ ] ListEmptyComponent digunakan
-   [ ] Jadwal memakai SectionList
-   [ ] Section berdasarkan hari
-   [ ] Header section berbeda
-   [ ] Semua data hardcode

------------------------------------------------------------------------

# 17. Agent Behavior

Ikuti PDF sebagai acuan utama.

Jika ada keputusan desain yang tidak dijelaskan PDF, gunakan Design
Language "Soft Clay Campus UI".

Prioritaskan:

-   kualitas implementasi
-   keterbacaan
-   konsistensi
-   production-ready

Jangan menambahkan fitur baru.

------------------------------------------------------------------------

# 18. Final Deliverables

Agent harus menghasilkan:

-   Project Expo TypeScript
-   Expo Go Compatible
-   Source Code lengkap
-   README.md
-   Struktur folder rapi
-   Design System
-   Claymorphism UI
-   Siap dijalankan

Selesai.
