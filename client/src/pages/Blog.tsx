import { Link } from 'wouter';
import { Calendar, User, ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';
import { useTranslation } from '@/contexts/I18nContext';

export default function BlogPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Mock data - in production would use: trpc.blog.list.useQuery({})
  const blogPosts = [
    {
      id: '1',
      title: '5 Trends in Cloud Computing in 2024',
      slug: '5-trends-cloud-computing-2024',
      excerpt: 'Discover the latest trends shaping the future of cloud computing, from serverless architecture to edge computing.',
      author: 'Sarah Johnson',
      category: 'Cloud Computing',
      image: null,
      publishedAt: new Date('2024-01-15'),
    },
    {
      id: '2',
      title: 'How to Choose the Right IT Solution for Your Business',
      slug: 'choose-right-it-solution',
      excerpt: 'A comprehensive guide to evaluating and selecting IT solutions that align with your business goals.',
      author: 'Michael Schmidt',
      category: 'Business Strategy',
      image: null,
      publishedAt: new Date('2024-01-10'),
    },
    {
      id: '3',
      title: 'Security in Cloud Computing: Best Practices',
      slug: 'cloud-security-best-practices',
      excerpt: 'Essential security practices to protect your cloud infrastructure and data from threats.',
      author: 'Lisa Chen',
      category: 'Cybersecurity',
      image: null,
      publishedAt: new Date('2024-01-05'),
    },
    {
      id: '4',
      title: 'The Future of AI in Business',
      slug: 'future-ai-business',
      excerpt: 'Explore how artificial intelligence is transforming business operations and decision-making.',
      author: 'Alexander Müller',
      category: 'Artificial Intelligence',
      image: null,
      publishedAt: new Date('2023-12-28'),
    },
    {
      id: '5',
      title: 'Digital Transformation: Step by Step',
      slug: 'digital-transformation-guide',
      excerpt: 'A practical guide to implementing digital transformation in your organization.',
      author: 'Anna Kowalski',
      category: 'Digital Transformation',
      image: null,
      publishedAt: new Date('2023-12-20'),
    },
  ];

  const categories = [...new Set(blogPosts.map(post => post.category))];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="py-20">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
            {t('blog.title')}
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {t('blog.description')}
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <Input
              type="search"
              placeholder={t('blog.search_placeholder')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              aria-label="Search blog posts"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant={!selectedCategory ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(null)}
            >
              {t('blog.all_categories')}
            </Button>
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="h-full transition-shadow hover:shadow-lg">
                  <CardHeader>
                    <div className="mb-3 flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="inline-flex items-center">
                        <Calendar className="mr-1 h-4 w-4" aria-hidden="true" />
                        {formatDate(post.publishedAt)}
                      </span>
                      <span className="inline-flex items-center">
                        <User className="mr-1 h-4 w-4" aria-hidden="true" />
                        {post.author}
                      </span>
                    </div>
                    <div className="mb-2">
                      <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                        {post.category}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{post.excerpt}</CardDescription>
                    <div className="mt-4 inline-flex items-center text-sm font-medium text-primary hover:underline">
                      Read More
                      <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg text-muted-foreground">{t('blog.no_posts')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
