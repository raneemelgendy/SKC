import { T, useLang } from '../i18n.jsx';
import PageHero from '../components/PageHero.jsx';

export default function Legal({ kind }) {
  const { t } = useLang();
  const L = T.legal;
  const title = kind === 'privacy' ? L.privacyTitle : L.termsTitle;
  const sections = kind === 'privacy' ? L.privacySections : L.termsSections;
  return (
    <>
      <PageHero title={title} />
      <section className="container-x max-w-3xl py-10">
        {sections.map(([h, p], i) => (
          <div key={i} className="mb-6">
            <h2 className="text-xl font-bold">{t(h)}</h2>
            <p className="mt-2 leading-relaxed text-ink/90">{t(p)}</p>
          </div>
        ))}
      </section>
    </>
  );
}
