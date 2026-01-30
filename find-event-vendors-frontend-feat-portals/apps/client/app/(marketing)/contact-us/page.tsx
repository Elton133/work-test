import ReusableHero from "../components/ReusableHero"
import ContactForm from "./components/contact-form"

export const metadata = {
  title: "Contact Us - Find Event Vendors",
  description:
    "Get in touch with Find Event Vendors. Have questions? We'd love to hear from you. Submit your inquiry and we'll respond promptly.",
}

const ContactUsPage = () => {
  return (
    <main>
      <ReusableHero title="Let’s Connect!" background='bg-linear-to-br from-[#600FD7] to-[#9CD7FF]'/>
      <section className="max-w-6xl mx-auto my-12 px-4">
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-4">Contact Us</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Have a question, suggestion, or partnership idea? Our team is here to help — we usually reply within 24 hours.
          </p>
          <ContactForm />
        </section>
      </section>
    </main>
  )
}

export default ContactUsPage
