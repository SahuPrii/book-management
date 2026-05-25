import { Pencil, Trash2, Calendar, User, Tag } from 'lucide-react';
import styles from './BookCard.module.css';

const GENRE_COLORS = {
  'Classic': '#d4a017',
  'Fiction': '#5599e8',
  'Science Fiction': '#55e8c8',
  'Fantasy': '#a855e8',
  'Dystopia': '#e85555',
  'Non-Fiction': '#55e8a0',
  'Mystery': '#e89055',
  'Romance': '#e855a0',
  'Thriller': '#e87755',
  'Biography': '#88bb55',
  'History': '#bb8855',
};

export default function BookCard({ book, onEdit, onDelete, style }) {
  const color = GENRE_COLORS[book.genre] || '#888899';
  const initials = book.title.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();

  return (
    <div className={styles.card} style={style}>
      <div className={styles.spine} style={{ background: color }} />
      <div className={styles.body}>
        <div className={styles.cover}>
          <span className={styles.initials}>{initials}</span>
        </div>
        <div className={styles.info}>
          <h3 className={styles.title}>{book.title}</h3>
          <div className={styles.meta}>
            <span className={styles.metaItem}><User size={12} />{book.author}</span>
            <span className={styles.metaItem}><Calendar size={12} />{book.year}</span>
          </div>
          <span className={styles.genre} style={{ color, borderColor: `${color}44`, background: `${color}14` }}>
            <Tag size={10} />{book.genre}
          </span>
          {book.description && (
            <p className={styles.desc}>{book.description}</p>
          )}
        </div>
      </div>
      <div className={styles.actions}>
        <button className={styles.editBtn} onClick={() => onEdit(book)} title="Edit">
          <Pencil size={14} /> Edit
        </button>
        <button className={styles.delBtn} onClick={() => onDelete(book.id)} title="Delete">
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
