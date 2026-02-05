# Copilot Instructions for Micro Electronic Camp

## การสื่อสารกับผู้ใช้

ตอบกลับในภาษาไทยทุกครั้งเสมอ

เมื่อผู้ใช้ถามคำถามเกี่ยวกับโค้ดหรือโครงสร้างของโปรเจกต์นี้ ให้ตอบโดยอ้างอิงจากข้อมูลในไฟล์ README.md และไฟล์อื่นๆ ในโปรเจกต์นี้เท่านั้น หลีกเลี่ยงการให้คำแนะนำที่ไม่เกี่ยวข้องหรือไม่ถูกต้อง

## Project Overview
Educational website for Micro Electronic Camp built with **Next.js 16.1.6 (App Router)**, **TypeScript**, and **Tailwind CSS v4** with `@tailwindcss/postcss` plugin (official standard 2026).

**Status:** Uses latest Tailwind CSS v4 (January 2025 release) which is fully compatible with Next.js 16 + Turbopack. This is the current standard recommended by Tailwind Labs and Vercel.

## Architecture

### Directory Structure
- `app/` - Next.js App Router pages (layout.tsx as root, route-based pages)
- `components/` - Reusable React components (Navbar, Footer, Hero)
- `public/` - Static assets
- Configuration files at root: `tsconfig.json`, `next.config.ts`, `tailwind.config.ts`, `postcss.config.js`

### Page Routes
- `/` - Home (Hero section + features)
- `/basics` - Electronics fundamentals
- `/projects` - Hands-on projects
- `/career` - Career guidance
- `/about` - About the camp

## Key Patterns & Conventions

### Styling Approach
- **Tailwind CSS v4** with TypeScript support (latest stable version, January 2025)
- Global CSS in `app/globals.css` using `@import 'tailwindcss';` (v4 syntax)
- **Dark theme by default** - dark backgrounds (black/zinc-950), cyan accents (cyan-500/400), white text
- **Glassmorphism**: `bg-black/50 backdrop-blur-md border-white/10` pattern for transparent elements
- **Custom fonts**: Inter (sans) and Outfit (mono) via `next/font/google`

### Component Structure
- Server Components by default (React 19)
- Use `@/` path alias for imports (configured in `tsconfig.json`)
- All components are TSX files with named exports
- Example: `Navbar` - fixed header with z-50, responsive menu (md+ breakpoint), cyan branding

### Typography & Branding
- Brand color: **Cyan-500** (`#06b6d4`)
- Font: **MICROCAMP** logo with MICRO in cyan, CAMP in white
- Selection color: `selection:bg-cyan-500/30` for text selection feedback

## Development Workflow

### Commands
```bash
npm run dev      # Start Next.js dev server (localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint (config: eslint.config.mjs)
```

### Critical Setup Notes - Tailwind CSS v4 (Current Standard)
✅ **Uses Tailwind CSS v4** (officially recommended by Tailwind Labs & Vercel for 2026):
- PostCSS config: Uses `@tailwindcss/postcss` plugin (v4 high-performance engine)
- CSS syntax: Use `@import 'tailwindcss';` directive (v4 syntax)
- No autoprefixer needed (autoprefixer is bundled into @tailwindcss/postcss)
- Configure Tailwind content paths in `tailwind.config.ts`
- **PostCSS config MUST be `postcss.config.mjs` (ES module format)** - this is critical for v4

**Installation command** (from scratch):
```bash
npm install --save-dev tailwindcss @tailwindcss/postcss postcss
```

**Create `postcss.config.mjs`** (MUST be .mjs, not .js):
```javascript
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};
export default config;
```

**Update `app/globals.css`:**
```css
@import 'tailwindcss';

/* Your custom CSS here */
```

**Key Differences from v3:**
- v4 uses new `@import 'tailwindcss'` syntax instead of `@tailwind` directives
- v4 is built on Rust engine (Oxide) for ~5x better performance
- v4 compile time: ~543ms (vs v3 3000ms+)
- v4 has better CSS-in-JS and dynamic value support
- Turbopack now fully supports v4 (no more hangs or conflicts)

### TypeScript Config
- Target: ES2017, Module: esnext
- Strict mode enabled (`strict: true`)
- No emit (Next.js handles compilation)
- JSX: react-jsx (React 19 automatic runtime)

## Integration Points

### Next.js Features
- **Image optimization**: Use `next/image` for images (not in current codebase, but recommended)
- **Font loading**: `next/font/google` with variable CSS properties (`--font-inter`, `--font-outfit`)
- **Link navigation**: Use `next/link` (all nav links do this)
- **Metadata**: Set in layout.tsx with `Metadata` type from next

