import CompanyExperience from './CompanyExperience';
import Staff from './Staff';
import BusinessContact from './BusinessContact';
const sitePhotos = [
  {
    src: '/images/company-equipment-yard.jpeg',
    alt: 'People walking past heavy equipment in a construction yard',
  },
  {
    src: '/images/company-aggregate-yard.jpeg',
    alt: 'Two people beside stockpiles of construction aggregates',
  },
  {
    src: '/images/company-site-gathering.jpeg',
    alt: 'Group talking beside construction equipment outdoors',
  },
];
const values=[
['Reliability','We deliver on our commitments and strive to remain a dependable partner to our customers.'],
['Excellence','We maintain high standards in our operations, services, equipment and customer relationships.'],
['Safety','We place the safety of our employees, drivers, operators, customers, equipment and the public at the forefront of our operations.'],
['Integrity','We conduct our business with honesty, transparency, accountability and respect.'],
['Customer Satisfaction','We listen to our customers, understand their needs and provide solutions that deliver value.'],
['Professionalism','We maintain a professional approach in our operations, communication and relationships with customers and partners.'],
['Efficiency','We aim to provide timely and cost-effective services while making the best use of our resources.'],
['Teamwork','We believe in collaboration and recognize that our success depends on the collective efforts of our management, staff, drivers, operators, customers and partners.']
];
export default function CompanyAbout({fullPage=false}){const Heading=fullPage?'h1':'h2';if(!fullPage)return <><section className="section company-introduction" id="about"><div className="company-about-heading"><p className="eyebrow red">ABOUT SIXTUS MOTORS</p><h2>Construction support.<br/>Built on trust.</h2></div><div className="company-story"><p className="company-lead">Sixtus Motors Nigeria Limited is a multifaceted, Nigerian-based construction support and logistics company specializing in the haulage and supply of construction materials.</p><p>Based in Owerri, we support projects with trucks, construction materials and heavy equipment services.</p><a className="text-link" href="/about">More about us ↗</a></div></section><CompanyExperience compact/></>;return <section className="company-about" id="about"><div className="section company-introduction"><div className="company-about-heading"><p className="eyebrow red">ABOUT US / SIXTUS MOTORS NIGERIA LIMITED</p><Heading>Who we are</Heading></div><div className="company-story"><p className="company-lead">Sixtus Motors Nigeria Limited is a multifaceted, Nigerian-based, award-winning construction support and logistics company specializing in the haulage and supply of construction materials.</p><p>Primarily based in Owerri, the company positions itself as a critical partner in the construction industry by providing high-quality heavy-duty trucks for transporting essential site materials, including sand, chippings, asphalt and other aggregates.</p></div></div><section className="section company-core-services"><p className="eyebrow red">CONSTRUCTION SUPPORT &amp; LOGISTICS</p><h2>Core services</h2><div className="values-grid"><article><span className="value-number">01</span><h3>Haulage of construction materials</h3><p>Specialized transport services for materials including sand and chippings.</p></article><article><span className="value-number">02</span><h3>Supply of construction materials</h3><p>Distribution of top-quality materials to construction sites.</p></article><article><span className="value-number">03</span><h3>Trucking services</h3><p>Fleets of modern trucks and heavy equipment for large-scale construction projects.</p></article><article><span className="value-number">04</span><h3>Equipment importation</h3><p>Importation of heavy-duty vehicles, including dump trucks, primarily from China and the United States.</p></article></div></section><section className="section company-details"><div><p className="eyebrow red">KEY COMPANY DETAILS</p><h2>Rooted in Owerri.<br/>Built to support.</h2><dl><div><dt>Established</dt><dd>2021</dd></div><div><dt>Registration</dt><dd>RC-1784631</dd></div><div><dt>Operational hours</dt><dd>Open 24/7 for trucking and logistics services</dd></div></dl><p className="heritage-note">Some company promotional materials trace construction-support heritage to 2001. The company establishment date is 2021.</p></div><div><p className="eyebrow red">HEADQUARTERS &amp; CONTACT</p><BusinessContact/></div></section><div className="company-photo-gallery" id="company-photos"><figure><a href="/images/company-site-visit.webp" target="_blank" rel="noopener noreferrer" aria-label="View construction site group photograph in full"><img src="/images/company-site-visit.webp" width="1080" height="728" alt="Supplied group photograph beside construction equipment" loading="lazy"/></a><figcaption>SIXTUS MOTORS NIGERIA LIMITED</figcaption></figure><figure><a href="/images/company-gathering.webp" target="_blank" rel="noopener noreferrer" aria-label="View truck yard group photograph in full"><img src="/images/company-gathering.webp" width="810" height="1080" alt="Supplied group photograph outdoors with trucks in the background" loading="lazy"/></a><figcaption>SIXTUS MOTORS NIGERIA LIMITED</figcaption></figure></div>
<div className="company-photo-gallery company-site-gallery" id="company-site-photos">
  {sitePhotos.map((photo) => (
    <figure key={photo.src}>
      <a
        href={photo.src}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={'View ' + photo.alt.toLowerCase() + ' in full'}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          width="1080"
          height="719"
          loading="lazy"
          decoding="async"
        />
      </a>
    </figure>
  ))}
</div>
<figure className="company-profile-image"><a href="/images/company-profile.webp" target="_blank" rel="noopener noreferrer" aria-label="View full SIXTUS MOTORS company profile image"><img src="/images/company-profile.webp" width="1080" height="540" alt="SIXTUS MOTORS NIGERIA LIMITED company profile banner showing trucks, heavy equipment, services and supplied business contact information" loading="lazy"/></a><figcaption>Company profile supplied by SIXTUS MOTORS NIGERIA LIMITED. Select the image to view it in full.</figcaption></figure><CompanyExperience/><Staff/><div className="section company-purpose"><article><p className="eyebrow red">01 / OUR VISION</p><h2>Our vision</h2><p>To become a leading and trusted provider of haulage, logistics, construction-material supply and heavy equipment services, recognized for reliability, efficiency, professionalism and excellence.</p></article><article><p className="eyebrow red">02 / OUR MISSION</p><h2>Our mission</h2><p>Our mission is to provide safe, reliable and efficient haulage and logistics solutions, supply quality construction materials and provide dependable heavy equipment for hire. We are committed to meeting our customers’ needs through timely service, professionalism, integrity and a strong commitment to quality.</p></article></div><div className="section company-values"><div className="section-heading"><div><p className="eyebrow red">THE PRINCIPLES BEHIND OUR WORK</p><h2>Our core values</h2></div></div><div className="values-grid">{values.map(([name,text],i)=><article key={name}><span className="value-number">0{i+1}</span><h3>{name}</h3><p>{text}</p></article>)}</div></div><div className="section company-commitment"><div><p className="eyebrow">OUR COMMITMENT</p><h2>Services you<br/>can count on.</h2></div><div><p>At Sixtus Motors Nigeria Limited, we are committed to providing dependable services that our customers can count on. Whether it is the delivery of construction materials or the provision of heavy equipment for a project, we strive to ensure that every service is carried out safely, efficiently and professionally.</p><p>We are committed to continuous improvement, responsible business practices and building long-term relationships based on trust and mutual value.</p><strong className="company-motto">Sixtus Motors Nigeria Limited — WE CAN DO THE BEST.</strong></div></div><div className="section company-mission-statement"><p className="eyebrow red">SIXTUS MOTORS NIGERIA LIMITED</p><h2>Mission statement</h2><p>Our mission is to provide high-quality construction materials at competitive prices while delivering reliable, efficient, and excellent customer service. We are committed to meeting our customers’ needs through integrity, professionalism, timely delivery, and consistent product quality. We strive to build lasting relationships with our customers and business partners while contributing to the development of durable infrastructure and sustainable growth in Nigeria’s construction industry.</p></div></section>}

