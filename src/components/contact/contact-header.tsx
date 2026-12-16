// Heading and intro text at the top of the contact page.
export function ContactHeader() {
  return (
    <header className="bg-moss">
      <div className="shell py-12 md:py-16">
        <h1 className="heading-page text-ink">Get In Touch</h1>
        <p className="mt-3 max-w-2xl text-lg text-stone">
          Questions about an event, your account, or a campsite? Send us a message and we will get back to you.
        </p>
      </div>
    </header>
  );
}
