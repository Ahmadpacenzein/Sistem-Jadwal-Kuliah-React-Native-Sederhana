export interface ScheduleItem {
  courseName: string;
  room: string;
  time: string;
  code: string;
}

export interface DaySection {
  title: string;
  data: ScheduleItem[];
}

export const daySchedules: DaySection[] = [
  {
    title: 'Senin',
    data: [
      {
        courseName: 'Pemrograman Mobile',
        room: 'Lab Komputasi Dasar',
        time: '08:00 - 10:30',
        code: 'CIF61223',
      },
      {
        courseName: 'Interaksi Manusia dan Komputer',
        room: 'Ruang Kuliah H1.2',
        time: '13:00 - 15:30',
        code: 'CIF61227',
      }
    ],
  },
  {
    title: 'Selasa',
    data: [
      {
        courseName: 'Rekayasa Perangkat Lunak',
        room: 'Ruang Kuliah H3.2',
        time: '10:30 - 13:00',
        code: 'CIF61224',
      },
      {
        courseName: 'Keamanan Informasi',
        room: 'Ruang Kuliah H2.1',
        time: '14:00 - 15:40',
        code: 'CIF61226',
      }
    ],
  },
  {
    title: 'Rabu',
    data: [
      {
        courseName: 'Kecerdasan Buatan',
        room: 'Ruang Kuliah H3.4',
        time: '08:00 - 10:30',
        code: 'CIF61225',
      },
      {
        courseName: 'Sistem Terdistribusi',
        room: 'Ruang Kuliah H3.1',
        time: '10:30 - 13:50',
        code: 'CIF61228',
      }
    ],
  }
];
