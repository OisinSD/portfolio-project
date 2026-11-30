import SectionHeading from './SectionHeading';

function ContactSection() {
  return (
    <section className="profile-section contact-section" id="contact">
      <SectionHeading>Contact</SectionHeading>
      <address className="contact-card">
        <p><span>Email</span><a href="mailto:Oisin.S.myemail@gmail.com">Oisin.S.myemail@gmail.com</a></p>
        <p><span>Mobile</span><a href="tel:+353894300000">089 430 0000</a></p>
      </address>
    </section>
  );
}

export default ContactSection;