### ESLint
- Config: `eslint.config.mjs` (flat config format)
- Extends: `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`
- Ignores: `.next/`, `out/`, `build/`, `next-env.d.ts`

## Common Tasks

### Creating a New Web Project (Standard Setup)
When creating a new website project, follow these steps:

1. **Create Next.js project:**
   ```bash
   npx create-next-app@latest my-project --typescript --eslint --app
   cd my-project
   ```

2. **Install Tailwind CSS v4:**
   ```bash
   npm install --save-dev tailwindcss @tailwindcss/postcss postcss
   ```

3. **Create `postcss.config.mjs`** (ES module format - critical):
   ```javascript
   const config = {
     plugins: {
       '@tailwindcss/postcss': {},
     },
   };
   export default config;
   ```

4. **Update `app/globals.css`:**
   ```css
   @import 'tailwindcss';

   /* Your custom CSS here */
   ```

5. **Configure `tailwind.config.ts`:**
   ```typescript
   import type { Config } from 'tailwindcss'
   
   const config: Config = {
     content: [
       './app/**/*.{js,ts,jsx,tsx,mdx}',
       './components/**/*.{js,ts,jsx,tsx,mdx}',
     ],
   }
   
   export default config
   ```

6. **Start dev server:**
   ```bash
   npm run dev
   ```

### Adding a New Page
1. Create `app/[name]/page.tsx`
2. Use server component pattern (no `'use client'` unless needed)
3. Follow existing layout (page contained in min-h-screen pt-16)
4. Use Tailwind classes with dark theme colors

### Creating Components
1. Place in `components/[Name].tsx`
2. Export as default
3. Use responsive Tailwind (`md:`, `lg:` breakpoints)
4. Follow Navbar pattern for interactive elements with transitions

### Modifying Styles
- Edit `app/globals.css` for global resets
- Use inline Tailwind classes (no CSS modules currently)
- Respect dark theme: prefer `bg-black/zinc-950/zinc-900` for backgrounds
- Use `backdrop-blur-md` + `border-white/10` for glassmorphism

### Troubleshooting

### "Can't resolve '@tailwindcss/postcss'" Error
- Verify `postcss.config.mjs` exists (NOT `.js` file)
- Check `postcss.config.mjs` has `'@tailwindcss/postcss': {}` plugin
- Ensure `app/globals.css` has `@import 'tailwindcss';` (NOT missing)
- Run `npm install` if packages are missing
- Make sure PostCSS config is `.mjs` (ES module), not `.js`

### "Missing field `negated`" or PostCSS Errors
- This occurs when mixing v3 and v4 configurations
- Verify you're NOT using both `tailwindcss` and `@tailwindcss/postcss` plugins simultaneously
- Check that `postcss.config.mjs` uses ONLY `@tailwindcss/postcss`
- Never use old `@tailwind` directives with v4

### Port 3000 Already in Use
- Run: `taskkill /IM node.exe /F` (Windows) to kill all node processes
- Then: `npm run dev`

### Dev Server Lock Error
- Another instance of `next dev` is running
- Kill with `taskkill /IM node.exe /F` or restart

## Testing & Quality
- No unit tests currently configured
- ESLint runs via `npm run lint`
- Type checking: Enable in IDE via TypeScript plugin

## Deployment

### Vercel (Recommended)
**Setup:**
1. Install Vercel CLI: `npm i -g vercel`
2. Deploy: `vercel` (first time interactive setup)
3. Or connect GitHub repo to [Vercel Dashboard](https://vercel.com/dashboard) for auto-deployments on push

**Environment:**
- Node.js 18+ (default on Vercel)
- Build command: `next build`
- Output directory: `.next`
- Install command: `npm ci`

**Features:**
- Automatic SSL/TLS
- Edge middleware support (add `middleware.ts` if needed)
- Serverless functions (API routes in `app/api/`)
- Analytics & monitoring built-in

**Troubleshooting:**
- If build fails: Check `npm run build` locally first
- Tailwind v4 requires `postcss.config.mjs` (ES module) to work with Turbopack
- Ensure both `tailwindcss` and `@tailwindcss/postcss` are in devDependencies

### GitHub Pages
- Use `gh repo create` (documented in README.md)
- Requires static export: Add `output: 'export'` to `next.config.ts`
- Note: Dynamic routes (SSR) won't work with static export
