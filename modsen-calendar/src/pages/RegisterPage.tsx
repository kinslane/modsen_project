import { RegisterForm } from '@/components/auth/RegisterForm';
import { AuthLayout } from '@/layouts/AuthLayout';
import styles from '@/layouts/AuthLayout.module.scss';

export const RegisterPage = () => (
  <AuthLayout>
    <h1 className={styles.title}>Register</h1>
    <RegisterForm />
  </AuthLayout>
);
