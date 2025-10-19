import { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle, AlertCircle } from 'lucide-react';
import { useTranslation } from '@/contexts/I18nContext';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { trpc } from '@/lib/trpc';

export default function ContactPage() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: 'general' as 'general' | 'sales' | 'support' | 'partnership',
    message: '',
    privacyPolicyAccepted: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const submitMutation = trpc.contact.submit.useMutation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = type === 'checkbox' ? (e.target as HTMLInputElement).checked : undefined;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim() || formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim() || formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    if (!formData.privacyPolicyAccepted) {
      newErrors.privacyPolicyAccepted = 'You must accept the privacy policy';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitStatus('idle');

    if (!validate()) return;

    try {
      await submitMutation.mutateAsync(formData);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        subject: 'general',
        message: '',
        privacyPolicyAccepted: false,
      });
    } catch (error) {
      setSubmitStatus('error');
    }
  };

  return (
    <div className="py-20">
      <div className="container-wide">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-heading text-4xl font-bold text-foreground md:text-5xl">
            {t('contact.title')}
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {t('contact.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="mb-6 font-heading text-2xl font-semibold text-foreground">
                {t('contact.get_in_touch')}
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">{t('contact.address_label')}</h3>
                    <p className="text-sm text-muted-foreground">
                      Technologiepark 1<br />
                      10115 Berlin, Germany
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">{t('contact.phone_label')}</h3>
                    <a href="tel:+4903012345678" className="text-sm text-muted-foreground hover:text-primary focus-outline">
                      +49 (0) 30 12345678
                    </a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Mail className="h-6 w-6 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-foreground">{t('contact.email_label')}</h3>
                    <a href="mailto:contact@techvision.de" className="text-sm text-muted-foreground hover:text-primary focus-outline">
                      contact@techvision.de
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-3 font-semibold text-foreground">{t('contact.office_hours')}</h3>
              <p className="text-sm text-muted-foreground">
                {t('contact.office_hours_text').split('\\n').map((line, i) => (
                  <span key={i}>{line}{i === 0 && <br />}</span>
                ))}
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              {submitStatus === 'success' && (
                <div className="flex items-center space-x-3 rounded-lg bg-success/10 p-4 text-success" role="alert">
                  <CheckCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  <p className="text-sm">{t('contact.success')}</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="flex items-center space-x-3 rounded-lg bg-error/10 p-4 text-error" role="alert">
                  <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  <p className="text-sm">{t('contact.error')}</p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Input
                  label={t('contact.name')}
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                  required
                  autoComplete="name"
                />
                <Input
                  label={t('contact.email')}
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <Input
                  label={t('contact.phone')}
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                />
                <Input
                  label={t('contact.company')}
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  autoComplete="organization"
                />
              </div>

              <div>
                <label htmlFor="subject" className="mb-2 block text-sm font-medium text-foreground">
                  {t('contact.subject')} <span className="text-error" aria-label="required">*</span>
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="flex h-11 w-full rounded-md border border-input bg-background px-4 py-2 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  required
                >
                  <option value="general">General Inquiry</option>
                  <option value="sales">Sales</option>
                  <option value="support">Technical Support</option>
                  <option value="partnership">Partnership</option>
                </select>
              </div>

              <Textarea
                label={t('contact.message')}
                name="message"
                value={formData.message}
                onChange={handleChange}
                error={errors.message}
                required
                rows={6}
              />

              <div>
                <label className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    name="privacyPolicyAccepted"
                    checked={formData.privacyPolicyAccepted}
                    onChange={handleChange}
                    className="mt-1 h-5 w-5 rounded border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    required
                    aria-describedby={errors.privacyPolicyAccepted ? 'privacy-error' : undefined}
                  />
                  <span className="text-sm text-muted-foreground">
                    {t('contact.privacy_accept')} <span className="text-error" aria-label="required">*</span>
                  </span>
                </label>
                {errors.privacyPolicyAccepted && (
                  <p id="privacy-error" className="mt-1 text-sm text-error" role="alert">
                    {errors.privacyPolicyAccepted}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" disabled={submitMutation.isPending} className="w-full md:w-auto">
                {submitMutation.isPending ? 'Sending...' : t('contact.send')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
