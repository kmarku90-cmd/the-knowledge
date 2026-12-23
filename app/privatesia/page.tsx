
import Link from "next/link";

export default function Privacy() {
  return (
    <main className="min-h-screen bg-white px-6 py-12 text-neutral-900">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm underline">
          ← Kthehu në faqen kryesore
        </Link>

        <section className="mt-20">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            Informacion ligjor
          </p>

          <h1 className="mt-4 text-5xl font-bold tracking-tight">
            Politika e Privatësisë
          </h1>

          <p className="mt-6 text-sm text-neutral-500">
            Përditësuar së fundmi: Dhjetor 2026
          </p>

          <div className="mt-12 space-y-10 text-neutral-700 leading-relaxed">
            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                1. Hyrje
              </h2>
              <p className="mt-3">
                Mirë se vini në KOLOSEUM. Ne respektojmë privatësinë
                tuaj dhe synojmë të mbrojmë çdo informacion personal
                që mund të ndani gjatë përdorimit të kësaj faqeje
                interneti.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                2. Informacioni që mbledhim
              </h2>
              <p className="mt-3">
                Mund të mbledhim informacion që ju e jepni
                vullnetarisht, si emri ose adresa juaj e email-it
                kur na kontaktoni. Gjithashtu, mund të përpunohen
                të dhëna teknike bazë përmes shërbimeve të hostimit
                dhe mjeteve të analizës së faqes, nëse këto përdoren.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                3. Si e përdorim informacionin
              </h2>
              <p className="mt-3">
                Informacioni mund të përdoret për t&apos;iu përgjigjur
                kërkesave tuaja, për të mirëmbajtur funksionimin
                e faqes, për të përmirësuar përmbajtjen dhe për të
                kuptuar mënyrën se si vizitorët e përdorin atë.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                4. Cookies
              </h2>
              <p className="mt-3">
                Faqja mund të përdorë cookies ose teknologji të
                ngjashme për funksionimin e saj dhe, nëse aktivizohen,
                për analizimin e trafikut. Ju mund të menaxhoni
                cookies përmes cilësimeve të shfletuesit tuaj.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                5. Shërbimet e palëve të treta
              </h2>
              <p className="mt-3">
                Mund të përdorim shërbime të palëve të treta për
                hostimin, analizimin ose funksione të tjera të faqes.
                Këto shërbime mund të përpunojnë të dhëna sipas
                politikave të tyre të privatësisë.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                6. Siguria e të dhënave
              </h2>
              <p className="mt-3">
                Ne marrim masa të arsyeshme për të mbrojtur
                informacionin e dërguar përmes kësaj faqeje.
                Megjithatë, asnjë transmetim ose sistem ruajtjeje
                në internet nuk mund të garantohet plotësisht i sigurt.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-neutral-900">
                7. Të drejtat tuaja
              </h2>
              <p className="mt-3">
                Në varësi të legjislacionit të zbatueshëm për
                mbrojtjen e të dhënave personale, ju mund të keni
                të drejtën të kërkoni akses, korrigjim ose fshirje
                të informacionit tuaj personal.
              </p>
            </section>

           
<section>
  <h2 className="text-xl font-semibold text-neutral-900">
    8. Kontakt
  </h2>
  <p className="mt-3">
    Për pyetje lidhur me këtë Politikë të Privatësisë,
    mund të na kontaktoni përmes adresës së email-it:
  </p>
  <a
    href="mailto:koloseumofficial@gmail.com"
    className="mt-2 inline-block underline"
  >
    koloseumofficial@gmail.com
  </a>
</section>

          </div>
        </section>
      </div>
    </main>
  );
}
