import Link from 'next/link';
import styles from './button.module.css';

/** A navigation action. Use a native button for actions that do not navigate. */
export function ButtonLink({href, children, variant = 'primary', className = '', ...props}) {
  const classes = [styles.button, variant === 'dark' && styles.dark, className].filter(Boolean).join(' ');
  if (/^(mailto:|tel:|https?:)/.test(href)) return <a href={href} className={classes} {...props}>{children}</a>;
  return <Link href={href} className={classes} {...props}>{children}</Link>;
}
