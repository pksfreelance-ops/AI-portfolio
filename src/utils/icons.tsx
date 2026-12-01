import React from 'react';
import {
  Rocket,
  MessageSquare,
  Share2,
  Send,
  Cpu,
  Layers,
  Bot,
  Workflow,
  MessageCircle,
  Database,
  Code2,
  Compass,
  DraftingCompass,
  Code,
  CheckCircle2,
  ExternalLink,
  ChevronRight,
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Clock,
  Sparkles,
  Zap,
  Globe,
  Award,
  Calendar,
  GraduationCap,
  Briefcase,
  Star,
  Check,
  Copy,
  ArrowRight,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  Terminal,
  Activity,
  ShieldCheck,
  Download,
  Flame,
  User,
  LogIn,
  LogOut,
  Lock,
  Unlock,
  RefreshCw,
  Users,
  Eye,
  EyeOff,
  AlertCircle,
  Stethoscope,
  type LucideProps
} from 'lucide-react';

// Crisp Brand SVG Icons
const LinkedinIcon: React.FC<LucideProps> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const GithubIcon: React.FC<LucideProps> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const FacebookIcon: React.FC<LucideProps> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const YoutubeIcon: React.FC<LucideProps> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
    <path d="m10 15 5-3-5-3z" />
  </svg>
);

const GoogleIcon: React.FC<LucideProps> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
    <path
      fill="#EA4335"
      d="M12 5.04c1.64 0 3.12.56 4.28 1.66l3.2-3.2C17.53 1.68 14.96.6 12 .6 7.36.6 3.36 3.26 1.41 7.14l3.73 2.9C6.02 7.36 8.76 5.04 12 5.04z"
    />
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.85-.08-1.67-.22-2.46H12v4.66h6.44a5.51 5.51 0 0 1-2.39 3.62l3.7 2.87c2.16-1.99 3.74-4.93 3.74-8.69z"
    />
    <path
      fill="#FBBC05"
      d="M5.14 14.86A6.97 6.97 0 0 1 4.78 12c0-.99.18-1.95.48-2.86L1.41 6.24A11.4 11.4 0 0 0 .2 12c0 1.86.44 3.62 1.21 5.18l3.73-2.32z"
    />
    <path
      fill="#34A853"
      d="M12 23.4c3.24 0 5.96-1.07 7.95-2.9l-3.7-2.87c-1.07.72-2.44 1.15-4.25 1.15-3.24 0-5.98-2.32-6.86-5.44l-3.73 2.32C3.36 20.74 7.36 23.4 12 23.4z"
    />
  </svg>
);

export const getIcon = (iconName: string, props: LucideProps = {}) => {
  const iconMap: Record<string, React.ComponentType<LucideProps>> = {
    Rocket,
    MessageSquare,
    Share2,
    Send,
    Cpu,
    Layers,
    Bot,
    Workflow,
    MessageCircle,
    Database,
    Code2,
    Linkedin: LinkedinIcon,
    Github: GithubIcon,
    Facebook: FacebookIcon,
    Youtube: YoutubeIcon,
    Google: GoogleIcon,
    Compass,
    DraftingCompass,
    Code,
    CheckCircle2,
    ExternalLink,
    ChevronRight,
    ArrowUpRight,
    Mail,
    Phone,
    MapPin,
    Clock,
    Sparkles,
    Zap,
    Globe,
    Award,
    Calendar,
    GraduationCap,
    Briefcase,
    Star,
    Check,
    Copy,
    ArrowRight,
    Sun,
    Moon,
    Menu,
    X,
    ChevronDown,
    Terminal,
    Activity,
    ShieldCheck,
    Download,
    Flame,
    User,
    LogIn,
    LogOut,
    Lock,
    Unlock,
    RefreshCw,
    Users,
    Eye,
    EyeOff,
    AlertCircle,
    Stethoscope
  };

  const Component = iconMap[iconName] || Sparkles;
  return <Component {...props} />;
};
