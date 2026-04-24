
# Lazy Loading Performance Experiment

## Aim

Demonstrate route-based lazy loading in a React SPA to optimize initial bundle size and improve application performance.

## Steps

1. Clone the Vite/React template
2. Install dependencies: `npm install`
3. Copy all files (App.jsx, pages folder, package.json) to your project
4. Run dev server: `npm run dev`
5. Open DevTools → Network tab → Filter by JS
6. Navigate between pages and observe separate chunk files loading on-demand

## Theory

**What is Lazy Loading?**

Lazy loading is a code-splitting technique that delays loading non-critical resources until they're actually needed. Instead of bundling all components into one large JavaScript file, lazy loading creates separate chunks that are fetched only when the user navigates to that route.

**Why Use Lazy Loading?**

* Reduces initial bundle size, leading to faster page loads
* Improves Time to Interactive (TTI) metrics
* Only downloads code when needed, saving bandwidth
* Better performance on slow networks and low-end devices
* Scales well as your application grows

## Learning Outcomes

1. **Code Splitting Implementation** - Understand how to use `React.lazy()` and `Suspense` to split code at route boundaries
2. **Bundle Analysis** - Learn to identify and measure the impact of lazy loading using browser DevTools and build output
3. **Performance Optimization** - Recognize when and where to apply lazy loading for maximum benefit in SPAs
4. **User Experience** - Implement loading states that maintain smooth UX during chunk fetching
