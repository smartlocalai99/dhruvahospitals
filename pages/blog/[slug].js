import BlogArticle from '@/components/blog/BlogArticle';
import { getDoctor, getService, hasProfile } from '@/lib/data';
import { getCategory, getPost, posts } from '@/lib/blog';
import { hasTelugu } from '@/lib/blog-te';

export default function BlogPostPage(props) {
  return <BlogArticle {...props} />;
}

export function getStaticPaths() {
  return { paths: posts.map((post) => ({ params: { slug: post.slug } })), fallback: false };
}

// The 6 articles after this one in its category, wrapping round, so every article is linked from
// six others (taking the first 6 of each category left the later ones linked only from /blog).
function relatedPosts(post, limit = 6) {
  const siblings = posts.filter((item) => item.category === post.category);
  const index = siblings.findIndex((item) => item.slug === post.slug);
  const count = Math.min(limit, siblings.length - 1);
  return Array.from({ length: count }, (_, step) => siblings[(index + 1 + step) % siblings.length]);
}

// Only this article's text is sent to the page; lib/blog is read at build time.
export function getStaticProps({ params }) {
  const post = getPost(params.slug);
  const service = post.service ? getService(post.service) : null;
  const doctor = post.doctor ? getDoctor(post.doctor) : null;
  return {
    props: {
      post: { links: [], sources: [], faqs: [], reviewedOn: null, doctorNote: null, ...post },
      category: getCategory(post.category),
      related: relatedPosts(post).map((item) => ({ slug: item.slug, title: item.title })),
      service: service ? { slug: service.slug, title: service.title } : null,
      doctor: doctor && hasProfile(doctor) ? { slug: doctor.slug, name: doctor.name, title: doctor.title } : null,
      teluguAvailable: hasTelugu(post.slug),
    },
  };
}
