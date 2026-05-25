import { useState, useMemo } from 'react';
import { Toaster } from 'react-hot-toast';
import { useBooks } from './hooks/useBooks';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import BookGrid from './components/BookGrid';
import BookModal from './components/BookModal';

export default function App() {
  const { books, loading, error, addBook, updateBook, deleteBook } = useBooks();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [modal, setModal] = useState(null); // null | 'add' | book object

  const filtered = useMemo(() => {
    return books.filter(b => {
      const q = search.toLowerCase();
      const matchSearch = !q || b.title?.toLowerCase().includes(q) || b.author?.toLowerCase().includes(q);
      const matchGenre = genre === 'All' || b.genre === genre;
      return matchSearch && matchGenre;
    });
  }, [books, search, genre]);

  const handleSave = async (data) => {
    if (modal && typeof modal === 'object') {
      await updateBook(modal.id, data);
    } else {
      await addBook(data);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this book from your library?')) {
      deleteBook(id);
    }
  };

  return (
    <>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1a1a24',
            color: '#f0f0f5',
            border: '1px solid #2a2a3a',
            borderRadius: '10px',
            fontSize: '0.88rem',
          },
          success: { iconTheme: { primary: '#e8c547', secondary: '#0d0d0f' } },
        }}
      />
      <Header bookCount={books.length} />
      {error && (
        <div style={{ maxWidth: 1200, margin: '0.75rem auto', padding: '0 2rem' }}>
          <div style={{ background: 'rgba(232,197,71,0.08)', border: '1px solid rgba(232,197,71,0.25)', borderRadius: 8, padding: '0.6rem 1rem', fontSize: '0.82rem', color: '#e8c547', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            ⚡ {error}
          </div>
        </div>
      )}
      <SearchBar
        search={search}
        setSearch={setSearch}
        genre={genre}
        setGenre={setGenre}
        onAdd={() => setModal('add')}
      />
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0.75rem 2rem 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
          {filtered.length} {filtered.length === 1 ? 'book' : 'books'} found
        </p>
      </div>
      <BookGrid books={filtered} loading={loading} onEdit={setModal} onDelete={handleDelete} />
      {modal && (
        <BookModal
          book={modal === 'add' ? null : modal}
          onClose={() => setModal(null)}
          onSave={handleSave}
        />
      )}
    </>
  );
}
