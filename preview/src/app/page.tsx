'use client';

import * as Tabs from '@radix-ui/react-tabs';
import vaultTheme from '@tokens/vault-theme.json';
import {
  Archive,
  ArrowUpDown,
  Bookmark,
  Check,
  Copy,
  Download,
  Edit,
  Eye,
  Filter,
  Grid3X3,
  Heart,
  Image,
  Layout,
  Link,
  Lock,
  Mail,
  Menu,
  Moon,
  MoreVertical,
  MousePointerClick,
  Palette,
  Pin,
  QrCode,
  RefreshCw,
  Search,
  Settings,
  Share2,
  Sun,
  Tag,
  Trash2,
  Type,
  Upload,
  Zap,
} from 'lucide-react';
import { useState } from 'react';

type ThemeName = keyof typeof vaultTheme.theme;

/** Re-applies one theme's tokens to an element's subtree, whatever theme the page uses. */
const themeStyle = (name: ThemeName) => vaultTheme.theme[name] as React.CSSProperties;

/** Color tokens of one theme, without the names that only alias another token. */
const themeColors = (name: ThemeName) =>
  Object.entries(vaultTheme.theme[name]).filter(
    ([token, value]) =>
      token.startsWith('--color-') &&
      !(vaultTheme.theme.blink as Record<string, string>)[token]?.startsWith('var(') &&
      !value.startsWith('var(')
  );

