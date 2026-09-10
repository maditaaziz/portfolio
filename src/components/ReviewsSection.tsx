import Image from "next/image";
import Link from "next/link";

/* ── Review card ── */
function ReviewCard({
  paragraphs,
  author,
}: {
  paragraphs: string[];
  author: string;
}) {
  return (
    <div className="relative bg-bg-white/70 backdrop-blur-sm rounded-3xl p-8 lg:p-10 shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* opening quotation mark (German, low) */}
      <span
        aria-hidden
        className="block font-heading text-6xl leading-none text-primary/25 select-none -mt-5"
      >
        &bdquo;
      </span>
      <blockquote className="mt-2 space-y-4 font-body text-text-dark leading-relaxed text-base lg:text-lg">
        {paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </blockquote>
      <div className="mt-6 pt-4 border-t border-primary/15">
        <p className="font-heading text-lg text-primary leading-tight">
          {author}
        </p>
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  return (
    <section className="bg-bg-warm">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Hero - H1 + Intro */}
        <div className="pt-12 sm:pt-16 lg:pt-24 pb-10 lg:pb-14 max-w-3xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading text-primary leading-tight">
            Referenzen
          </h1>
          <p className="mt-6 sm:mt-8 font-body text-text-dark leading-relaxed text-base lg:text-lg">
            Was Autorinnen und Autoren über die Zusammenarbeit mit mir sagen. Ein
            paar Stimmen aus gemeinsamen Buchprojekten – von der ersten Idee bis
            zur fertigen Veröffentlichung.
          </p>
        </div>

        {/*
          Reviews + photo — two packed columns on desktop, one stack on mobile.

          The DOM groups the cards by DESKTOP column, so each column packs
          normally at lg: cards butt up against each other with no empty rows.

          Below lg, each column wrapper is `display: contents`, which drops it
          out of the box tree so all six cards become direct children of the
          single-column grid. That makes them siblings, so `order-*` can
          interleave them into the mobile reading order:
            Elisabeth → Denise → Magdalena → Emin → Christina → photo
          At lg the wrappers are blocks again and `order` stops applying, so
          the desktop and mobile orders can be changed independently.
        */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
          {/* ── Left column — Elisabeth, Magdalena, Christina ── */}
          <div className="contents lg:block lg:space-y-10">
            {/* mobile 1st */}
            <div className="order-1">
              <ReviewCard
                author="Elisabeth Wittauer – mindmess"
                paragraphs={[
                  "Ich kann Madita als Lektorin und Korrektorin von Herzen weiterempfehlen. Sie hat mich bei meinem ersten Roman Behind Bloody Shadows begleitet und mit ihrem Lektorat und Korrektorat unglaublich unterstützt. Schon nach kurzer Zeit hatte sie meinen Schreibstil verstanden und ihr Feedback genau darauf abgestimmt. Sie hat mir viele wertvolle Tipps zur Satzstellung gegeben und ist dabei immer auf meine eigene Stimme als Autorin eingegangen, statt sie verändern zu wollen.",
                  "Besonders beeindruckt hat mich, wie tief sie in die Geschichte eingetaucht ist. Sie hat genau die richtigen Fragen gestellt, um Figuren, Szenen und Aussagen noch stärker herauszuarbeiten. Gleichzeitig hatte sie immer den Blick fürs große Ganze, ohne die kleinen Details aus den Augen zu verlieren. Selbst winzige Unstimmigkeiten in der Story oder Kontinuitätsfehler sind ihr aufgefallen.",
                  "Die Zusammenarbeit war von Anfang an sehr angenehm, vertrauensvoll und professionell. Ich habe mich jederzeit verstanden, ernst genommen und bestens begleitet gefühlt. Ihr Feedback war ehrlich, konstruktiv und immer mit dem Ziel, das Beste aus meinem Manuskript herauszuholen.",
                  "Dass ich sie inzwischen auch bei meinem zweiten Buchprojekt an meiner Seite habe, spricht für sich. Sie kennt die Zusammenhänge, denkt mit und bringt genau die Aufmerksamkeit und Sorgfalt mit, die ein Manuskript braucht. Ich würde sie jederzeit anderen Autor:innen empfehlen und freue mich auf die weitere Zusammenarbeit.",
                ]}
              />
            </div>

            {/* mobile 2nd */}
            <div className="order-2">
              <ReviewCard
                author="Denise Denk"
                paragraphs={[
                  "Die Zusammenarbeit mit Madita war nicht nur professionell, sondern auch persönlich sehr angenehm. Ich hatte jederzeit das Gefühl, dass sie mein Manuskript, meinen Stil und meine Geschichte dahinter wirklich versteht. Ihre ehrlichen Rückmeldungen, ihr feines Gespür und ihr Blick fürs Detail haben meinen Text spürbar verbessert, ohne ihm seine eigene Stimme zu nehmen.",
                ]}
              />
            </div>

            {/* mobile 5th */}
            <div className="order-5">
              <ReviewCard
                author="Christina-Maria Husada"
                paragraphs={[
                  "Im Rahmen meiner wissenschaftlichen Publikationen zur jiddischen Literatur hat mich Madita als Lektorin und Korrektorin begleitet. In der Zusammenarbeit mit Madita schätze ich vor allem ihre Professionalität und Offenheit. Sie kennt die Anforderungen des Zielpublikums an den Text ebenso wie meinen aktuellen Standpunkt als Autorin im Schaffensprozess und es gelingt ihr stets taktvoll, an der richtigen Stelle konstruktive Lösungsvorschläge einzubringen. Dadurch ermöglicht sie eine inhaltliche und stilistische Weiterentwicklung des Textes, die auf einem offenen Austausch auf Augenhöhe beruht. Madita ist darüber hinaus äußerst gewissenhaft, zuverlässig und engagiert.",
                  "Ich bin sehr dankbar für die professionelle Zusammenarbeit und empfehle Madita jederzeit mit Freude weiter.",
                ]}
              />
            </div>
          </div>

          {/* ── Right column — photo, Denise, Emin ── */}
          <div className="contents lg:block lg:space-y-10">
            {/* Framed photo — top right on desktop, last on mobile */}
            <div className="flex justify-center order-6">
              <div className="relative m-5">
                {/* Corner accent — L-shape at top-left */}
                <div className="absolute -top-5 -left-5 w-4/5 h-4/5 border-t-[3px] border-l-[3px] border-primary pointer-events-none" />
                {/* Corner accent — L-shape at bottom-right */}
                <div className="absolute -bottom-5 -right-5 w-4/5 h-4/5 border-b-[3px] border-r-[3px] border-primary pointer-events-none" />

                {/* Photo (portrait 3:4) */}
                <div className="relative w-[280px] sm:w-[320px] lg:w-[360px] aspect-[3/4] overflow-hidden rounded">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/rezensionen.jpeg`}
                    alt="Madita Anna auf der Buchmesse im Gespräch mit Leserinnen"
                    fill
                    className="object-cover scale-[1.25] object-center"
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 320px, 360px"
                  />
                </div>
              </div>
            </div>

            {/* mobile 3rd */}
            <div className="order-3">
              <ReviewCard
                author="Magdalena Laube"
                paragraphs={[
                  "Madita hat mich über mehrere Monate hinweg bei meinem Buchprojekt begleitet und dabei nicht nur fachlich, sondern auch menschlich einen ganz besonderen Unterschied gemacht. Ihre Arbeit ist hochprofessionell, unglaublich engagiert und voller Herzblut.",
                  "Was ich an Madita besonders schätze: Sie liest einen Text nicht einfach nur Korrektur – sie fühlt sich in ihn hinein. Sie versteht die Worte, die Botschaft und die Emotion dahinter und hat dadurch immer genau die richtigen Impulse, Ideen und wertvollen Ratschläge zur Hand. Ihre Anmerkungen haben meinen Text an vielen Stellen noch klarer, stimmiger und stärker gemacht.",
                  "Dabei ist die Zusammenarbeit mit ihr stets wertschätzend, zuverlässig und auf Augenhöhe. Man merkt einfach, dass sie liebt, was sie tut, und mit ganzem Herzen dabei ist.",
                  "Ich kann Madita von Herzen jedem empfehlen, der sein Buchprojekt in professionelle und zugleich einfühlsame Hände geben möchte. Eine absolute Empfehlung!",
                ]}
              />
            </div>

            {/* mobile 4th */}
            <div className="order-4">
              <ReviewCard
                author="Emin Ch. Chasan"
                paragraphs={[
                  "Die Zusammenarbeit mit Madita habe ich als durchweg positiv erlebt. Sie hat sehr professionell gearbeitet, war jederzeit zuverlässig und die Kommunikation war immer unkompliziert und angenehm. Ich habe mich während des gesamten Prozesses gut aufgehoben und bestens betreut gefühlt.",
                  "Besonders geschätzt habe ich die strukturierte Arbeitsweise, ihr Engagement und ihre freundliche Art. Aus diesem Grund habe ich mich auch entschieden, ihr die Lektorats- und Korrektoratsarbeit meiner beiden Bücher „Regentropfen“ und „Der Feind in meinem Gehirn“ anzuvertrauen. Das zeigt, wie sehr ich ihre Arbeit schätze und wie groß mein Vertrauen in ihre Kompetenz ist.",
                  "Ich würde jederzeit wieder mit Madita zusammenarbeiten und kann sie uneingeschränkt weiterempfehlen.",
                ]}
              />
            </div>
          </div>
        </div>

        {/* CTA — left aligned */}
        <div className="pt-14 lg:pt-20 pb-16 lg:pb-24 max-w-2xl">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading text-primary leading-tight">
            Lust auf eine Zusammenarbeit?
          </h2>
          <p className="mt-4 font-body text-text-dark leading-relaxed text-base lg:text-lg">
            Ich freue mich darauf, dein Buchprojekt kennenzulernen. Schreib mir
            gern für ein unverbindliches Gespräch.
          </p>
          <Link
            href="/contact"
            className="inline-block mt-6 px-8 py-3 bg-primary text-text-light font-body font-semibold text-sm lg:text-base rounded-full hover:bg-primary-light hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            Kontakt
          </Link>
        </div>
      </div>
    </section>
  );
}
