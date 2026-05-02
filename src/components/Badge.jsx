export default function Badge({ children, color = 'blue', className = '' }) {
  return (
    <span className={`badge badge-${color} ${className}`}>
      {children}
    </span>
  );
}
