function MapSection() {
  return (
    <section className="py-12">

      <h2 className="text-3xl font-bold text-center mb-8">
        Find Us
      </h2>

      <div className="max-w-6xl mx-auto px-5">
        <iframe
  title="Google Maps"
  src="https://maps.google.com/maps?q=Coimbatore&t=&z=13&ie=UTF8&iwloc=&output=embed"
  width="100%"
  height="400"
  style={{ border: 0 }}
  loading="lazy"
>      </iframe>
      </div>

    </section>
  );
}

export default MapSection;