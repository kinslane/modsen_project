import { useEffect, useRef, useState } from 'react';
import { searchKudaGoEvents } from '@/api/kudago';
import { useDebounce } from '@/hooks/useDebounce';
import { useClickOutside } from '@/hooks/useClickOutside';
import { showToast } from '@/components/common/Toast';
import styles from '@/components/eventSearch/styles/event-search.module.scss';

interface Props {
  value: string;
  onSelect: (value: string) => void;
}

export const EventSearch = ({ value, onSelect }: Props) => {
  const [query, setQuery] = useState(value);
  const [items, setItems] = useState<Array<{ id: number; title: string }>>([]);
  const [open, setOpen] = useState(false);
  const debounced = useDebounce(query, 400);
  const ref = useRef<HTMLDivElement>(null);

  useClickOutside(ref, () => setOpen(false));

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    if (!debounced.trim()) {
      setItems([]);
      return;
    }
    searchKudaGoEvents(debounced)
      .then((res) => {
        setItems(res.slice(0, 5));
        setOpen(true);
      })
      .catch(() => showToast('Failed to fetch KudaGo events'));
  }, [debounced]);

  return (
    <div ref={ref} className={styles.wrap}>
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          onSelect(e.target.value);
        }}
        placeholder="Search event title..."
      />
      {open && items.length > 0 ? (
        <ul className={styles.dropdown}>
          {items.map((item) => (
            <li
              key={item.id}
              onClick={() => {
                onSelect(item.title);
                setQuery(item.title);
                setOpen(false);
              }}
            >
              {item.title}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
};
