import ContactForm from "../components/ContactForm";
import MapSection from "../components/MapSection";

function Contact() {
  return (
    <>
      <section className="py-16">

        <div className="max-w-4xl mx-auto px-5">

          <h1 className="text-4xl font-bold text-center mb-10">
            Contact Us
          </h1>

          <ContactForm />

        </div>

      </section>

      <MapSection />
    </>
  );
}

export default Contact;