import SectionHeading from './SectionHeading';

function ContactSection() {
  return (
    <section className="profile-section contact-section" id="contact">
      <SectionHeading>Contact</SectionHeading>
      <address className="contact-card">
        <p><span>Email</span><a href="mailto:Oisin.S.Dillon@gmail.com">Oisin.S.Dillon@gmail.com</a></p>
        <p><span>Mobile</span><a href="tel:+353894300000">089 438 8358</a></p>
      </address>
    </section>
  );
}

export default ContactSection;
