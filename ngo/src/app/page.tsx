'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import {
  Heart,
  Users,
  TrendingUp,
  Award,
  ArrowRight,
  Star,
  ChevronRight,
} from 'lucide-react';
import Link from 'next/link';
import { DASHBOARD_ROUTES } from '@/constants/roles';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

interface CampaignCard {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  image: string;
  category: string;
}

interface StoryCard {
  id: string;
  title: string;
  excerpt: string;
  impact: string;
  image: string;
}

const campaigns: CampaignCard[] = [
  {
    id: '1',
    title: 'Emergency Medical Aid',
    description: 'Providing critical medical support to underprivileged communities',
    progress: 7500,
    target: 10000,
    image: '/campaign-medical.jpg',
    category: 'Healthcare',
  },
  {
    id: '2',
    title: 'Education For All',
    description: 'Building schools and providing scholarships to deserving students',
    progress: 12000,
    target: 20000,
    image: '/campaign-education.jpg',
    category: 'Education',
  },
  {
    id: '3',
    title: 'Clean Water Initiative',
    description: 'Bringing clean drinking water to remote villages',
    progress: 5500,
    target: 8000,
    image: '/campaign-water.jpg',
    category: 'Environment',
  },
  {
    id: '4',
    title: 'Skill Development Program',
    description: 'Training underprivileged youth with marketable skills',
    progress: 8200,
    target: 15000,
    image: '/campaign-skills.jpg',
    category: 'Skills',
  },
];

const stories: StoryCard[] = [
  {
    id: '1',
    title: 'Raj Found His Purpose',
    excerpt: 'From a street child to a skilled software developer through our program',
    impact: '1,200+ lives changed',
    image: '/story-raj.jpg',
  },
  {
    id: '2',
    title: 'Village Gets Clean Water',
    excerpt: 'A community of 500 people now has access to clean drinking water',
    impact: '500 people served',
    image: '/story-water.jpg',
  },
  {
    id: '3',
    title: 'Girls Education Empowerment',
    excerpt: '300 girls enrolled in school with complete scholarship coverage',
    impact: '300 girls educated',
    image: '/story-education.jpg',
  },
];

const impactStats = [
  { label: 'Lives Impacted', value: '42,500+', icon: Heart },
  { label: 'Active Volunteers', value: '1,250+', icon: Users },
  { label: 'Projects Completed', value: '156+', icon: TrendingUp },
  { label: 'Awards Received', value: '28+', icon: Award },
];

const programs = [
  {
    title: 'Healthcare Initiative',
    description: 'Free medical camps and health awareness programs',
    beneficiaries: '5,000+',
    icon: Heart,
  },
  {
    title: 'Education Program',
    description: 'Scholarships and school infrastructure development',
    beneficiaries: '8,500+',
    icon: Users,
  },
  {
    title: 'Livelihood Support',
    description: 'Skill training and microfinance for economic empowerment',
    beneficiaries: '3,200+',
    icon: TrendingUp,
  },
  {
    title: 'Community Development',
    description: 'Infrastructure projects and community engagement',
    beneficiaries: '12,000+',
    icon: Award,
  },
];

const trustMarkers = [
  { label: 'UN SDG Aligned', icon: '🌍' },
  { label: '100% Transparent', icon: '👁️' },
  { label: 'FCRA Registered', icon: '✓' },
  { label: '12+ Years Trusted', icon: '⭐' },
];

