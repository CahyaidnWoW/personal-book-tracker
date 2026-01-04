const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose'); // 1. Import model buku kamu
const Book = require('./models/Book');

const app = express();
const PORT = 5000;
app.use(cors()); // Kasih izin ke semua orang

// 2. MIDDLEWARE (Wajib ada agar server bisa baca data dari Thunder Client)
app.use(express.json());

const mongoURI = 'mongodb+srv://cahya:kopi123@cluster0.nnl8ywm.mongodb.net/db_book_tracker?retryWrites=true&w=majority';

mongoose.connect(mongoURI)
    .then(() => console.log('Mantap! MongoDB Terhubung...'))
    .catch(err => console.log('Aduh, gagal konek:', err));

// 3. JALUR POST (Pintu masuk untuk menambah buku)
app.post('/tambah-buku', async (req, res) => {
    try {
        const bukuBaru = new Book({
            judul: req.body.judul,
            penulis: req.body.penulis,
            status: req.body.status
        });

        const simpanBuku = await bukuBaru.save();
        res.status(201).json(simpanBuku); // Kirim balik data yang berhasil disimpan
    } catch (err) {
        res.status(400).json({ message: 'Gagal simpan buku', error: err.message });
    }
});

// 4. JALUR GET (Untuk cek server jalan)
app.get('/', (req, res) => {
    res.send('Server & Database Berhasil Berjalan!');
});

app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost:${PORT}`);
});

// JALUR GET: Untuk mengambil semua daftar buku
app.get('/semua-buku', async (req, res) => {
    try {
        const daftarBuku = await Book.find(); // Perintah untuk ambil semua data di tabel Book
        res.json(daftarBuku);
    } catch (err) {
        res.status(500).json({ message: 'Gagal mengambil data', error: err.message });
    }
});

// JALUR DELETE: Menghapus buku berdasarkan ID
app.delete('/hapus-buku/:id', async (req, res) => {
    try {
        const hapus = await Book.findByIdAndDelete(req.params.id);
        
        if (!hapus) return res.status(404).json({ message: "Buku tidak ditemukan" });
        
        res.json({ message: "Buku berhasil dihapus!" });
    } catch (err) {
        res.status(500).json({ message: "Gagal hapus", error: err.message });
    }
});

// JALUR UPDATE: Mengubah data buku berdasarkan ID
app.put('/edit-buku/:id', async (req, res) => {
    try {
        const updateBuku = await Book.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // Agar yang dikirim balik adalah data yang SUDAH diubah
        );
        res.json(updateBuku);
    } catch (err) {
        res.status(500).json({ message: "Gagal update buku", error: err.message });
    }
});        