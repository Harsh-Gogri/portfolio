import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata = {
  title: "404 — Page Not Found | Harsh Gogri",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.code}>404</h1>
        <p className={styles.description}>
          The link may be broken, or the page might have been moved.
        </p>
        <div className={styles.actions}>
          <Link href="/" className={styles.primaryLink}>
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
