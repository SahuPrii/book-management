import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import styles from './BookModal.module.css';

const GENRES = ['Classic', 'Fiction', 'Science Fiction', 'Fantasy', 'Dystopia', 'Non-Fiction', 'Mystery', 'Romance', 'Thriller', 'Biography', 'History'];

const EMPTY = { title: '', author: '', genre: 'Fiction', year: new Date().getFullYear(), description: '' };

export default function BookModal({ book, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const isEdit = !!book;

  useEffect(() => {
    if (book) setForm({ title: book.title || '', author: book.author || '', genre: book.genre || 'Fiction', year: book.year || new Date().getFullYear(), description: book.description || '' });
    else setForm(EMPTY);
    setErrors({});
  }, [book]);

  const validate = () => {
    const e = {};
    if (!form.title.trim()) e.title = 'Title is required';
    if (!form.author.trim()) e.author = 'Author is required';
    if (!form.year || form.year < 0 || form.year > new Date().getFullYear() + 5) e.year = 'Enter a valid year';
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSaving(true);
    await onSave({ ...form, year: parseInt(form.year) });
    setSaving(false);
    onClose();
  };

  const set = (k) => (e) => {
    setForm(prev => ({ ...prev, [k]: e.target.value }));
    if (errors[k]) setErrors(prev => ({ ...prev, [k]: '' }));
  };

  return (
    <div className={styles.overlay} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <h2 className={styles.title}>{isEdit ? 'Edit Book' : 'Add New Book'}</h2>
          <button className={styles.close} onClick={onClose}><X size={18} /></button>
        </div>
        <div className={styles.body}>
          <div className={styles.row}>
            <Field label="Title" error={errors.title}>
              <input className={`${styles.input} ${errors.title ? styles.inputErr : ''}`} placeholder="Book title" value={form.title} onChange={set('title')} />
            </Field>
            <Field label="Author" error={errors.author}>
              <input className={`${styles.input} ${errors.author ? styles.inputErr : ''}`} placeholder="Author name" value={form.author} onChange={set('author')} />
            </Field>
          </div>
          <div className={styles.row}>
            <Field label="Genre" error={errors.genre}>
              <select className={styles.input} value={form.genre} onChange={set('genre')}>
                {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </Field>
            <Field label="Publication Year" error={errors.year}>
              <input className={`${styles.input} ${errors.year ? styles.inputErr : ''}`} type="number" placeholder="e.g. 2023" value={form.year} onChange={set('year')} min="0" max="2030" />
            </Field>
          </div>
          <Field label="Description (optional)">
            <textarea className={`${styles.input} ${styles.textarea}`} placeholder="A short description..." value={form.description} onChange={set('description')} rows={3} />
          </Field>
        </div>
        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button className={styles.saveBtn} onClick={handleSubmit} disabled={saving}>
            {saving ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Book'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', flex: 1 }}>
      <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>
      {children}
      {error && <span style={{ fontSize: '0.75rem', color: 'var(--red)' }}>{error}</span>}
    </div>
  );
}
