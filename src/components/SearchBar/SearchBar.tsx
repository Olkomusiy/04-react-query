import { useState } from 'react';
import toast from 'react-hot-toast';

import styles from './SearchBar.module.css';

interface SearchBarProps {
  onSubmit: (value: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const [value, setValue] = useState('');

  const handleAction = (formData: FormData) => {
    const query = String(formData.get('query') || '').trim();

    if (!query) {
      toast.error('Please enter your search query');
      return;
    }

    onSubmit(query);
    setValue('');
  };

  return (
    <header className={styles.header}>
      <form action={handleAction} className={styles.form}>
        
        <input
          className={styles.input}
          type="text"
          name="query"   // 👈 ВАЖЛИВО (їм це потрібно)
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search movies..."
        />

        <button className={styles.button} type="submit">
          Search
        </button>
      </form>
    </header>
  );
}