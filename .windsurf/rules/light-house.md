---
trigger: manual
---

# Next.js Lighthouse Performance Optimization Guidelines

When analyzing Next.js applications for Lighthouse score optimization, follow these systematic guidelines to achieve scores of 100 across all categories.

## 1. Performance Foundation (Target: 25-30 points improvement)

- **Start with Core Web Vitals analysis** - measure current LCP, FID, and CLS scores
- **Optimize images first** - use Next.js Image component with proper sizing and priority attributes  
- **Implement code splitting** - use dynamic imports for non-critical components
- **Minimize JavaScript bundles** - analyze bundle size with @next/bundle-analyzer
- **Enable compression** - configure gzip/brotli at server or CDN level
- **Optimize fonts** - use next/font for automatic font optimization
- **Reduce render-blocking resources** - inline critical CSS, defer non-essential scripts
- **Advanced hint:** Consider React Server Components for zero-bundle client components

## 2. Resource Loading Strategy (Target: 15-20 points improvement)

- **Implement proper lazy loading** - use intersection observer for below-fold content
- **Optimize asset delivery** - use CDN with proper caching headers
- **Preload critical resources** - use rel="preload" for essential assets
- **Minimize third-party scripts** - audit and remove unnecessary external dependencies
- **Use service workers strategically** - cache static assets and API responses
- **Optimize API calls** - implement SWR or React Query for efficient data fetching
- **Advanced hint:** Explore Edge Runtime and streaming SSR for faster TTFB

## 3. Rendering Optimization (Target: 10-15 points improvement)

- **Minimize client-side JavaScript** - prefer SSG over SSR when possible
- **Optimize hydration** - use selective hydration patterns
- **Reduce layout shifts** - specify dimensions for all media and dynamic content
- **Implement efficient re-rendering** - use React.memo, useMemo, and useCallback appropriately
- **Optimize CSS delivery** - eliminate unused CSS and inline critical styles
- **Use proper meta tags** - ensure viewport and other performance-critical meta tags
- **Advanced hint:** Consider Partial Hydration and Islands Architecture patterns

## 4. Accessibility & Best Practices (Target: 5-10 points improvement)

- **Ensure proper semantics** - use correct HTML elements and ARIA attributes
- **Optimize for keyboard navigation** - implement proper focus management
- **Provide alternative text** - ensure all images have meaningful alt attributes
- **Use proper heading hierarchy** - maintain logical h1-h6 structure  
- **Implement proper color contrast** - meet WCAG AA standards minimum
- **Secure external resources** - use HTTPS and proper CSP headers
- **Advanced hint:** Implement advanced ARIA patterns for complex interactions

## Implementation Protocol

### Phase 1: Planning & Assessment
1. **Create complete task list** - identify all areas needing optimization
2. **Establish baseline metrics** - run initial Lighthouse audit and document scores
3. **Prioritize by impact** - focus on high-impact, low-complexity optimizations first
4. **Set up monitoring** - configure performance monitoring for ongoing tracking

### Phase 2: Core Optimizations (Do These First)
1. **Image optimization** - implement Next.js Image component
2. **Bundle analysis** - identify and eliminate large dependencies  
3. **Code splitting** - implement dynamic imports for route-based splitting
4. **Font optimization** - migrate to next/font
5. **Basic caching** - set up proper HTTP caching headers

### Phase 3: Advanced Optimizations (After Core is Complete)
1. **Advanced rendering patterns** - implement streaming and selective hydration
2. **Performance monitoring** - set up real user monitoring (RUM)
3. **Advanced caching strategies** - implement sophisticated service worker patterns
4. **Edge optimizations** - explore edge computing possibilities

### Phase 4: Validation & Monitoring  
1. **Test each optimization** - verify individual changes don't break functionality
2. **Run comprehensive audits** - test on multiple devices and network conditions
3. **Set up continuous monitoring** - implement automated performance regression detection
4. **Document optimization decisions** - maintain knowledge base for future reference

## Warning Signs & Recovery Points

- **Bundle size increasing unexpectedly** - may indicate dependency bloat or incorrect tree-shaking
- **Layout shifts appearing** - likely missing dimensions on dynamic content
- **Hydration mismatches** - indicates SSR/client rendering inconsistencies  
- **Performance regressions** - may indicate new dependencies or inefficient patterns
- **Memory leaks in development** - check for uncleaned event listeners and subscriptions
- **Lighthouse scores inconsistent** - may indicate race conditions or network-dependent optimizations

## Checkpoint System (For Error Recovery)

After each major optimization:
1. **Document current state** - save current Lighthouse scores and code changes
2. **Test functionality** - ensure no features were broken
3. **Commit incremental progress** - use version control for rollback capability  
4. **Update task status** - mark completed optimizations and remaining work

If errors occur:
- **Rollback to last checkpoint** - revert to last known good state
- **Isolate the problematic change** - test individual modifications separately
- **Consult advanced resources** - when optimization exceeds junior level complexity
- **Seek specialized help** - for complex performance bottlenecks requiring deep expertise
