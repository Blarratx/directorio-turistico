export default function ImageWrapper({ children, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-lg ${className}`}>
      {children}
    </div>
  );
}
