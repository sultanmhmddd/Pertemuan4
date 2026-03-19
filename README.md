# Todo List App - React Native

Aplikasi daftar tugas sederhana yang dibangun menggunakan **Expo**, **Context API**, dan **useReducer** sebagai bagian dari tugas praktikum Minggu 4.

## Fitur
- **Tambah Tugas**: Input tugas baru melalui form.
- **Toggle Selesai**: Klik pada tugas untuk menandai selesai (coret).
- **Hapus**: Menghapus tugas dari daftar.
- **Filter**: Kategori All, Active, dan Completed.
- **Dark Mode**: Tombol melayang di kiri bawah untuk ganti tema.
- **Auto Save**: Data tersimpan di HP menggunakan AsyncStorage.

## Struktur Folder
Sesuai dengan instruksi tugas:
- `src/context/` - Logic Global State (Reducer & Provider)
- `src/hooks/` - Custom Hooks (`useTodos`, `useFilter`)
- `src/components/` - Komponen UI (Item, List, Bar)
- `src/screens/` - Tampilan Utama

## Cara Instalasi
1. Clone repo ini
2. Jalankan terminal: `npm install`
3. Jalankan aplikasi: `npx expo start`