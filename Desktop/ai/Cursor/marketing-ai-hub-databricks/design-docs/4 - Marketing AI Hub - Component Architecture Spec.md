# **🧱 Component Architecture Spec (Frontend)**

## **1\. Component Organization**

**Directory Structure (suggested):**

```
src/
  components/         # Shared presentational components
    common/           # Buttons, inputs, tags, icons
    layout/           # Header, Sidebar, Grid containers
    cards/            # ToolCard, EducationCard
  features/           # Feature-specific logic
    tools/            # Tool list, detail views
    favorites/        # Favorites dashboard
    search/           # Global search bar, filter panel
  hooks/              # useTools, useFavorites, useSearch
  context/            # Global state: Auth, Theme, Favorites
  pages/              # Page-level containers (ToolPage, Dashboard)
  services/           # API layer (axios or fetch clients)
  utils/              # Utility functions, constants
  App.tsx             # Main layout & routes
```

## **2\. Component Hierarchy (MVP)**

```
<App>
  └── <Header />
  └── <SidebarNavigation />
  └── <MainLayout>
        ├── <SearchBar />
        ├── <ToolCardGrid />
        │     └── <ToolCard />
        ├── <ToolDetail />
        └── <FavoritesDashboard />
```

## **3\. Component Conventions**

* **Naming:** PascalCase for components (e.g., ToolCard), camelCase for functions/props

* **Props:** Typed interfaces, grouped by required/optional

* **Styling:** Tailwind utility classes, avoid inline styles, extract large variants with clsx

* **Responsiveness:** Use mobile-first Tailwind breakpoints

---

