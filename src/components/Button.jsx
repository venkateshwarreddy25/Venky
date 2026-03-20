import styles from './Button.module.css';

export default function Button({ children, variant = 'primary', href, onClick, target, rel, className = '' }) {
  const cls = `${styles.btn} ${styles[variant]} ${className}`;
  if (href) {
    return <a href={href} className={cls} target={target} rel={rel}>{children}</a>;
  }
  return <button className={cls} onClick={onClick}>{children}</button>;
}
