export function BrandLogo({ product, className = "" }) {
  return (
    <span className={`haemio-brand ${className}`}>
      <img className="haemio-brand__mark" src="/brand/haemio-mark.svg" width="30" height="36" alt="" aria-hidden="true" />
      <span className="haemio-brand__copy">
        <span className="haemio-brand__name">haem<span>.io</span></span>
        {product && <span className="haemio-brand__product">{product}</span>}
      </span>
    </span>
  );
}
