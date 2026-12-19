export function BrandLogo({ product, className = "" }) {
  return (
    <span className={`haemio-brand ${className}`}>
      <img className="haemio-brand__mark" src="/brand/haemio-mark.svg?v=helix-2" width="120" height="25" alt="haem.io" />
      {product && <span className="haemio-brand__product">{product}</span>}
    </span>
  );
}
