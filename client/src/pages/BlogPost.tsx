import { useRoute, Link } from 'wouter';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { useTranslation } from '@/contexts/I18nContext';

export default function BlogPostPage() {
  const { t } = useTranslation();
  const [, params] = useRoute('/blog/:slug');

  // Mock data - in production would use: trpc.blog.getBySlug.useQuery({ slug: params?.slug || '' })
  const post = {
    id: '1',
    title: '5 Trends in Cloud Computing in 2024',
    slug: '5-trends-cloud-computing-2024',
    content: `
# Cloud Computing Evolution

Cloud computing continues to evolve rapidly, transforming how businesses operate and deliver services. Here are the key trends shaping the industry in 2024.

## 1. Serverless Architecture

Serverless computing is becoming mainstream, allowing developers to focus on code without managing infrastructure. This approach reduces operational overhead and enables automatic scaling.

## 2. Multi-Cloud Strategies

Organizations are increasingly adopting multi-cloud strategies to avoid vendor lock-in and optimize costs. This trend requires sophisticated management tools and expertise.

## 3. Edge Computing

Edge computing brings computation closer to data sources, reducing latency and bandwidth usage. This is critical for IoT applications and real-time processing.

## 4. AI and Machine Learning Integration

Cloud providers are integrating more AI/ML capabilities, making advanced analytics accessible to businesses of all sizes.

## 5. Enhanced Security Measures

With increasing cyber threats, cloud security is more important than ever. Zero-trust architectures and advanced encryption are becoming standard.

## Conclusion

These trends indicate a maturing cloud ecosystem that prioritizes flexibility, security, and performance. Businesses should stay informed and adapt their strategies accordingly.
    `,
    author: 'Sarah Johnson',
    category: 'Cloud Computing',
    image: null,
    publishedAt: new Date('2024-01-15'),
  };

  return (
    <div className="py-20">
      <div className="container-narrow">
        <Link href="/blog">
          <Button variant="ghost" size="sm" className="mb-8">
            <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
            {t('blog.back_to_blog')}
          </Button>
        </Link>

        <article>
          <header className="mb-8">
            <div className="mb-4">
              <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                {post.category}
              </span>
            </div>
            <h1 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center">
                <User className="mr-2 h-4 w-4" aria-hidden="true" />
                {post.author}
              </span>
              <span className="inline-flex items-center">
                <Calendar className="mr-2 h-4 w-4" aria-hidden="true" />
                {formatDate(post.publishedAt)}
              </span>
            </div>
          </header>

          <div className="prose prose-lg max-w-none">
            {post.content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('# ')) {
                return <h1 key={index} className="mb-4 mt-8 font-heading text-3xl font-bold">{paragraph.slice(2)}</h1>;
              } else if (paragraph.startsWith('## ')) {
                return <h2 key={index} className="mb-3 mt-6 font-heading text-2xl font-semibold">{paragraph.slice(3)}</h2>;
              } else if (paragraph.trim()) {
                return <p key={index} className="mb-4 text-muted-foreground">{paragraph}</p>;
              }
              return null;
            })}
          </div>
        </article>

        <div className="mt-12 border-t border-border pt-8">
          <h2 className="mb-4 font-heading text-2xl font-bold text-foreground">
            {t('blog.continue_reading')}
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Link href="/blog/choose-right-it-solution">
              <a className="block rounded-lg border border-border p-4 transition-colors hover:bg-secondary focus-outline">
                <h3 className="mb-2 font-semibold text-foreground">How to Choose the Right IT Solution</h3>
                <p className="text-sm text-muted-foreground">A comprehensive guide for businesses</p>
              </a>
            </Link>
            <Link href="/blog/cloud-security-best-practices">
              <a className="block rounded-lg border border-border p-4 transition-colors hover:bg-secondary focus-outline">
                <h3 className="mb-2 font-semibold text-foreground">Cloud Security Best Practices</h3>
                <p className="text-sm text-muted-foreground">Essential security tips</p>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
