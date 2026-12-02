const BULAN_INDO = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
];

export const DEFAULT_JURUSAN = ['IPA', 'IPS', 'Bahasa'];

export function formatTanggal(isoDate) {
  if (!isoDate) return '-';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const year = parts[0];
  const month = BULAN_INDO[parseInt(parts[1], 10) - 1] || parts[1];
  const day = parseInt(parts[2], 10);
  return `${day} ${month} ${year}`;
}

export function getInitials(name) {
  const parts = (name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'S';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

export function jurusanBadgeClass(jurusan) {
  if (jurusan === 'IPA') {
    return 'bg-light-surface-container text-light-primary border-light-outline-variant';
  }
  if (jurusan === 'IPS') {
    return 'bg-light-secondary-container/40 text-light-on-secondary-container border-light-outline-variant';
  }
  return 'bg-light-surface-container-high text-light-tertiary border-light-outline-variant';
}

export function getJurusanOptions(siswaList = []) {
  const set = new Set(DEFAULT_JURUSAN);
  siswaList.forEach((item) => {
    if (item.jurusan_siswa) set.add(item.jurusan_siswa);
  });
  return Array.from(set);
}
