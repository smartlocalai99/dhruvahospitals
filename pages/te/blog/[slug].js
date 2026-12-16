import BlogArticle from '@/components/blog/BlogArticle';
import { getDoctor, getService, hasProfile } from '@/lib/data';
import { getCategory, getPost } from '@/lib/blog';
import { blogCategoriesTe, blogTe, teBlogDates, teBlogSlugs } from '@/lib/blog-te';
import { servicesTe, teServicePath } from '@/lib/services-te';

export default function TeluguBlogPostPage(props) {
  return <BlogArticle lang="te" {...props} />;
}

export function getStaticPaths() {
  return { paths: teBlogSlugs.map((slug) => ({ params: { slug } })), fallback: false };
}

// The Telugu text (lib/blog-te.js) over the English article's doctor, service and sources. The page has
// its own dates, and its title tag comes from the Telugu title (the English fullTitle is dropped).
// "Read next" links point to English pages, so they are left out here.
export function getStaticProps({ params }) {
  const english = getPost(params.slug);
  const te = blogTe[params.slug];
  const category = getCategory(english.category);
  const service = english.service ? getService(english.service) : null;
  const doctor = english.doctor ? getDoctor(english.doctor) : null;
  return {
    props: {
      post: {
        faqs: [],
        sources: [],
        reviewedOn: null,
        doctorNote: null,
        ...english,
        fullTitle: null,
        ...teBlogDates(params.slug),
        ...te,
        links: [],
      },
      category: { ...category, label: blogCategoriesTe[english.category] || category.label },
      related: teBlogSlugs
        .filter((slug) => slug !== params.slug)
        .map((slug) => ({ slug, title: blogTe[slug].title })),
      service: service
        ? servicesTe[service.slug]
          ? { slug: service.slug, title: servicesTe[service.slug].title, path: teServicePath(service.slug) }
          : { slug: service.slug, title: service.title }
        : null,
      doctor: doctor && hasProfile(doctor) ? { slug: doctor.slug, name: doctor.name, title: doctor.title } : null,
    },
  };
}
