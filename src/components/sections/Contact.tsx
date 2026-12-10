import { Reveal, Section, SectionHeader } from '../primitives'
import ContactForm from './contact/ContactForm'
import DirectChannels from './contact/DirectChannels'

export default function Contact() {
  return (
    <Section id="contact" className="border-t border-white/8" padding="pt-16 pb-24 lg:pt-20 lg:pb-28">
      <SectionHeader
        title="Let's talk"
        lead="I am open to engineering roles and to freelance web, mobile and UEFN work. Either way, the fastest route is the form or a direct email."
      />

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-14">
        <Reveal>
          <DirectChannels />
        </Reveal>

        {/* One block, so no field moves under a cursor already on it. */}
        <Reveal delay={0.08}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
