# React Router Experiment

## Aim
To understand and implement client-side routing in a React Single Page Application (SPA) using react-router-dom.

## Steps

1. **Install Dependencies**
```bash
   npm install react-router-dom
```

2. **Create Page Components**
   - Create `pages/` folder with Home, About, Contact, and NotFound components
   - Each page component returns JSX with relevant content

3. **Create Navigation Component**
   - Build a Navbar component using `Link` from react-router-dom
   - Links navigate without page reloads

4. **Configure Router**
   - Wrap app with `BrowserRouter` in `main.jsx`
   - Define `Routes` and individual `Route` components in `App.jsx`
   - Map each route path to its corresponding page component

5. **Test Navigation**
   - Run dev server and click navigation links
   - Verify URL changes without full page refresh
   - Test 404 page with invalid URL

## Learning Outcomes

- **Understand SPA Routing**: Learn how client-side routing differs from traditional multi-page applications
- **BrowserRouter**: Wrap application to enable routing functionality using HTML5 History API
- **Routes & Route**: Structure and define URL paths and their corresponding components
- **Link Component**: Create navigation without triggering full page reloads
- **Dynamic Navigation**: Implement seamless page transitions while maintaining application state
- **404 Handling**: Catch undefined routes using wildcard path (`*`)