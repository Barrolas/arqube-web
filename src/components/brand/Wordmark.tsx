import styles from "./Wordmark.module.css";

type WordmarkProps = {
  className?: string;
  as?: "span" | "p" | "h1";
};

export function Wordmark({ className, as = "span" }: WordmarkProps) {
  const Tag = as;
  return <Tag className={`${styles.wordmark} ${className ?? ""}`}>Arqube</Tag>;
}
