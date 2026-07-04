export interface Meeting {
  id: string;
  courseCode: string;
  courseName: string;
  title: string;
  topic: string;
  date: string;
  time: string;
  room: string;
  status: 'completed' | 'upcoming';
}

export const meetings: Meeting[] = [
  {
    id: 'meet-1',
    courseCode: 'CIF61223',
    courseName: 'Pemrograman Mobile',
    title: 'Pertemuan 1',
    topic: 'Pengenalan React Native dan Instalasi Expo',
    date: '2026-03-02',
    time: '08:00 - 10:30',
    room: 'Lab Komputasi Dasar',
    status: 'completed',
  },
  {
    id: 'meet-2',
    courseCode: 'CIF61223',
    courseName: 'Pemrograman Mobile',
    title: 'Pertemuan 2',
    topic: 'Basic Components & Styling dalam React Native',
    date: '2026-03-09',
    time: '08:00 - 10:30',
    room: 'Lab Komputasi Dasar',
    status: 'completed',
  },
  {
    id: 'meet-3',
    courseCode: 'CIF61224',
    courseName: 'Rekayasa Perangkat Lunak',
    title: 'Pertemuan 3',
    topic: 'Pemodelan Proses Bisnis dengan BPMN',
    date: '2026-03-10',
    time: '10:30 - 13:00',
    room: 'Ruang Kuliah H3.2',
    status: 'completed',
  },
  {
    id: 'meet-4',
    courseCode: 'CIF61225',
    courseName: 'Kecerdasan Buatan',
    title: 'Pertemuan 4',
    topic: 'Algoritma Pencarian Buta (Blind Search)',
    date: '2026-03-11',
    time: '08:00 - 10:30',
    room: 'Ruang Kuliah H3.4',
    status: 'completed',
  },
  {
    id: 'meet-5',
    courseCode: 'CIF61223',
    courseName: 'Pemrograman Mobile',
    title: 'Pertemuan 5',
    topic: 'State Management dengan React Hooks (useState & useEffect)',
    date: '2026-03-23',
    time: '08:00 - 10:30',
    room: 'Lab Komputasi Dasar',
    status: 'completed',
  },
  {
    id: 'meet-6',
    courseCode: 'CIF61226',
    courseName: 'Keamanan Informasi',
    title: 'Pertemuan 6',
    topic: 'Kriptografi Simetris dan Asimetris',
    date: '2026-03-24',
    time: '13:00 - 14:40',
    room: 'Ruang Kuliah H2.1',
    status: 'completed',
  },
  {
    id: 'meet-7',
    courseCode: 'CIF61227',
    courseName: 'Interaksi Manusia dan Komputer',
    title: 'Pertemuan 7',
    topic: 'Prinsip Heuristic Evaluation menurut Nielsen',
    date: '2026-03-25',
    time: '10:30 - 13:00',
    room: 'Ruang Kuliah H1.2',
    status: 'completed',
  },
  {
    id: 'meet-8',
    courseCode: 'CIF61223',
    courseName: 'Pemrograman Mobile',
    title: 'Pertemuan 8',
    topic: 'Navigasi dengan Expo Router (Tabs & Stack)',
    date: '2026-04-06',
    time: '08:00 - 10:30',
    room: 'Lab Komputasi Dasar',
    status: 'upcoming',
  },
  {
    id: 'meet-9',
    courseCode: 'CIF61228',
    courseName: 'Sistem Terdistribusi',
    title: 'Pertemuan 9',
    topic: 'Remote Procedure Call (RPC) & REST API',
    date: '2026-04-07',
    time: '08:00 - 11:20',
    room: 'Ruang Kuliah H3.1',
    status: 'upcoming',
  },
  {
    id: 'meet-10',
    courseCode: 'CIF61225',
    courseName: 'Kecerdasan Buatan',
    title: 'Pertemuan 10',
    topic: 'Fuzzy Logic & Logika Inferensi',
    date: '2026-04-08',
    time: '08:00 - 10:30',
    room: 'Ruang Kuliah H3.4',
    status: 'upcoming',
  }
];
