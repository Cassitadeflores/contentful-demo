import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>&copy; {year} Contentful Demo. All rights reserved.</p>
        <div className={styles.links}>
          <a href="https://www.contentful.com" target="_blank" rel="noopener noreferrer">
            Contentful
          </a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
