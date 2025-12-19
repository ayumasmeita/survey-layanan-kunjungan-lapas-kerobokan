import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logoLapas from '../Logo-kemen.png'; 

const SurveyForm = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false); // Untuk indikator loading
  const [formData, setFormData] = useState({
    nama: '',
    layanan: '',
    rating: '',
    saran: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Ganti dengan URL dari Google Apps Script Anda
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwQa4v5W6dp_fZO_wqL86Uy0xXKvOobvfOljvEe0oG-t8Xb5J8C3l97-nHrKBP0IXMz/exec";

    if (!formData.nama || !formData.layanan || !formData.rating || !formData.saran) {
        alert("Semua kolom wajib diisi sebelum mengirim survey.");
        return;
    }

    setIsSubmitting(true); // Mulai loading

    try {
      // Mengirim data ke Google Sheets
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Mode khusus untuk Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      // Berhasil (kita arahkan ke halaman terima kasih)
      navigate('/thanks');
    } catch (error) {
      console.error("Error!", error.message);
      alert("Gagal mengirim survey, periksa koneksi internet Anda.");
    } finally {
      setIsSubmitting(false); // Matikan loading
    }
  };

  return (
    <div className="card">
      <div className="header">
        <img src={logoLapas} alt="Logo Lapas" />
        <h2>Survey Kepuasan Pelayanan</h2>
        <p>Lembaga Pemasyarakatan Kelas IIA Kerobokan</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nama</label>
          <input 
            type="text" 
            placeholder="Masukkan nama Anda" 
            required 
            disabled={isSubmitting}
            value={formData.nama}
            onChange={(e) => setFormData({...formData, nama: e.target.value})}
          />
        </div>

        <div className="form-group">
          <label>Jenis Layanan</label>
          <select 
            required 
            disabled={isSubmitting}
            value={formData.layanan}
            onChange={(e) => setFormData({...formData, layanan: e.target.value})}
          >
            <option value="">Pilih jenis layanan</option>
            <option>Kunjungan WBP</option>
            <option>Penitipan Barang</option>
            <option>Informasi Pelayanan</option>
            <option>Layanan Lainnya</option>
          </select>
        </div>

        <div className="form-group">
          <label>Penilaian Pelayanan</label>
          {['Sangat Puas', 'Puas', 'Cukup', 'Kurang Puas'].map((val) => (
            <label key={val} className="rating-row">
              <span>{val}</span>
              <input 
                type="radio" 
                name="rating" 
                required 
                disabled={isSubmitting}
                checked={formData.rating === val}
                value={val}
                onChange={(e) => setFormData({...formData, rating: e.target.value})}
              />
            </label>
          ))}
        </div>

        <div className="form-group">
          <label>Saran & Masukan</label>
          <textarea 
            placeholder="Tuliskan saran atau masukan Anda..." 
            required
            disabled={isSubmitting}
            value={formData.saran}
            onChange={(e) => setFormData({...formData, saran: e.target.value})}
          ></textarea>
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Sedang Mengirim..." : "Kirim Survey"}
        </button>
      </form>
    </div>
  );
};

export default SurveyForm;