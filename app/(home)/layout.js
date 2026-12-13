import theme from '../../styles/tokens.module.css';
import styles from '../../styles/site.module.css';
import { metadata } from '../../lib/metadata';
export { metadata };
export default function Layout({children}) { return <html lang="nn"><body className={`${theme.theme} ${styles.site}`}>{children}</body></html>; }
