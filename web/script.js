// Ambil elemen-elemen form dari HTML
const form = document.getElementById('formPendaftaran');
const inputNama = document.getElementById('nama');
const inputEmail = document.getElementById('email');
const inputLokasi = document.getElementById('lokasi');
const statusPesan = document.getElementById('statusPesan');

// 1. FUNGSI AUTO-FILL: Dijalankan saat halaman selesai dimuat (di-refresh)
window.addEventListener('DOMContentLoaded', () => {
    // Cek apakah ada data pendaftaran sebelumnya di localStorage
    const dataTersimpan = localStorage.getItem('dataMabar');
    
    if (dataTersimpan) {
        // Jika ada, ubah kembali string JSON menjadi objek JavaScript
        const data = JSON.parse(dataTersimpan);
        
        // Isi kembali form secara otomatis dari localStorage
        inputNama.value = data.nama;
        inputEmail.value = data.email;
        inputLokasi.value = data.lokasi;
        
        // Tampilkan status informasi ke user
        statusPesan.textContent = "Data pendaftaran terakhir Anda otomatis dimuat kembali!";
        statusPesan.style.color = "blue";
    }
});

// 2. FUNGSI SIMPAN DATA: Dijalankan saat tombol submit ditekan dan lolos validasi HTML
form.addEventListener('submit', (event) => {
    // Mencegah halaman refresh bawaan form agar data sempat diproses JavaScript
    event.preventDefault(); 
    
    // Kumpulkan data dari input form menjadi satu objek
    const dataPendaftaran = {
        nama: inputNama.value,
        email: inputEmail.value,
        lokasi: inputLokasi.value
    };
    
    // Simpan objek tersebut ke localStorage (wajib diubah jadi string dulu dengan JSON.stringify)
    localStorage.setItem('dataMabar', JSON.stringify(dataPendaftaran));
    
    // Tampilkan pesan sukses ke layar
    statusPesan.textContent = "Pendaftaran Berhasil! Data Anda telah disimpan di localStorage.";
    statusPesan.style.color = "green";
});