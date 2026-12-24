const destination = 'Sixtus Motors Nigeria Limited, Plot P3 Amakohia/Akwakuma Layout, Owerri, Imo State, Nigeria';
const locationQuery = encodeURIComponent(destination);
const placeId = 'ChIJI1YthrJXQhARBRCoBNLxtks';
const embedUrl = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31770.276397592595!2d7.0309493!3d5.5213519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104257b2862d5623%3A0x4bb6f1d204a81005!2sSixtus%20Motors%20Nigeria%20Limited!5e0!3m2!1sen!2sng!4v1798119686676!5m2!1sen!2sng';

export default function LocationMap() {
  return (
    <div className="location-map">
      <iframe
        title="Locate Sixtus Motors Nigeria Limited in Owerri"
        src={embedUrl}
        width="1200"
        height="400"
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <a
        className="map-directions"
        href={'https://www.google.com/maps/dir/?api=1&destination=' + locationQuery + '&destination_place_id=' + placeId}
        target="_blank"
        rel="noopener noreferrer"
      >
        Get directions in Google Maps <span aria-hidden="true">↗</span>
      </a>
    </div>
  );
}
