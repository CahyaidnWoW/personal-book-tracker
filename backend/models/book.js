const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    judul: {
        type: String,
        required: true // Judul wajib diisi
    },
    penulis: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: 'Belum Dibaca' // Kalau tidak diisi, otomatis statusnya ini
    },
    tanggalInput: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Book', BookSchema);