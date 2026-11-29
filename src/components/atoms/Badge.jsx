// Átomo: insignia visual para categorías o estado.
function Badge({ children, variant = 'secondary' }) {
  return <span className={`badge text-bg-${variant}`}>{children}</span>;
}

export default Badge;