export default function HomePage() {
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    // Redirect to appropriate dashboard if user is logged in
    if (session?.user) {
      const route =
        DASHBOARD_ROUTES[session.user.role as keyof typeof DASHBOARD_ROUTES];
      if (route) {
        router.push(route);
      }
    }
  }, [session, router]);

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--foreground)]">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 bg-[color:var(--card)] border-b border-[color:var(--border)] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[color:var(--primary)] rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-[color:var(--foreground)]">
              Sahayata NGO
            </span>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="#campaigns"
              className="text-[color:var(--foreground)] hover:text-[color:var(--primary)] transition-colors"
            >
              Campaigns
            </Link>
            <Link
              href="#impact"
              className="text-[color:var(--foreground)] hover:text-[color:var(--primary)] transition-colors"
            >
              Impact
            </Link>
            <Link
              href="#stories"
              className="text-[color:var(--foreground)] hover:text-[color:var(--primary)] transition-colors"
            >
              Stories
            </Link>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link
                href="/auth/signin"
                className="px-4 py-2 bg-[color:var(--primary)] text-white rounded-lg hover:opacity-90 transition-opacity"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-b from-[color:var(--primary)]/20 to-transparent overflow-hidden">
        <div className="absolute inset-0 opacity-30" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-[color:var(--foreground)] dark:text-white leading-tight">
              Making a Difference,
              <span className="block text-[color:var(--primary)]">
                One Life at a Time
              </span>
            </h1>
            <p className="text-xl text-[color:var(--foreground)]/80 dark:text-white/90 mb-8 max-w-2xl mx-auto">
              Join us in our mission to provide healthcare, education, and
              livelihood support to underprivileged communities across India.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                href="/user/donate"
                className="px-8 py-4 bg-[color:var(--primary)] text-white rounded-lg hover:opacity-90 transition-all flex items-center gap-2 font-semibold"
              >
                Donate Now
                <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="px-8 py-4 border-2 border-[color:var(--primary)] text-[color:var(--primary)] rounded-lg hover:bg-[color:var(--primary)]/10 transition-all font-semibold">
                Learn More
              </button>
            </div>
          </div>

          {/* Featured Campaign Card */}
          <div className="mt-12 bg-[color:var(--card)] rounded-[1.6rem] border border-[color:var(--border)] overflow-hidden shadow-lg hover:shadow-xl transition-shadow">
            <div className="grid md:grid-cols-2 gap-6 p-8">
              <div className="flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-[color:var(--foreground)] mb-3">
                  Featured Campaign
                </h3>
                <p className="text-[color:var(--foreground)]/70 mb-4">
                  Help us provide quality education to 500+ underprivileged
                  children in rural areas
                </p>
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-[color:var(--foreground)] font-semibold">
                      Progress
                    </span>
                    <span className="text-[color:var(--primary)] font-bold">
                      ₹24,500 / ₹50,000
                    </span>
                  </div>
                  <div className="w-full bg-[color:var(--muted)] rounded-full h-2">
                    <div
                      className="bg-[color:var(--primary)] h-2 rounded-full transition-all"
                      style={{ width: '49%' }}
                    />
                  </div>
                </div>
                <button className="px-6 py-3 bg-[color:var(--primary)] text-white rounded-lg hover:opacity-90 transition-opacity font-semibold w-fit">
                  Contribute Now
                </button>
              </div>
              <div className="flex items-center justify-center">
                <div className="relative w-48 h-48">
                  <div className="absolute inset-0 bg-gradient-to-br from-[color:var(--primary)] to-[color:var(--accent)] rounded-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-5xl font-bold text-white mb-2">
                        4.2k
                      </div>
                      <p className="text-white/90 text-sm">Children Impacted</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Markers */}
      <section className="py-6 bg-[color:var(--card)] border-y border-[color:var(--border)]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {trustMarkers.map((marker, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center gap-3 py-3 px-4 rounded-lg bg-[color:var(--background)]"
              >
                <span className="text-2xl">{marker.icon}</span>
                <span className="text-sm font-semibold text-[color:var(--foreground)]">
                  {marker.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section id="impact" className="py-16 bg-[color:var(--background)]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[color:var(--foreground)]">
            Our Impact at a Glance
          </h2>
          <p className="text-center text-[color:var(--foreground)]/70 mb-12">
            Together, we&apos;ve created meaningful change in countless lives
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {impactStats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="bg-[color:var(--card)] rounded-xl p-6 border border-[color:var(--border)] text-center hover:shadow-lg transition-shadow"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-[color:var(--primary)]/10 rounded-lg">
                      <Icon className="w-6 h-6 text-[color:var(--primary)]" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-[color:var(--primary)] mb-2">
                    {stat.value}
                  </div>
                  <p className="text-[color:var(--foreground)]/70 font-medium">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Campaigns Grid */}
      <section id="campaigns" className="py-16 bg-[color:var(--card)]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[color:var(--foreground)]">
            Active Campaigns
          </h2>
          <p className="text-center text-[color:var(--foreground)]/70 mb-12">
            Support our ongoing initiatives and help us reach more communities
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {campaigns.map((campaign) => (
              <div
                key={campaign.id}
                className="bg-[color:var(--background)] rounded-[1.6rem] border border-[color:var(--border)] overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="h-48 bg-gradient-to-br from-[color:var(--primary)]/20 to-[color:var(--accent)]/20 flex items-center justify-center">
                  <div className="text-center">
                    <Heart className="w-12 h-12 text-[color:var(--primary)] mx-auto mb-2" />
                    <p className="text-sm font-semibold text-[color:var(--foreground)]/60">
                      {campaign.category}
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[color:var(--foreground)] mb-2">
                    {campaign.title}
                  </h3>
                  <p className="text-[color:var(--foreground)]/70 mb-4 text-sm">
                    {campaign.description}
                  </p>
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-[color:var(--foreground)]/60">
                        Progress
                      </span>
                      <span className="text-[color:var(--primary)] font-semibold">
                        ₹{campaign.progress.toLocaleString()} / ₹
                        {campaign.target.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-[color:var(--muted)] rounded-full h-2">
                      <div
                        className="bg-[color:var(--primary)] h-2 rounded-full transition-all"
                        style={{
                          width: `${(campaign.progress / campaign.target) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                  <button className="w-full px-4 py-2 border border-[color:var(--primary)] text-[color:var(--primary)] rounded-lg hover:bg-[color:var(--primary)]/10 transition-colors font-semibold">
                    Support Campaign
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/user/donate"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[color:var(--primary)] text-white rounded-lg hover:opacity-90 transition-opacity font-semibold"
            >
              View All Campaigns
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-16 bg-[color:var(--background)]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[color:var(--foreground)]">
            Our Programs
          </h2>
          <p className="text-center text-[color:var(--foreground)]/70 mb-12">
            Comprehensive initiatives designed to create lasting impact
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {programs.map((program, idx) => {
              const Icon = program.icon;
              return (
                <div
                  key={idx}
                  className="bg-[color:var(--card)] rounded-xl p-8 border border-[color:var(--border)] hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-[color:var(--foreground)] mb-2">
                        {program.title}
                      </h3>
                      <p className="text-[color:var(--foreground)]/70">
                        {program.description}
                      </p>
                    </div>
                    <Icon className="w-8 h-8 text-[color:var(--primary)] flex-shrink-0" />
                  </div>
                  <div className="mt-6 pt-6 border-t border-[color:var(--border)]">
                    <p className="text-sm text-[color:var(--foreground)]/60">
                      Beneficiaries Served
                    </p>
                    <p className="text-2xl font-bold text-[color:var(--primary)]">
                      {program.beneficiaries}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section id="stories" className="py-16 bg-[color:var(--card)]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4 text-[color:var(--foreground)]">
            Success Stories
          </h2>
          <p className="text-center text-[color:var(--foreground)]/70 mb-12">
            Real stories of transformation and hope
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {stories.map((story) => (
              <div
                key={story.id}
                className="bg-[color:var(--background)] rounded-xl overflow-hidden border border-[color:var(--border)] hover:shadow-lg transition-shadow cursor-pointer group"
              >
                <div className="h-48 bg-gradient-to-br from-[color:var(--primary)]/30 to-[color:var(--accent)]/30 flex items-center justify-center">
                  <Star className="w-12 h-12 text-[color:var(--primary)] group-hover:scale-110 transition-transform" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[color:var(--foreground)] mb-2">
                    {story.title}
                  </h3>
                  <p className="text-[color:var(--foreground)]/70 text-sm mb-4">
                    {story.excerpt}
                  </p>
                  <div className="pt-4 border-t border-[color:var(--border)]">
                    <p className="text-sm font-semibold text-[color:var(--primary)]">
                      {story.impact}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donation CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[color:var(--primary)]/20 to-[color:var(--accent)]/20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" />
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl font-bold mb-4 text-[color:var(--foreground)]">
            Every Contribution Matters
          </h2>
          <p className="text-lg text-[color:var(--foreground)]/80 mb-8">
            Your generosity creates ripples of change. Join thousands of
            supporters making a difference today.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/user/donate"
              className="px-10 py-4 bg-[color:var(--primary)] text-white rounded-lg hover:opacity-90 transition-opacity font-semibold text-lg"
            >
              Donate Today
            </Link>
            <button className="px-10 py-4 border-2 border-[color:var(--primary)] text-[color:var(--primary)] rounded-lg hover:bg-[color:var(--primary)]/10 transition-all font-semibold text-lg">
              Become a Monthly Supporter
            </button>
          </div>
          <p className="text-sm text-[color:var(--foreground)]/60 mt-6">
            100% of your donations go to our programs. 0% administrative fees.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[color:var(--card)] border-t border-[color:var(--border)] text-[color:var(--foreground)]">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-[color:var(--primary)] rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg">Sahayata NGO</span>
              </div>
              <p className="text-sm text-[color:var(--foreground)]/70">
                Making a difference, one life at a time.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[color:var(--foreground)]">
                Quick Links
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link
                    href="#campaigns"
                    className="text-[color:var(--foreground)]/70 hover:text-[color:var(--primary)] transition-colors"
                  >
                    Campaigns
                  </Link>
                </li>
                <li>
                  <Link
                    href="#impact"
                    className="text-[color:var(--foreground)]/70 hover:text-[color:var(--primary)] transition-colors"
                  >
                    Impact
                  </Link>
                </li>
                <li>
                  <Link
                    href="#stories"
                    className="text-[color:var(--foreground)]/70 hover:text-[color:var(--primary)] transition-colors"
                  >
                    Stories
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[color:var(--foreground)]">
                Legal
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-[color:var(--foreground)]/70 hover:text-[color:var(--primary)] transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-[color:var(--foreground)]/70 hover:text-[color:var(--primary)] transition-colors"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-[color:var(--foreground)]/70 hover:text-[color:var(--primary)] transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[color:var(--foreground)]">
                Follow Us
              </h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#"
                    className="text-[color:var(--foreground)]/70 hover:text-[color:var(--primary)] transition-colors"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-[color:var(--foreground)]/70 hover:text-[color:var(--primary)] transition-colors"
                  >
                    Facebook
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="text-[color:var(--foreground)]/70 hover:text-[color:var(--primary)] transition-colors"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[color:var(--border)] pt-8">
            <p className="text-sm text-center text-[color:var(--foreground)]/60">
              © 2024 Sahayata NGO. All rights reserved. FCRA Registration:
              258476FA2023
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
