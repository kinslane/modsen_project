import { Calendar } from '@/components/calendar/Calendar';
import { FavoritesList } from '@/components/favorites/FavoritesList';
import { MainLayout } from '@/layouts/MainLayout';
import styles from '@/pages/CalendarPage.module.scss';

export const CalendarPage = () => (
  <MainLayout>
    <div className={styles.layout}>
      <Calendar />
      <FavoritesList />
    </div>
  </MainLayout>
);
