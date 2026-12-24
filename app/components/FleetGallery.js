const photos=[['/images/equipment/aggregate-tipper-trailers.webp','Aggregate tipper trailers','Company-supplied photograph: Aggregate tipper trailers'],['/images/equipment/sand-delivery-trucks.webp','Sand delivery trucks','Company-supplied photograph: Sand delivery trucks'],['/images/equipment/heavy-duty-tipper-trailer.webp','Heavy-duty tipper trailer','Company-supplied photograph: Heavy-duty tipper trailer'],['/images/equipment/howo-dump-trucks.webp','HOWO dump trucks','Company-supplied photograph: HOWO dump trucks'],['/images/equipment/howo-haulage-truck.webp','HOWO haulage truck','Company-supplied photograph: HOWO haulage truck'],['/images/equipment/white-diesel-tanker-illustration.webp','Diesel Service Tanker','Generated illustration of a white diesel tanker branded SIXTUS MOTORS NIGERIA LIMITED; capacity awaiting confirmation'],['/images/equipment/bulldozer-on-site.webp','Bulldozer on site','Company-supplied photograph of a bulldozer on site'],['/images/equipment/excavator-on-site.webp','Excavator on site','Company-supplied photograph of an excavator on site'],['/images/materials/company-haulage.webp','Payloader / Wheel loader','Company-supplied wheel loader photograph'],['/images/equipment/excavator.webp','Tracked excavator','Company-supplied XCMG tracked excavator photograph'],['/images/equipment/roller.webp','Compaction roller','Company-supplied XCMG roller photograph'],['/images/equipment/bulldozer.webp','Bulldozer','Company-supplied XCMG bulldozer photograph'],['/images/equipment/asphalt-paver.webp','Asphalt paver','Company-supplied XCMG asphalt paver photograph'],
  [
    '/images/equipment/lowbed-wheel-loader.png',
    'Lowbed equipment transport',
    'Yellow wheel loader secured on a lowbed trailer',
    1080, 720, true,
  ],
  [
    '/images/equipment/xcmg-wheel-loaders.png',
    'XCMG wheel loaders',
    'Yellow XCMG wheel loaders with front buckets in an equipment yard',
    384, 289, true,
  ],
  [
    '/images/equipment/aggregate-loading-truck.png',
    'Aggregate loading',
    'Wheel loader beside a tipper truck at an aggregate stockpile',
    1080, 607, true,
  ],
  [
    '/images/equipment/xcmg-motor-grader.png',
    'XCMG motor grader',
    'Yellow XCMG motor grader parked outdoors',
    1280, 960, true,
  ],
];
const fleet=['HOWO trucks','Trailers','Tractors','HOWO dump truck','Diesel service tanker','Heavy-duty lowbed','ZL50GN XCMG wheel loaders','XEZ15C XCMG excavator','Z15 XCMG grader','XCMG DZOO dozer','Sand dredging machine'];
export default function FleetGallery({fullPage=false}){const Heading=fullPage?'h1':'h2';return <section className="section equipment-section" id="fleet"><div className="section-heading"><div><p className="eyebrow red">TRUCKS &amp; EQUIPMENT</p><Heading>Built for the<br/>work ahead.</Heading></div><div><p className="equipment-intro">Explore our trucks, heavy equipment and machinery for construction, transport and material handling.</p><a className="text-link" href="/contact">Discuss your equipment requirements ↗</a></div></div><div className="equipment-gallery">{photos.map(([src,title,alt,width=1200,height=900,fullImage=false],i)=><figure key={src}><a href={src} target="_blank" rel="noopener noreferrer" aria-label={'View '+title+' photograph in full'}><img src={src} alt={alt} width={width} height={height} className={fullImage?'equipment-photo-full':undefined} loading="lazy" decoding="async"/></a><figcaption><span>{String(i+1).padStart(2,'0')}</span><h3>{title}</h3></figcaption></figure>)}</div><div className="equipment-inventory"><div><p className="eyebrow red">OUR FLEET &amp; MACHINERY</p><h2>The equipment<br/>behind the job.</h2><p>Share the equipment type, project location, intended work and required dates. Confirm availability and specifications with our team before booking.</p></div><ul>{fleet.map((name,i)=><li key={name}><span>{String(i+1).padStart(2,'0')}</span>{name}</li>)}</ul></div></section>}


