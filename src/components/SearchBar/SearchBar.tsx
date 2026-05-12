import { useState } from 'react';
import type { FormEvent } from 'react';
import toast from 'react-hot-toast';

import styles from './SearchBar.module.css';

interface SearchBarProps {
  onSubmit: (value: string) => void;
}

export default function SearchBar({ onSubmit }: SearchBarProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!value.trim()) {
      toast.error('Please enter your search query');
      return;
    }

    onSubmit(value.trim());
  };

  return (
    <header className={styles.header}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          className={styles.input}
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