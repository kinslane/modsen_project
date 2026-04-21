import { ReactNode } from 'react';
import { useAppDispatch } from '@/common/reduxHooks';
import { clearUser } from '@/store/authSlice';
import { logoutUser } from '@/api/firebaseAuth';
import { Button } from '@/components/common/Button';
import { Sidebar } from '@/components/sidebar/Sidebar';
import styles from '@/layouts/MainLayout.module.scss';

export const MainLayout = ({ children }: { children: ReactNode }) => {
  const dispatch = useAppDispatch();
  return (
    <div className="container">
      <div className={styles.layout}>
        <Sidebar />
        <main className={styles.contentCard}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginBottom: 12 }}>
            <Button
              onClick={async () => {
                if (window.confirm('Logout?')) {
                  await logoutUser();
                  dispatch(clearUser());
                }
              }}
            >
              Logout
            </Button>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
};
