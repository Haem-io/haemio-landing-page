import styles from './products.module.css';

export const metadata = {
  title: 'Products & Sign In',
  description: 'Sign-in links and access information for haem.io products.',
  alternates: { canonical: '/products' },
  openGraph: {
    title: 'Products & Sign In | Haem.io',
    description: 'Sign-in links and access information for haem.io products.',
    url: '/products',
  },
};

const products = [
  {
    name: 'Cambodia',
    description: 'AML records and cohort queries.',
    access: 'Account required',
    href: 'https://haem-io-cambodia-383b70eaf686.herokuapp.com/',
  },
  {
    name: 'MDT platform',
    description: 'Multidisciplinary team meetings and outcomes.',
    access: 'Staging · invited users',
    href: 'https://haem-io-mdt-staging-99411f69a7a5.herokuapp.com/',
  },
  {
    name: 'haemOS',
    description: 'Referral, results and reporting workflow.',
    access: 'Sandbox · restricted access',
    href: 'https://haemos-pov-279bed52b47e.herokuapp.com/',
  },
  {
    name: 'Haem.io Diagnostic',
    description: 'Report review and haematology decision support.',
    access: 'Account required',
    href: 'https://haem-io-frontend-eu-308f1b6d4eb1.herokuapp.com/',
  },
];

export default function ProductsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.intro}>
        <h1>Products &amp; sign in</h1>
        <p>Open a haem.io application.</p>
      </div>

      <table className={styles.directory}>
        <caption className={styles.srOnly}>Haem.io products and access links</caption>
        <thead>
          <tr><th scope="col">Product</th><th scope="col">Access</th><th scope="col"><span className={styles.srOnly}>Link</span></th></tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.name}>
              <th scope="row"><span className={styles.name}>{product.name}</span><span className={styles.description}>{product.description}</span></th>
              <td className={styles.access}>{product.access}</td>
              <td className={styles.linkCell}>
                <a href={product.href} target="_blank" rel="noopener noreferrer" className={styles.action} aria-label={`Open ${product.name} (opens in a new tab)`}>Open</a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
