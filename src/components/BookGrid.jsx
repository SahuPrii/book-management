import BookCard from './BookCard';
import styles from './BookGrid.module.css';
import { BookOpen } from 'lucide-react';

export default function BookGrid({ books, loading, onEdit, onDelete }) {
  if (loading) {
    return (
      <div className={styles.loading}>
        <div className={styles.spinner} />
        <p>Loading your library...</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className={styles.empty}>
        <BookOpen size={40} />
        <h3>No books found</h3>
        <p>Try adjusting your search or add a new book.</p>
      </div>
    );
  }

  return (
    <div className={styles.grid}>
      {books.map((book, i) => (
        <BookCard
          key={book.id}
          book={book}
          onEdit={onEdit}
          onDelete={onDelete}
          style={{ animationDelay: `${i * 0.05}s` }}
        />
      ))}
    </div>
  );
}
