import { getFooterContent } from "@/lib/contentful-content";
import styles from "./Footer.module.css";

export default async function Footer() {
  const { copyrightText, links } = await getFooterContent();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>{copyrightText}</p>
        <div className={styles.links}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
