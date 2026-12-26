function ContactArrow() {
  return (
    <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <path d="M5 15 15 5M5 5h10v10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const contactLinks = [
  { label: 'Email', value: 'sixtusmotorsng@gmail.com', href: 'mailto:sixtusmotorsng@gmail.com' },
  { label: 'WhatsApp', value: '09061463001', href: 'https://wa.me/2349061463001', className: 'contact-method-whatsapp' },
  { label: 'Facebook', value: 'Sixtus Motors Nigeria Limited', href: 'https://www.facebook.com/sixtusmotorsng', className: 'contact-method-facebook' },
];

export default function BusinessContact() {
  return (
    <div className="business-contact">
      <address>
        Plot P3 Amakohia/Akwakuma Layout<br />
        (near Living Word Academy)<br />
        Owerri, Imo State, Nigeria
      </address>
      <div className="customer-care">
        <h3>Customer care</h3>
        <a className="contact-call" href="tel:+2349061463001"><span>+234 906 146 3001</span><ContactArrow /></a>
        <a className="contact-call" href="tel:+2349037944273"><span>+234 903 794 4273</span><ContactArrow /></a>
      </div>
      <ul className="contact-links" aria-label="Contact Sixtus Motors">
        {contactLinks.map(({ label, value, href, className = '' }) => {
          const external = href.startsWith('https://');
          return (
            <li key={label}>
              <a className={`contact-method ${className}`} href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                <span className="contact-method-copy"><span className="contact-method-label">{label}</span><span className="contact-method-value">{value}</span></span>
                <span className="contact-method-arrow"><ContactArrow /></span>
                {external && <span className="sr-only"> (opens in a new tab)</span>}
              </a>
            </li>
          );
        })}
      </ul>
      <p className="contact-hours">Open 24/7 for trucking and logistics enquiries.</p>

    </div>
  );
}
