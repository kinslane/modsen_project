import { ReactNode } from 'react';
import { useAppDispatch, useAppSelector } from '@/common/reduxHooks';
import { clearUser } from '@/store/authSlice';
import { logoutUser } from '@/api/firebaseAuth';
import { Button } from '@/components/common/Button';
import { Sidebar } from '@/components/sidebar/Sidebar';
import styles from '@/layouts/MainLayout.module.scss';

export const MainLayout = ({ children }: { children: ReactNode }) => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  return (
    <div className="container">
      <div className={styles.layout}>
        <Sidebar />
        <main className={styles.contentCard}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginBottom: 12 }}>
            {user ? <span>{user.email}</span> : null}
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
