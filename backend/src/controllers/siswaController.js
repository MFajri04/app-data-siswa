const pool = require('../config/db');

// Daftar kolom yang selalu diambil dari tabel siswa
const SELECT_SISWA = `
  SELECT
    kode_siswa,
    nama_siswa,
    alamat_siswa,
    DATE_FORMAT(tgl_siswa, '%Y-%m-%d') AS tgl_siswa,
    jurusan_siswa
  FROM siswa
`;

// Helper untuk merapikan dan memvalidasi input dari request body
function parseSiswaInput(body, { requireKode = true } = {}) {
  const data = {
    kode_siswa: body.kode_siswa?.trim() || '',
    nama_siswa: body.nama_siswa?.trim() || '',
    alamat_siswa: body.alamat_siswa?.trim() || '',
    tgl_siswa: body.tgl_siswa || '',
    jurusan_siswa: body.jurusan_siswa?.trim() || '',
  };

  const missingKode = requireKode && !data.kode_siswa;
  const missingOther =
    !data.nama_siswa || !data.alamat_siswa || !data.tgl_siswa || !data.jurusan_siswa;

  if (missingKode || missingOther) {
    return {
      error: 'Semua field data siswa wajib diisi.',
      data: null,
    };
  }

  return { error: null, data };
}

// 1. GET /api/siswa — Ambil semua data siswa (bisa pakai ?search= dan ?jurusan=)
const getAllSiswa = async (req, res) => {
  try {
    const search = (req.query.search || '').trim();
    const jurusan = (req.query.jurusan || '').trim();

    let query = `${SELECT_SISWA} WHERE 1=1`;
    const params = [];

    if (search) {
      query += `
        AND (
          kode_siswa LIKE ?
          OR nama_siswa LIKE ?
          OR alamat_siswa LIKE ?
          OR jurusan_siswa LIKE ?
        )
      `;
      const keyword = `%${search}%`;
      params.push(keyword, keyword, keyword, keyword);
    }

    if (jurusan) {
      query += ' AND jurusan_siswa = ?';
      params.push(jurusan);
    }

    query += ' ORDER BY kode_siswa ASC';

    const [rows] = await pool.query(query, params);
    return res.json({ success: true, data: rows });
  } catch (error) {
    console.error('Error getAllSiswa:', error);
    return res.status(500).json({
      success: false,
      message: 'Gagal mengambil data siswa',
      error: error.message,
    });
  }
};

// 2. GET /api/siswa/:kode — Ambil 1 data siswa berdasarkan kode_siswa
const getSiswaByKode = async (req, res) => {
  try {
    const { kode } = req.params;
    const [rows] = await pool.query(`${SELECT_SISWA} WHERE kode_siswa = ?`, [kode]);

    if (rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: `Siswa dengan kode "${kode}" tidak ditemukan`,
      });
    }

    return res.json({ success: true, data: rows[0] });
  } catch (error) {
    console.error('Error getSiswaByKode:', error);
    return res.status(500).json({
      success: false,
      message: 'Gagal mengambil detail siswa',
      error: error.message,
    });
  }
};

// 3. POST /api/siswa — Tambah data siswa baru
const createSiswa = async (req, res) => {
  try {
    const { error, data } = parseSiswaInput(req.body, { requireKode: true });
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }

    await pool.query(
      `INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_siswa, jurusan_siswa)
       VALUES (?, ?, ?, ?, ?)`,
      [
        data.kode_siswa,
        data.nama_siswa,
        data.alamat_siswa,
        data.tgl_siswa,
        data.jurusan_siswa,
      ]
    );

    return res.status(201).json({
      success: true,
      message: 'Data siswa berhasil ditambahkan',
      data,
    });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({
        success: false,
        message: `Kode siswa "${req.body.kode_siswa}" sudah terdaftar`,
      });
    }
    console.error('Error createSiswa:', error);
    return res.status(500).json({
      success: false,
      message: 'Gagal menambahkan data siswa',
      error: error.message,
    });
  }
};

// 4. PUT /api/siswa/:kode — Update data siswa berdasarkan kode_siswa
const updateSiswa = async (req, res) => {
  try {
    const { kode } = req.params;
    const { error, data } = parseSiswaInput(req.body, { requireKode: false });
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }

    const [result] = await pool.query(
      `UPDATE siswa
       SET nama_siswa = ?, alamat_siswa = ?, tgl_siswa = ?, jurusan_siswa = ?
       WHERE kode_siswa = ?`,
      [
        data.nama_siswa,
        data.alamat_siswa,
        data.tgl_siswa,
        data.jurusan_siswa,
        kode,
      ]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: `Siswa dengan kode "${kode}" tidak ditemukan`,
      });
    }

    return res.json({
      success: true,
      message: 'Data siswa berhasil diperbarui',
      data: { ...data, kode_siswa: kode },
    });
  } catch (error) {
    console.error('Error updateSiswa:', error);
    return res.status(500).json({
      success: false,
      message: 'Gagal memperbarui data siswa',
      error: error.message,
    });
  }
};

// 5. DELETE /api/siswa/:kode — Hapus data siswa berdasarkan kode_siswa
const deleteSiswa = async (req, res) => {
  try {
    const { kode } = req.params;
    const [result] = await pool.query('DELETE FROM siswa WHERE kode_siswa = ?', [kode]);

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: `Siswa dengan kode "${kode}" tidak ditemukan`,
      });
    }

    return res.json({
      success: true,
      message: `Data siswa "${kode}" berhasil dihapus`,
    });
  } catch (error) {
    console.error('Error deleteSiswa:', error);
    return res.status(500).json({
      success: false,
      message: 'Gagal menghapus data siswa',
      error: error.message,
    });
  }
};

module.exports = {
  getAllSiswa,
  getSiswaByKode,
  createSiswa,
  updateSiswa,
  deleteSiswa,
};