/** The family name in a font stack such as "'Geist Variable', 'Geist', sans-serif". */
const fontName = (stack: string) => stack.split(',')[0].replace(/'| Variable/g, '');
const sansFont = fontName(vaultTheme.theme.blink['--font-sans']);
const monoFont = fontName(vaultTheme.theme.blink['--font-mono']);

const statuses = ['success', 'warning', 'info', 'critical'] as const;
const statusClasses = {
  success: 'bg-vault-status-success-subtle border-vault-status-success text-vault-status-success',
  warning: 'bg-vault-status-warning-subtle border-vault-status-warning text-vault-status-warning',
  info: 'bg-vault-status-info-subtle border-vault-status-info text-vault-status-info',
  critical:
    'bg-vault-status-critical-subtle border-vault-status-critical text-vault-status-critical',
};

function ColorSwatch({ color, name }: { color: string; name: string }) {
  const [copied, setCopied] = useState(false);

  const copyColor = async () => {
    await navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="color-swatch group relative" onClick={copyColor}>
      <div
        className="w-full aspect-square rounded-lg border-3 border-vault-border-strong"
        style={{ backgroundColor: color }}
      />
      <p className="mt-2 text-sm font-medium text-vault-text-primary break-words">{name}</p>
      <p className="text-xs font-mono text-vault-text-secondary break-words">{color}</p>
      {copied && (
        <div className="absolute top-2 right-2 bg-vault-accent text-vault-accent-fg px-2 py-1 rounded text-xs flex items-center gap-1">
          <Check size={12} /> Copied
        </div>
      )}
    </div>
  );
}

function LogoPreview() {
  const [bgMode, setBgMode] = useState<'dark' | 'light' | 'checkerboard'>('dark');

  const bgClass =
    bgMode === 'dark'
      ? 'preview-bg-dark'
      : bgMode === 'light'
        ? 'preview-bg-light'
        : 'preview-bg-checkerboard';

  const bgStyle = themeStyle(bgMode === 'light' ? 'paper' : 'blink');

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Logo Variants</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setBgMode('dark')}
            className={`p-2 rounded border-2 ${
              bgMode === 'dark'
                ? 'border-vault-accent bg-vault-surface-tertiary'
                : 'border-vault-border-default'
            }`}
          >
            <Moon size={20} />
          </button>
          <button
            onClick={() => setBgMode('light')}
            className={`p-2 rounded border-2 ${
              bgMode === 'light'
                ? 'border-vault-accent bg-vault-surface-tertiary'
                : 'border-vault-border-default'
            }`}
          >
            <Sun size={20} />
          </button>
          <button
            onClick={() => setBgMode('checkerboard')}
            className={`p-2 rounded border-2 ${
              bgMode === 'checkerboard'
                ? 'border-vault-accent bg-vault-surface-tertiary'
                : 'border-vault-border-default'
            }`}
          >
            <Grid3X3 size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Primary Logo */}
        <div className="card-brutalist">
          <h3 className="text-lg font-semibold mb-4">Primary Wordmark</h3>
          <div
            className={`${bgClass} rounded-lg p-8 flex items-center justify-center min-h-50 border-2 border-vault-border-default`}
            style={bgStyle}
          >
            {bgMode === 'light' ? (
              <img
                src="/logos/wordmark-light.svg"
                alt="BlinkVault Logo"
                className="max-w-full max-h-32 object-contain"
              />
            ) : (
              <img
                src="/logos/wordmark-dark.svg"
                alt="BlinkVault Logo Dark"
                className="max-w-full max-h-32 object-contain"
              />
            )}
          </div>
          <p className="mt-3 text-sm text-vault-text-secondary">
            {bgMode === 'light' ? 'wordmark-light.svg' : 'wordmark-dark.svg'}
          </p>
        </div>

        {/* Icon Only */}
        <div className="card-brutalist">
          <h3 className="text-lg font-semibold mb-4">Icon Mark</h3>
          <div
            className={`${bgClass} rounded-lg p-8 flex items-center justify-center min-h-50 border-2 border-vault-border-default`}
            style={bgStyle}
          >
            <img
              src="/logos/mark.svg"
              alt="Blink Icon"
              className="max-w-full max-h-24 object-contain"
            />
          </div>
          <p className="mt-3 text-sm text-vault-text-secondary">mark.svg</p>
        </div>

        {/* Favicon */}
        <div className="card-brutalist">
          <h3 className="text-lg font-semibold mb-4">Favicon</h3>
          <div
            className={`${bgClass} rounded-lg p-8 flex items-center justify-center gap-8 min-h-50 border-2 border-vault-border-default`}
            style={bgStyle}
          >
            <div className="text-center">
              <img src="/logos/favicon.ico" alt="Favicon 16x16" className="w-4 h-4 mx-auto" />
              <span className="text-xs text-vault-text-secondary mt-2 block">16px</span>
            </div>
            <div className="text-center">
              <img src="/logos/favicon.ico" alt="Favicon 32x32" className="w-8 h-8 mx-auto" />
              <span className="text-xs text-vault-text-secondary mt-2 block">32px</span>
            </div>
            <div className="text-center">
              <img src="/logos/favicon.ico" alt="Favicon 64x64" className="w-16 h-16 mx-auto" />
              <span className="text-xs text-vault-text-secondary mt-2 block">64px</span>
            </div>
          </div>
          <p className="mt-3 text-sm text-vault-text-secondary">favicon.ico</p>
        </div>

        {/* Logo Clearspace */}
        <div className="card-brutalist">
          <h3 className="text-lg font-semibold mb-4">Clearspace Guide</h3>
          <div
            className={`${bgClass} rounded-lg p-8 flex items-center justify-center min-h-50 border-2 border-vault-border-default relative`}
            style={bgStyle}
          >
            <div className="border-2 border-dashed border-vault-accent/50 p-8 rounded">
              {bgMode === 'light' ? (
                <img
                  src="/logos/wordmark-light.svg"
                  alt="BlinkVault Logo"
                  className="max-w-full max-h-20 object-contain"
                />
              ) : (
                <img
                  src="/logos/wordmark-dark.svg"
                  alt="BlinkVault Logo Dark"
                  className="max-w-full max-h-20 object-contain"
                />
              )}
            </div>
          </div>
          <p className="mt-3 text-sm text-vault-text-secondary">
            Minimum clearspace = height of Blink icon
          </p>
        </div>
      </div>
    </div>
  );
}

