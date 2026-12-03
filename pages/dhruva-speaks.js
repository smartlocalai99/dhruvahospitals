import Layout from '@/components/Layout';
import PageHeader from '@/components/PageHeader';
import HealthTips from '@/components/HealthTips';
import InstagramFollowButton from '@/components/instagram/InstagramFollowButton';
import InstagramReels from '@/components/instagram/InstagramReels';
import InstagramWidget from '@/components/instagram/InstagramWidget';
import { INSTAGRAM_REVALIDATE_SECONDS, getInstagramReels } from '@/lib/instagram';
import { VIDEO_REVALIDATE_SECONDS, getLatestVideos } from '@/lib/youtube';
import { breadcrumbSchema, videoObjectSchema } from '@/lib/schema';

// Instagram first (the hospital posts there most), then the doctors' YouTube videos.
export default function DhruvaSpeaksPage({ reels, videos }) {
  return (
    <Layout
      fullTitle="Dhruva Speaks: Health Videos from Kadapa Doctors"
      description="Short videos from our gynaecologist, paediatrician and other doctors on pregnancy, newborn care, IVF and child health, from Dhruva Hospitals, Kadapa."
      jsonLd={[
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Dhruva Speaks', path: '/dhruva-speaks' },
        ]),
        // Videos from the live YouTube feed carry their upload date; the saved fallback list does not.
        ...videos.filter((video) => video.published).map(videoObjectSchema),
      ]}
    >
      <PageHeader
        eyebrow="Dhruva Speaks"
        title="Health Videos from Doctors at Dhruva Hospitals"
        subtitle="Trusted health guidance: expert advice and practical health tips from our medical team in Kadapa."
      />

      <section className="container-page pt-16 sm:pt-20">
        {reels.length > 0 && (
          <div className="mb-16 sm:mb-20">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  Instagram Reels
                </span>
                <h2 className="mt-5 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
                  Watch Our Latest Reels
                </h2>
                <p className="mt-4 max-w-lg text-neutral-500">
                  Short videos from our doctors on Instagram. Tap a reel to play it here.
                </p>
              </div>
              <InstagramFollowButton />
            </div>
            <InstagramReels reels={reels} className="mt-10" />
          </div>
        )}

        <InstagramWidget className="mx-auto max-w-4xl" />
        {reels.length === 0 && (
          <div className="mt-8 flex justify-center">
            <InstagramFollowButton />
          </div>
        )}
      </section>

      <HealthTips className="py-20 sm:py-28" videos={videos} />
    </Layout>
  );
}

export async function getStaticProps() {
  const [reels, videos] = await Promise.all([getInstagramReels(10), getLatestVideos(10)]);
  return {
    props: { reels, videos },
    revalidate: Math.min(INSTAGRAM_REVALIDATE_SECONDS, VIDEO_REVALIDATE_SECONDS),
  };
}
