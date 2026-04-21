import { useAppSelector } from '@/common/reduxHooks';
import styles from '@/components/favorites/styles/favorites.module.scss';

export const FavoritesList = () => {
  const favorites = useAppSelector((s) => s.favorites);
  const events = useAppSelector((s) => s.events);
  const list = events.filter((event) => favorites.includes(event.id));

  return (
    <aside className={styles.wrap}>
      <h3>Favorites</h3>
      {list.map((event) => (
        <div key={event.id} className={styles.item}>
          {event.title} - {event.date}
        </div>
      ))}
    </aside>
  );
};