function ColorPalette() {
  return (
    <div className="space-y-12">
      {(['blink', 'paper'] as const).map((name) => (
        <div
          key={name}
          className="space-y-8 rounded-lg p-6 bg-vault-surface-primary text-vault-text-primary"
          style={themeStyle(name)}
        >
          <section>
            <h2 className="text-2xl font-bold mb-6">
              {name === 'blink' ? 'Blink (dark) Colors' : 'Paper (light) Colors'}
            </h2>
            <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
              {themeColors(name).map(([token, color]) => (
                <ColorSwatch key={token} color={color} name={token.replace('--color-', '')} />
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6">Status Colors</h2>
            <div className="grid grid-cols-4 gap-4">
              {statuses.map((status) => (
                <div key={status} className={`rounded-lg p-4 border-2 ${statusClasses[status]}`}>
                  <span className="text-sm font-medium capitalize">{status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      ))}
    </div>
  );
}

function Typography() {
  return (
    <div className="space-y-12">
      {/* Type Scale */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Typography Scale</h2>
        <div className="card-brutalist space-y-6">
          <div>
            <span className="text-xs text-vault-text-secondary font-mono">
              Display / 4.5rem / 800
            </span>
            <p className="text-7xl font-extrabold tracking-tight text-vault-text-primary">
              BlinkVault
            </p>
          </div>
          <div>
            <span className="text-xs text-vault-text-secondary font-mono">H1 / 3rem / 700</span>
            <p className="text-5xl font-bold tracking-tight text-vault-text-primary">
              AI-ready in a Blink.
            </p>
          </div>
          <div>
            <span className="text-xs text-vault-text-secondary font-mono">H2 / 2.25rem / 600</span>
            <p className="text-4xl font-semibold text-vault-text-primary">
              AI Organizes Everything.
            </p>
          </div>
          <div>
            <span className="text-xs text-vault-text-secondary font-mono">H3 / 1.5rem / 600</span>
            <p className="text-2xl font-semibold text-vault-text-primary">In a Blink</p>
          </div>
          <div>
            <span className="text-xs text-vault-text-secondary font-mono">Body / 1rem / 400</span>
            <p className="text-base text-vault-text-primary">
              One vault for everything your AI needs. Sync drives, send what matters, and make every
              format searchable without manual cleanup.
            </p>
          </div>
          <div>
            <span className="text-xs text-vault-text-secondary font-mono">
              Small / 0.875rem / 400
            </span>
            <p className="text-sm text-vault-text-secondary">Saved 2 minutes ago · 3.2 MB · PNG</p>
          </div>
          <div>
            <span className="text-xs text-vault-text-secondary font-mono">
              Code / {monoFont} / 400
            </span>
            <p className="font-mono text-sm text-vault-text-primary">
              {`--color-cta-primary: ${vaultTheme.theme.blink['--color-cta-primary']};`}
            </p>
          </div>
        </div>
      </section>

      {/* Font Stacks */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Font Families</h2>
        <div className="grid grid-cols-2 gap-6">
          <div className="card-brutalist">
            <h3 className="text-lg font-semibold mb-4">{sansFont} (Primary)</h3>
            <p className="text-vault-text-secondary mb-4">Headlines, body text, UI elements</p>
            <div className="space-y-2">
              <p className="font-normal">Regular (400) – The quick brown fox</p>
              <p className="font-medium">Medium (500) – The quick brown fox</p>
              <p className="font-semibold">Semibold (600) – The quick brown fox</p>
              <p className="font-bold">Bold (700) – The quick brown fox</p>
              <p className="font-extrabold">Extrabold (800) – The quick brown fox</p>
            </div>
          </div>
          <div className="card-brutalist">
            <h3 className="text-lg font-semibold mb-4 font-mono">{monoFont} (Code)</h3>
            <p className="text-vault-text-secondary mb-4">Code blocks, technical content</p>
            <div className="space-y-2 font-mono">
              <p className="font-normal">Regular (400) – function blinkIt() {`{}`}</p>
              <p className="font-medium">Medium (500) – const vault = new Vault()</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function MockWebsite() {
  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-bold">Mock Website Preview</h2>
      <p className="text-vault-text-secondary">
        Review how the brand looks in a real website context
      </p>

      {/* Mock Header */}
      <div className="card-brutalist overflow-hidden p-0">
        <header className="bg-vault-surface-secondary border-b-3 border-vault-border-strong px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/logos/mark.svg" alt="BlinkVault" className="h-8 w-8" />
              <span className="text-xl font-bold text-vault-text-primary">BlinkVault</span>
            </div>
            <nav className="flex items-center gap-6">
              <a
                href="#"
                className="text-vault-text-secondary hover:text-vault-text-primary transition-colors"
              >
                Features
              </a>
              <a
                href="#"
                className="text-vault-text-secondary hover:text-vault-text-primary transition-colors"
              >
                Pricing
              </a>
              <a
                href="#"
                className="text-vault-text-secondary hover:text-vault-text-primary transition-colors"
              >
                Docs
              </a>
              <button className="btn-primary text-sm py-2 px-4">Get Started</button>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <section className="px-6 py-16 text-center bg-vault-surface-primary">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            One vault for everything your AI needs.{' '}
            <span className="text-vault-accent">AI-ready in a Blink.</span>
          </h1>
          <p className="text-xl text-vault-text-secondary max-w-2xl mx-auto mb-8">
            Sync drives, send what matters from apps, and make every format AI-ready in one vault.
          </p>
          <div className="flex items-center justify-center gap-4">
            <button className="btn-primary flex items-center gap-2">
              <Zap size={20} /> Start Blinking
            </button>
            <button className="btn-secondary flex items-center gap-2">
              <Eye size={20} /> Watch Demo
            </button>
          </div>
        </section>

        {/* Features Grid */}
        <section className="px-6 py-12 bg-vault-surface-secondary border-t-3 border-vault-border-strong">
          <div className="grid grid-cols-3 gap-6">
            <div className="card-brutalist">
              <div className="w-12 h-12 rounded-lg bg-vault-accent-subtle flex items-center justify-center mb-4">
                <Zap className="text-vault-accent" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2">From everywhere. Into one place.</h3>
              <p className="text-vault-text-secondary text-sm">
                Sync cloud drives, send selected content from apps, and drop local files into one
                private vault.
              </p>
            </div>
            <div className="card-brutalist">
              <div className="w-12 h-12 rounded-lg bg-vault-accent-subtle flex items-center justify-center mb-4">
                <Search className="text-vault-accent" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Find by Memory</h3>
              <p className="text-vault-text-secondary text-sm">
                Describe what you remember. We'll find it. No folders, no effort.
              </p>
            </div>
            <div className="card-brutalist">
              <div className="w-12 h-12 rounded-lg bg-vault-accent-subtle flex items-center justify-center mb-4">
                <Lock className="text-vault-accent" size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-2">Locked by Vaultica</h3>
              <p className="text-vault-text-secondary text-sm">
                Rest assured. End-to-end encrypted. Your vault. Always secure.
              </p>
            </div>
          </div>
        </section>

        {/* Search Bar Demo */}
        <section className="px-6 py-12 bg-vault-surface-primary border-t-3 border-vault-border-strong">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search
                className="absolute left-4 top-1/2 transform -translate-y-1/2 text-vault-text-tertiary"
                size={20}
              />
              <input
                type="text"
                placeholder="Search your Blinks... try 'blue gradient website header'"
                className="input-brutalist pl-12"
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="px-6 py-8 bg-vault-surface-secondary border-t-3 border-vault-border-strong">
          <div className="flex items-center justify-between text-sm text-vault-text-secondary">
            <div className="flex items-center gap-2">
              <img src="/logos/mark.svg" alt="BlinkVault" className="h-5 w-5 opacity-60" />
              <span>© 2026 Vaultica. All rights reserved.</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-vault-text-primary">
                Privacy
              </a>
              <a href="#" className="hover:text-vault-text-primary">
                Terms
              </a>
              <a href="#" className="hover:text-vault-text-primary">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function ComponentShowcase() {
  return (
    <div className="space-y-12">
      <h2 className="text-2xl font-bold">Component Patterns</h2>

      {/* Buttons */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Buttons</h3>
        <div className="card-brutalist flex flex-wrap gap-4">
          <button className="btn-primary">Primary Button</button>
          <button className="btn-secondary">Secondary Button</button>
          <button className="btn-primary flex items-center gap-2">
            <Zap size={18} /> With Icon
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Share2 size={18} /> Share Link
          </button>
        </div>
      </section>

      {/* Inputs */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Inputs</h3>
        <div className="card-brutalist space-y-4 max-w-md">
          <input type="text" placeholder="Default input..." className="input-brutalist" />
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-vault-text-tertiary"
              size={18}
            />
            <input type="text" placeholder="Search Blinks..." className="input-brutalist pl-10" />
          </div>
        </div>
      </section>

      {/* Cards */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Cards</h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="card-brutalist">
            <h4 className="font-semibold mb-2">Standard Card</h4>
            <p className="text-vault-text-secondary text-sm">
              Heavy 3px borders with strong contrast.
            </p>
          </div>
          <div className="card-brutalist hover:border-vault-accent transition-colors cursor-pointer">
            <h4 className="font-semibold mb-2">Interactive Card</h4>
            <p className="text-vault-text-secondary text-sm">Hover to see accent border.</p>
          </div>
          <div className="bg-vault-surface-tertiary border-3 border-vault-border-default p-6">
            <h4 className="font-semibold mb-2">Elevated Card</h4>
            <p className="text-vault-text-secondary text-sm">Tertiary surface for elevation.</p>
          </div>
        </div>
      </section>

      {/* Badges */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Badges</h3>
        <div className="card-brutalist flex flex-wrap gap-3">
          <span className="px-3 py-1 rounded text-sm font-medium bg-vault-surface-tertiary text-vault-text-secondary">
            Default
          </span>
          <span className="px-3 py-1 rounded text-sm font-medium bg-vault-accent-subtle text-vault-accent">
            Accent
          </span>
          {(['success', 'warning', 'critical'] as const).map((status) => (
            <span
              key={status}
              className={`px-3 py-1 rounded text-sm font-medium capitalize ${statusClasses[status]}`}
            >
              {status}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

function IconButtonDemo({
  icon: Icon,
  label,
  size = 20,
}: {
  icon: React.ComponentType<{ size?: number; className?: string }>;
  label: string;
  size?: number;
}) {
  return (
    <div className="flex flex-col items-center gap-2 group">
      <button
        className="p-2.5 rounded-lg text-vault-text-secondary hover:text-vault-text-primary hover:bg-vault-surface-tertiary active:scale-95 transition-all duration-150"
        title={label}
        aria-label={label}
      >
        <Icon size={size} />
      </button>
      <span className="text-[10px] text-vault-text-tertiary font-mono group-hover:text-vault-text-secondary transition-colors">
        {label}
      </span>
    </div>
  );
}

function IconButtonShowcase() {
  const categories = [
    {
      title: 'File Operations',
      icons: [
        { icon: Upload, label: 'Upload' },
        { icon: Download, label: 'Download' },
        { icon: Copy, label: 'Copy' },
        { icon: Trash2, label: 'Delete' },
        { icon: Edit, label: 'Edit' },
      ],
    },
    {
      title: 'Communication',
      icons: [
        { icon: Share2, label: 'Share' },
        { icon: Link, label: 'Copy Link' },
        { icon: Mail, label: 'Email' },
        { icon: QrCode, label: 'QR Code' },
      ],
    },
    {
      title: 'Content',
      icons: [
        { icon: Search, label: 'Search' },
        { icon: Filter, label: 'Filter' },
        { icon: ArrowUpDown, label: 'Sort' },
        { icon: Tag, label: 'Tag' },
        { icon: Pin, label: 'Pin' },
        { icon: Bookmark, label: 'Bookmark' },
        { icon: Archive, label: 'Archive' },
      ],
    },
    {
      title: 'Vault Actions',
      icons: [
        { icon: Zap, label: 'Blink' },
        { icon: Lock, label: 'Lock' },
        { icon: Eye, label: 'Preview' },
        { icon: Heart, label: 'Favorite' },
      ],
    },
    {
      title: 'System',
      icons: [
        { icon: Settings, label: 'Settings' },
        { icon: RefreshCw, label: 'Refresh' },
        { icon: Menu, label: 'Menu' },
        { icon: MoreVertical, label: 'More' },
      ],
    },
  ];

  return (
    <div className="space-y-12">
      <div>
        <h2 className="text-2xl font-bold mb-2">Icon Button System</h2>
        <p className="text-vault-text-secondary mb-8">
          Less is more. Show, don&apos;t tell. Graphic over textual. Intuitive and zero friction.
        </p>
      </div>

      {/* Philosophy Cards */}
      <section className="grid grid-cols-4 gap-4">
        <div className="card-brutalist text-center">
          <p className="text-3xl mb-3">👁</p>
          <p className="text-sm font-semibold">Icon-First</p>
          <p className="text-xs text-vault-text-tertiary mt-1">
            Default to icons; add labels only when needed
          </p>
        </div>
        <div className="card-brutalist text-center">
          <p className="text-3xl mb-3">🎯</p>
          <p className="text-sm font-semibold">Universal</p>
          <p className="text-xs text-vault-text-tertiary mt-1">
            Recognized icons that transcend language
          </p>
        </div>
        <div className="card-brutalist text-center">
          <p className="text-3xl mb-3">📐</p>
          <p className="text-sm font-semibold">Consistent</p>
          <p className="text-xs text-vault-text-tertiary mt-1">
            20px default, 2px stroke, visual rhythm
          </p>
        </div>
        <div className="card-brutalist text-center">
          <p className="text-3xl mb-3">✋</p>
          <p className="text-sm font-semibold">Touch-Ready</p>
          <p className="text-xs text-vault-text-tertiary mt-1">
            44×44px minimum touch target always
          </p>
        </div>
      </section>

      {/* Icon Categories */}
      {categories.map((category) => (
        <section key={category.title}>
          <h3 className="text-lg font-semibold mb-4">{category.title}</h3>
          <div className="card-brutalist">
            <div className="flex flex-wrap gap-6">
              {category.icons.map((item) => (
                <IconButtonDemo key={item.label} icon={item.icon} label={item.label} />
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* States Demo */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Button States</h3>
        <div className="card-brutalist flex flex-wrap gap-6 items-center">
          <div className="flex flex-col items-center gap-2">
            <button className="p-2.5 rounded-lg text-vault-text-secondary" aria-label="Default">
              <Copy size={20} />
            </button>
            <span className="text-[10px] text-vault-text-tertiary font-mono">Default</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button
              className="p-2.5 rounded-lg text-vault-text-primary bg-vault-surface-tertiary"
              aria-label="Hover"
            >
              <Copy size={20} />
            </button>
            <span className="text-[10px] text-vault-text-tertiary font-mono">Hover</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button
              className="p-2.5 rounded-lg text-vault-accent bg-vault-surface-tertiary scale-95"
              aria-label="Active"
            >
              <Copy size={20} />
            </button>
            <span className="text-[10px] text-vault-text-tertiary font-mono">Active</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button
              className="p-2.5 rounded-lg text-vault-text-secondary outline-2 outline-offset-2 outline-vault-accent"
              aria-label="Focus"
            >
              <Copy size={20} />
            </button>
            <span className="text-[10px] text-vault-text-tertiary font-mono">Focus</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button
              className="p-2.5 rounded-lg text-vault-text-tertiary opacity-40 cursor-not-allowed"
              disabled
              aria-label="Disabled"
            >
              <Copy size={20} />
            </button>
            <span className="text-[10px] text-vault-text-tertiary font-mono">Disabled</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button
              className="p-2.5 rounded-lg text-vault-accent bg-vault-accent-subtle"
              aria-label="Selected"
            >
              <Copy size={20} />
            </button>
            <span className="text-[10px] text-vault-text-tertiary font-mono">Selected</span>
          </div>
        </div>
      </section>

      {/* Size Scale */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Size Scale</h3>
        <div className="card-brutalist flex flex-wrap gap-8 items-end">
          <div className="flex flex-col items-center gap-2">
            <button
              className="p-2 rounded-lg text-vault-text-secondary hover:text-vault-text-primary hover:bg-vault-surface-tertiary transition-all"
              aria-label="Small"
            >
              <Share2 size={16} />
            </button>
            <span className="text-[10px] text-vault-text-tertiary font-mono">sm (16px)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button
              className="p-2.5 rounded-lg text-vault-text-secondary hover:text-vault-text-primary hover:bg-vault-surface-tertiary transition-all"
              aria-label="Medium"
            >
              <Share2 size={20} />
            </button>
            <span className="text-[10px] text-vault-text-tertiary font-mono">md (20px)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button
              className="p-3 rounded-lg text-vault-text-secondary hover:text-vault-text-primary hover:bg-vault-surface-tertiary transition-all"
              aria-label="Large"
            >
              <Share2 size={24} />
            </button>
            <span className="text-[10px] text-vault-text-tertiary font-mono">lg (24px)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <button
              className="p-3 rounded-lg text-vault-text-secondary hover:text-vault-text-primary hover:bg-vault-surface-tertiary transition-all"
              aria-label="Extra Large"
            >
              <Share2 size={32} />
            </button>
            <span className="text-[10px] text-vault-text-tertiary font-mono">xl (32px)</span>
          </div>
        </div>
      </section>

      {/* Icon + Label Variants */}
      <section>
        <h3 className="text-lg font-semibold mb-4">Variants</h3>
        <div className="card-brutalist flex flex-wrap gap-4">
          <button className="btn-primary flex items-center gap-2 text-sm">
            <Zap size={18} /> Add to Vault
          </button>
          <button className="btn-secondary flex items-center gap-2 text-sm">
            <Share2 size={18} /> Share
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-vault-text-secondary hover:text-vault-text-primary hover:bg-vault-surface-tertiary transition-all">
            <Upload size={18} /> Upload
          </button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-vault-accent bg-vault-accent-subtle hover:bg-vault-accent/20 transition-all">
            <Download size={18} /> Download
          </button>
        </div>
      </section>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <img src="/logos/mark.svg" alt="BlinkVault" className="h-12 w-12" />
            <div>
              <h1 className="text-3xl font-bold text-vault-text-primary">Vaultica Keystone</h1>
              <p className="text-vault-text-secondary">Design System Preview Tool</p>
            </div>
          </div>
          <p className="text-vault-text-secondary max-w-2xl">
            Human review dashboard for logos, colors, typography, and component patterns. Click on
            colors to copy their values. Toggle backgrounds for logo preview.
          </p>
        </header>

        {/* Tabs Navigation */}
        <Tabs.Root defaultValue="logo" className="space-y-8">
          <Tabs.List className="flex gap-2 border-b-3 border-vault-border-default pb-4">
            <Tabs.Trigger
              value="logo"
              className="flex items-center gap-2 px-4 py-2 rounded-t font-medium text-vault-text-secondary data-[state=active]:text-vault-accent data-[state=active]:bg-vault-surface-secondary data-[state=active]:border-3 data-[state=active]:border-b-0 data-[state=active]:border-vault-border-strong transition-colors"
            >
              <Image size={18} /> Logos
            </Tabs.Trigger>
            <Tabs.Trigger
              value="colors"
              className="flex items-center gap-2 px-4 py-2 rounded-t font-medium text-vault-text-secondary data-[state=active]:text-vault-accent data-[state=active]:bg-vault-surface-secondary data-[state=active]:border-3 data-[state=active]:border-b-0 data-[state=active]:border-vault-border-strong transition-colors"
            >
              <Palette size={18} /> Colors
            </Tabs.Trigger>
            <Tabs.Trigger
              value="typography"
              className="flex items-center gap-2 px-4 py-2 rounded-t font-medium text-vault-text-secondary data-[state=active]:text-vault-accent data-[state=active]:bg-vault-surface-secondary data-[state=active]:border-3 data-[state=active]:border-b-0 data-[state=active]:border-vault-border-strong transition-colors"
            >
              <Type size={18} /> Typography
            </Tabs.Trigger>
            <Tabs.Trigger
              value="components"
              className="flex items-center gap-2 px-4 py-2 rounded-t font-medium text-vault-text-secondary data-[state=active]:text-vault-accent data-[state=active]:bg-vault-surface-secondary data-[state=active]:border-3 data-[state=active]:border-b-0 data-[state=active]:border-vault-border-strong transition-colors"
            >
              <Layout size={18} /> Components
            </Tabs.Trigger>
            <Tabs.Trigger
              value="icons"
              className="flex items-center gap-2 px-4 py-2 rounded-t font-medium text-vault-text-secondary data-[state=active]:text-vault-accent data-[state=active]:bg-vault-surface-secondary data-[state=active]:border-3 data-[state=active]:border-b-0 data-[state=active]:border-vault-border-strong transition-colors"
            >
              <MousePointerClick size={18} /> Icon Buttons
            </Tabs.Trigger>
            <Tabs.Trigger
              value="website"
              className="flex items-center gap-2 px-4 py-2 rounded-t font-medium text-vault-text-secondary data-[state=active]:text-vault-accent data-[state=active]:bg-vault-surface-secondary data-[state=active]:border-3 data-[state=active]:border-b-0 data-[state=active]:border-vault-border-strong transition-colors"
            >
              <Eye size={18} /> Mock Website
            </Tabs.Trigger>
          </Tabs.List>

          <Tabs.Content value="logo">
            <LogoPreview />
          </Tabs.Content>

          <Tabs.Content value="colors">
            <ColorPalette />
          </Tabs.Content>

          <Tabs.Content value="typography">
            <Typography />
          </Tabs.Content>

          <Tabs.Content value="components">
            <ComponentShowcase />
          </Tabs.Content>

          <Tabs.Content value="icons">
            <IconButtonShowcase />
          </Tabs.Content>

          <Tabs.Content value="website">
            <MockWebsite />
          </Tabs.Content>
        </Tabs.Root>

        {/* Review Footer */}
        <footer className="mt-16 pt-8 border-t-3 border-vault-border-default">
          <div className="flex items-center justify-between text-sm text-vault-text-secondary">
            <span>Vaultica Keystone v1.0.0 · Design System SSoT</span>
            <span>Last updated: 2026-01-16</span>
          </div>
        </footer>
      </div>
    </main>
  );
}
