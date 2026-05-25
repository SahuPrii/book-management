import { Search, X, SlidersHorizontal } from 'lucide-react';
import styles from './SearchBar.module.css';

const GENRES = ['All', 'Classic', 'Fiction', 'Science Fiction', 'Fantasy', 'Dystopia', 'Non-Fiction', 'Mystery', 'Romance', 'Thriller', 'Biography', 'History'];

export default function SearchBar({ search, setSearch, genre, setGenre, onAdd }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.row}>
        <div className={styles.searchBox}>
          <Search size={16} className={styles.searchIcon} />
          <input
            className={styles.input}
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clear} onClick={() => setSearch('')}>
              <X size={14} />
            </button>
          )}
        </div>
        <div className={styles.filterBox}>
          <SlidersHorizontal size={15} className={styles.filterIcon} />
          <select
            className={styles.select}
            value={genre}
            onChange={e => setGenre(e.target.value)}
          >
            {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <button className={styles.addBtn} onClick={onAdd}>
          + Add Book
        </button>
      </div>
    </div>
  );
}
