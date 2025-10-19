import { Linkedin, Github, Twitter } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { trpc } from '@/lib/trpc';
import { useTranslation } from '@/contexts/I18nContext';

export default function TeamPage() {
  const { t } = useTranslation();
  // In production, this would fetch from the API
  // const { data: teamMembers, isLoading } = trpc.team.list.useQuery({});

  // Mock data for demonstration
  const teamMembers = [
    {
      id: '1',
      name: 'Dr. Michael Schmidt',
      position: 'CEO & Founder',
      category: 'Leadership',
      bio: 'With over 20 years of experience in IT consulting, Michael leads our vision for digital transformation.',
      image: null,
      socialLinks: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        twitter: 'https://twitter.com',
      },
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      position: 'CTO',
      category: 'Leadership',
      bio: 'Technology leader with expertise in cloud architecture and enterprise solutions.',
      image: null,
      socialLinks: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    },
    {
      id: '3',
      name: 'Alexander Müller',
      position: 'Lead Developer',
      category: 'Development',
      bio: 'Full-stack developer specializing in React, Node.js, and cloud-native applications.',
      image: null,
      socialLinks: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    },
    {
      id: '4',
      name: 'Emma Davis',
      position: 'UX/UI Designer',
      category: 'Design',
      bio: 'Creative designer focused on user-centered design and accessibility.',
      image: null,
      socialLinks: { linkedin: 'https://linkedin.com' },
    },
    {
      id: '5',
      name: 'Thomas Weber',
      position: 'DevOps Engineer',
      category: 'Operations',
      bio: 'Infrastructure expert with deep knowledge of Kubernetes, Docker, and CI/CD pipelines.',
      image: null,
      socialLinks: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    },
    {
      id: '6',
      name: 'Lisa Chen',
      position: 'Security Specialist',
      category: 'Operations',
      bio: 'Cybersecurity professional ensuring our solutions meet the highest security standards.',
      image: null,
      socialLinks: { linkedin: 'https://linkedin.com' },
    },
    {
      id: '7',
      name: 'Oliver Brown',
      position: 'Senior Developer',
      category: 'Development',
      bio: 'Backend specialist with expertise in scalable microservices architecture.',
      image: null,
      socialLinks: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
    },
    {
      id: '8',
      name: 'Anna Kowalski',
      position: 'Project Manager',
      category: 'Operations',
      bio: 'Agile project management expert ensuring successful project delivery.',
      image: null,
      socialLinks: { linkedin: 'https://linkedin.com' },
    },
  ];

  const categories = [
    { key: 'Leadership', label: t('team.leadership') },
    { key: 'Development', label: t('team.development') },
    { key: 'Design', label: t('team.design') },
    { key: 'Operations', label: t('team.operations') },
  ];

  return (
    <div className="py-20">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-16 text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
            {t('team.title')}
          </h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {t('team.description')}
          </p>
        </div>

        {/* Team Members by Category */}
        {categories.map((category) => {
          const categoryMembers = teamMembers.filter((member) => member.category === category.key);
          if (categoryMembers.length === 0) return null;

          return (
            <div key={category.key} className="mb-16">
              <h2 className="mb-8 font-heading text-3xl font-bold text-foreground">
                {category.label}
              </h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                {categoryMembers.map((member) => (
                  <Card key={member.id} className="text-center transition-shadow hover:shadow-lg">
                    <CardContent className="pt-6">
                      <div className="mb-4 flex justify-center">
                        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-primary/10">
                          <span className="font-heading text-3xl font-bold text-primary">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                      </div>
                      <h3 className="mb-1 font-heading text-xl font-semibold text-foreground">
                        {member.name}
                      </h3>
                      <p className="mb-3 text-sm font-medium text-primary">
                        {member.position}
                      </p>
                      <p className="mb-4 text-sm text-muted-foreground">
                        {member.bio}
                      </p>
                      <div className="flex justify-center space-x-3">
                        {member.socialLinks?.linkedin && (
                          <a
                            href={member.socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground transition-colors hover:text-primary focus-outline"
                            aria-label={`${member.name} on LinkedIn`}
                          >
                            <Linkedin className="h-5 w-5" aria-hidden="true" />
                          </a>
                        )}
                        {member.socialLinks?.github && (
                          <a
                            href={member.socialLinks.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground transition-colors hover:text-primary focus-outline"
                            aria-label={`${member.name} on GitHub`}
                          >
                            <Github className="h-5 w-5" aria-hidden="true" />
                          </a>
                        )}
                        {member.socialLinks?.twitter && (
                          <a
                            href={member.socialLinks.twitter}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-muted-foreground transition-colors hover:text-primary focus-outline"
                            aria-label={`${member.name} on Twitter`}
                          >
                            <Twitter className="h-5 w-5" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}

        {/* Team Culture */}
        <div className="mt-20 rounded-lg bg-secondary/30 p-12 text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold text-foreground">
            {t('team.join_team')}
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            {t('team.join_team_desc')}
          </p>
          <a
            href="mailto:careers@techvision.de"
            className="inline-flex items-center rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-outline"
          >
            {t('team.view_positions')}
          </a>
        </div>
      </div>
    </div>
  );
}
