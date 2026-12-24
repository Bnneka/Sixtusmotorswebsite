import Image from 'next/image';

export default function ServicesImage() {
  return (
    <div className="services-image">
      <Image
        src="/images/materials/material-supply-yard-excavator.png"
        alt="Illustrative materials yard with a Sixtus Motors-branded excavator, graded granite chippings, sharp sand and red laterite soil"
        fill
        sizes="(max-width: 620px) 88vw, 90vw"
      />
    </div>
  );
}
