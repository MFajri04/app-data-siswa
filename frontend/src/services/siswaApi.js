const API_BASE = '/api/siswa';

// Helper umum untuk memanggil API dan menangani error secara konsisten
async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(result.message || 'Terjadi kesalahan saat menghubungi server');
  }
  return result;
}

// 1. Ambil daftar siswa (dengan pencarian & filter jurusan opsional)
export async function fetchSiswa({ search = '', jurusan = '' } = {}) {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (jurusan.trim()) params.set('jurusan', jurusan.trim());

  const query = params.toString();
  const url = query ? `${API_BASE}?${query}` : API_BASE;
  const result = await request(url);
  return result.data;
}

// 2. Tambah siswa baru
export function createSiswa(payload) {
  return request(API_BASE, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// 3. Perbarui data siswa berdasarkan kode_siswa
export function updateSiswa(kode, payload) {
  return request(`${API_BASE}/${encodeURIComponent(kode)}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

// 4. Hapus data siswa berdasarkan kode_siswa
export function deleteSiswa(kode) {
  return request(`${API_BASE}/${encodeURIComponent(kode)}`, {
    method: 'DELETE',
  });
}
