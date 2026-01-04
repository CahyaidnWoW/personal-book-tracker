import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [books, setBooks] = useState([])
  const [judul, setJudul] = useState('')
  const [penulis, setPenulis] = useState('')

  const fetchBooks = async () => {
    const response = await axios.get('http://localhost:5000/semua-buku')
    setBooks(response.data)
  }

  const tambahBuku = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:5000/tambah-buku', { judul, penulis })
      setJudul(''); setPenulis('');
      fetchBooks()
    } catch (error) { console.error(error) }
  }

  // --- TARUH FUNGSI BARU DI SINI (SEBELUM RETURN) ---
  const hapusBuku = async (id) => {
    if (window.confirm("Yakin mau hapus buku ini?")) {
      await axios.delete(`http://localhost:5000/hapus-buku/${id}`)
      fetchBooks()
    }
  }

  const tandaiSelesai = async (id) => {
    await axios.put(`http://localhost:5000/edit-buku/${id}`, { status: "Sudah Dibaca" })
    fetchBooks()
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  // --- SEMUA TAMPILAN ADA DI DALAM RETURN INI ---
  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <h1>Book Tracker 📚</h1>

      <form onSubmit={tambahBuku} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input placeholder="Judul Buku" value={judul} onChange={(e) => setJudul(e.target.value)} style={{ padding: '8px', flex: 1 }} />
        <input placeholder="Penulis" value={penulis} onChange={(e) => setPenulis(e.target.value)} style={{ padding: '8px', flex: 1 }} />
        <button type="submit" style={{ backgroundColor: '#2ecc71', color: 'white', border: 'none', padding: '8px 15px', cursor: 'pointer' }}>Tambah</button>
      </form>

      <hr />

      <div style={{ marginTop: '20px' }}>
        {books.map((book) => (
          <div key={book._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderBottom: '1px solid #eee', backgroundColor: book.status === 'Sudah Dibaca' ? '#f9f9f9' : 'white' }}>
            <div>
              <span style={{ textDecoration: book.status === 'Sudah Dibaca' ? 'line-through' : 'none' }}>
                <strong>{book.judul}</strong> - {book.penulis}
              </span>
              <br />
              <small style={{ color: '#888' }}>{book.status}</small>
            </div>
            
            <div style={{ display: 'flex', gap: '5px' }}>
              {book.status !== 'Sudah Dibaca' && (
                <button onClick={() => tandaiSelesai(book._id)} style={{ backgroundColor: '#3498db', color: 'white', border: 'none', padding: '5px', cursor: 'pointer' }}>✔️</button>
              )}
              <button onClick={() => hapusBuku(book._id)} style={{ backgroundColor: '#e74c3c', color: 'white', border: 'none', padding: '5px', cursor: 'pointer' }}>🗑️</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App