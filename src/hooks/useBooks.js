import { useState, useEffect, useCallback } from 'react';
import { bookApi } from '../api';
import toast from 'react-hot-toast';

const SEED_BOOKS = [
  { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', genre: 'Classic', year: 1925, description: 'A story of wealth, love, and the American Dream in the Jazz Age.' },
  { id: '2', title: 'To Kill a Mockingbird', author: 'Harper Lee', genre: 'Fiction', year: 1960, description: 'A powerful story of racial injustice and childhood innocence in the American South.' },
  { id: '3', title: 'Dune', author: 'Frank Herbert', genre: 'Science Fiction', year: 1965, description: 'An epic saga of politics, religion, and ecology on a desert planet.' },
  { id: '4', title: '1984', author: 'George Orwell', genre: 'Dystopia', year: 1949, description: 'A harrowing vision of a totalitarian society and the struggle for truth.' },
  { id: '5', title: 'The Name of the Wind', author: 'Patrick Rothfuss', genre: 'Fantasy', year: 2007, description: 'The tale of Kvothe, a legendary wizard and musician.' },
  { id: '6', title: 'Sapiens', author: 'Yuval Noah Harari', genre: 'Non-Fiction', year: 2011, description: 'A brief history of humankind from the Stone Age to the present.' },
];

const LOCAL_KEY = 'bms_books';

function loadLocal() {
  try { const d = localStorage.getItem(LOCAL_KEY); if (d) return JSON.parse(d); } catch {}
  return null;
}
function saveLocal(books) { localStorage.setItem(LOCAL_KEY, JSON.stringify(books)); }
function nextId(books) {
  const max = books.reduce((m, b) => Math.max(m, parseInt(b.id) || 0), 0);
  return String(max + 1);
}

export function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchBooks = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const res = await bookApi.getAll();
      const data = res.data;
      if (data.length === 0) {
        // Seed the API with initial data
        for (const book of SEED_BOOKS) {
          await bookApi.create({ title: book.title, author: book.author, genre: book.genre, year: book.year, description: book.description });
        }
        const res2 = await bookApi.getAll();
        setBooks(res2.data);
        saveLocal(res2.data);
      } else {
        setBooks(data); saveLocal(data);
      }
    } catch {
      const local = loadLocal();
      if (local && local.length > 0) { setBooks(local); }
      else { setBooks(SEED_BOOKS); saveLocal(SEED_BOOKS); }
      setError('Offline mode — changes are saved locally.');
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchBooks(); }, [fetchBooks]);

  const addBook = async (bookData) => {
    try {
      const res = await bookApi.create(bookData);
      setBooks(prev => { const u = [res.data, ...prev]; saveLocal(u); return u; });
      toast.success('Book added!');
    } catch {
      const newBook = { ...bookData, id: nextId(books) };
      setBooks(prev => { const u = [newBook, ...prev]; saveLocal(u); return u; });
      toast.success('Book added (offline)!');
    }
  };

  const updateBook = async (id, bookData) => {
    try {
      const res = await bookApi.update(id, bookData);
      setBooks(prev => { const u = prev.map(b => b.id === id ? res.data : b); saveLocal(u); return u; });
      toast.success('Book updated!');
    } catch {
      setBooks(prev => { const u = prev.map(b => b.id === id ? { ...b, ...bookData } : b); saveLocal(u); return u; });
      toast.success('Book updated (offline)!');
    }
  };

  const deleteBook = async (id) => {
    try { await bookApi.delete(id); } catch {}
    setBooks(prev => { const u = prev.filter(b => b.id !== id); saveLocal(u); return u; });
    toast.success('Book deleted.');
  };

  return { books, loading, error, fetchBooks, addBook, updateBook, deleteBook };
}
