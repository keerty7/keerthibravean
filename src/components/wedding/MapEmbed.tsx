interface Props {
  query: string;
  title: string;
}

const MapEmbed = ({ query, title }: Props) => (
  <div className="rounded overflow-hidden border border-gold-light/30 aspect-video">
    <iframe
      title={title}
      width="100%"
      height="100%"
      style={{ border: 0 }}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${encodeURIComponent(query)}`}
    />
  </div>
);

export default MapEmbed;
