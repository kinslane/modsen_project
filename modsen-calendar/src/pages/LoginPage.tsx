import { LoginForm } from '@/components/auth/LoginForm';
import { AuthLayout } from '@/layouts/AuthLayout';
import styles from '@/layouts/AuthLayout.module.scss';

export const LoginPage = () => (
  <AuthLayout>
    <h1 className={styles.title}>Login</h1>
    <LoginForm />
  </AuthLayout>
);
