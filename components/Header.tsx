import Link from "next/link";
import { getHeaderContent } from "@/lib/contentful-content";
import styles from "./Header.module.css";

export default async function Header() {
  const { siteTitle, navLinks } = await getHeaderContent();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          {siteTitle}
        </Link>
        <nav className={styles.nav}>
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
