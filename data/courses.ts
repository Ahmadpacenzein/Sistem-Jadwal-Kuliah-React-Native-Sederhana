export interface Course {
  code: string;
  name: string;
  sks: number;
  lecturer: string;
}

export const courses: Course[] = [
  {
    code: 'CIF61223',
    name: 'Pemrograman Mobile',
    sks: 3,
    lecturer: 'Achmad Zaini, S.T., M.T.',
  },
  {
    code: 'CIF61224',
    name: 'Rekayasa Perangkat Lunak',
    sks: 3,
    lecturer: 'Dr. Eng. Herman Tolle, S.T., M.T.',
  },
  {
    code: 'CIF61225',
    name: 'Kecerdasan Buatan',
    sks: 3,
    lecturer: 'Prof. Dr. Ir. Wayan Firdaus Mahmudy, S.Si., M.T.',
  },
  {
    code: 'CIF61226',
    name: 'Keamanan Informasi',
    sks: 2,
    lecturer: 'Agung Dynamic, S.Kom., M.T.',
  },
  {
    code: 'CIF61227',
    name: 'Interaksi Manusia dan Komputer',
    sks: 3,
    lecturer: 'M. Ali Fauzi, S.Kom., M.Kom.',
  },
  {
    code: 'CIF61228',
    name: 'Sistem Terdistribusi',
    sks: 4,
    lecturer: 'Dwi Cahyono, S.Kom., M.T.',
  }
];
