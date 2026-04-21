import { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from '@/layouts/AuthLayout.module.scss';

export const AuthLayout = ({ children }: { children: ReactNode }) => (
  <div className={`container ${styles.wrap}`}>
    <nav className={styles.links}>
      <Link to="/login">Login</Link>
      <Link to="/register">Register</Link>
    </nav>
    <div className={styles.card}>{children}</div>
  </div>
);
