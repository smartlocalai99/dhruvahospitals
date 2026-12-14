import Link from 'next/link';
import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import { ArrowRightIcon } from '@/components/Icons';
import { getPost } from '@/lib/blog';
import { blogTe, teBlogSlugs } from '@/lib/blog-te';
import { formatDate } from '@/lib/guide-languages';
import { site, absoluteUrl } from '@/lib/site';
import { breadcrumbSchema } from '@/lib/schema';

// Telugu health articles (/te/blog): the articles in lib/blog-te.js.
export default function TeluguBlogIndexPage({ items }) {
  return (
    <Layout
      fullTitle="ఆరోగ్య వ్యాసాలు తెలుగులో | ధ్రువ హాస్పిటల్స్, కడప"
      description="గర్భధారణ, ప్రసవం, సంతాన సాఫల్యం (IVF), PCOD, తెల్లబట్ట, పిల్లల అత్యవసర లక్షణాలు, టీకాలపై ధ్రువ హాస్పిటల్స్, కడప నుంచి తెలుగులో సులభమైన సమాచారం."
      ogLocale="te_IN"
      jsonLd={[
        {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'ధ్రువ హాస్పిటల్స్ ఆరోగ్య వ్యాసాలు',
          url: absoluteUrl('/te/blog'),
          inLanguage: 'te-IN',
          publisher: { '@id': `${site.url}/#hospital` },
        },
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'ఆరోగ్య వ్యాసాలు', path: '/te/blog' },
        ]),
      ]}
    >
      <div lang="te" className="telugu-page">
        <PageHeader
          eyebrow="ఆరోగ్య వ్యాసాలు"
          title="తెలుగులో ఆరోగ్య వ్యాసాలు"
          subtitle="కుటుంబాలు మమ్మల్ని ఎక్కువగా అడిగే ప్రశ్నలకు స్పష్టమైన సమాధానాలు."
        />
        <section className="container-page py-16 sm:py-20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link href="/te/guides" className="text-link">
              రోగుల మార్గదర్శులు
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/blog" hrefLang="en-IN" className="text-link">
              All articles in English
              <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/te/blog/${item.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-neutral-200 p-6 transition-colors hover:border-navy-300 hover:bg-navy-50/50"
                >
                  <h2 className="text-lg font-semibold leading-snug text-neutral-950 group-hover:text-navy-700">{item.title}</h2>
                  <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-neutral-600">{item.answer}</p>
                  <p className="mt-auto pt-4 text-xs text-neutral-500">
                    <time dateTime={item.updatedOn}>{formatDate(item.updatedOn, 'te')}</time>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Layout>
  );
}

export function getStaticProps() {
  const items = teBlogSlugs.map((slug) => ({
    slug,
    title: blogTe[slug].title,
    answer: blogTe[slug].answer,
    updatedOn: getPost(slug).updatedOn,
  }));
  return { props: { items } };
}
