**\# 🛠️ Engineering Design Document: Square Marketing AI Hub**

**Version:** 1.0  
 **Date:** June 2025  
 **Author:** Engineering Team (based on PRD by Andy McCutcheon)  
 **Stakeholders:** Engineering, Product Management, Design, Marketing, AI Teams

---

## **📘 Objective**

Build a centralized, performant, and user-friendly SPA (Single Page Application) for marketers to access and evaluate all AI tools, prototypes, and resources. The solution will use a **React \+ Tailwind CSS frontend**, **Ruby on Rails API backend**, and **Headless CMS** for content flexibility.

---

## **🏗️ System Architecture**

### **Frontend**

* **Framework**: React 18+

* **Styling**: Tailwind CSS (aligned with the provided Style Guide)

* **Routing**: React Router

* **State Management**: Context API \+ useReducer (upgradeable to Redux or Zustand)

* **Authentication**: SSO (OAuth/OpenID via middleware)

* **Build/Deploy**: Vercel (preferred) or Netlify

### **Backend**

* **Framework**: Ruby on Rails (API-only mode)

* **Endpoints**: JSON:API-compliant REST (GraphQL future-compatible)

* **ORM/DB**: ActiveRecord \+ PostgreSQL

* **Auth**: SSO integration via OmniAuth or JWT middleware

* **Hosting**: AWS or Heroku (internal cloud acceptable)

* **CMS Sync**: Webhooks or scheduled API pull

### **CMS Integration**

* **Platforms**: Contentful or Sanity

* **Usage**: Tool descriptions, resource content, metadata

* **Fetch Method**: Client runtime (cached via SWR/React Query) or Rails-side pull and store

### **DevOps**

* **CI/CD**: GitHub Actions with build/test/deploy pipelines

* **Monitoring**: Sentry, LogRocket for frontend; New Relic for backend

* **Testing**: Jest \+ React Testing Library, RSpec \+ FactoryBot for backend

---

## **⚙️ Core Features & Technical Approach**

### **1\. Navigation System**

* Persistent sidebar, collapsible for mobile

* Responsive grid layout using Tailwind’s utility classes

* Route structure: /, /tool/:id, /favorites, /search?q=

### **2\. Tool Discovery & Organization**

* Cards with dynamic props: icon, name, tags, CTA

* Filters by: category, tech stack, status

* Backend: /tools with filter query params

### **3\. Tool Detail Pages**

* Dynamic route /tool/:id

* Pull structured data from CMS or backend DB

* Fields: title, icon, status, category, links, markdown docs, etc.

### **4\. Direct Tool Access**

* External "Use it now" links with rel="noopener noreferrer"

* Optional inline launch buttons for embedded tools

### **5\. Favorites System**

* SSO-authenticated user profile

* Rails model: User, Favorite \<belongs\_to User, belongs\_to Tool\>

* Frontend: Star icon toggle with optimistic updates

### **6\. Search & Filtering**

* Global header with fuzzy search (e.g., Fuse.js or backend search index)

* Rails endpoint: /search?q=... returning ranked tool list

* Filtering integrated into tool list and sidebar

---

## **🌱 Post-MVP Features (Phased Delivery)**

* **Phase 2**: Analytics Dashboard, Personalized Tool Feed

* **Phase 3**: Comment threads, Ratings, Resource examples

---

## **🧪 Testing Plan**

### **Frontend**

* Unit: Jest \+ RTL

* Integration: Cypress E2E for critical flows

* Accessibility: Axe-core audit \+ keyboard nav tests

### **Backend**

* Model specs (RSpec)

* Request specs for API contract testing

* FactoryBot for data setup

---

## **🎨 UI/UX Design Compliance**

Adheres strictly to the **Marketing AI Hub Style Guide**:

* **Typography**: Sentence case, defined hierarchy, 14px base font

* **Color Palette**: Brand-aligned (Square Blue, Grays, etc.)

* **Layout**: Grid-based with consistent spacing (\--spacing-md, etc.)

* **Interactive Elements**: Hover/focus states, keyboard-friendly

* **Accessibility**: WCAG 2.1 AA verified

---

## **📊 Performance & Metrics**

* **Load Time**: Target \< 2s

* **Search Latency**: \< 300ms

* **Fav Usage**, **Tool Discovery Rate**, and **Adoption Rate** monitored via Amplitude or Segment

---

## **🔐 Security Considerations**

* SSO login \+ secure session management

* CSP headers, HTTPS-only deployments

* Sanitize CMS inputs and user favorites

* No PII collection; enforce read-only CMS access

---

## **🚧 Risks & Mitigation**

| Risk | Impact | Mitigation |
| :---- | :---- | :---- |
| CMS Sync Drift | Medium | Auto-sync job \+ fallback content |
| SSO Edge Cases | High | Use production-proven OAuth flow |
| Low Adoption | High | Include onboarding CTA \+ feature tours |

---

## **🪛 Engineering Deliverables**

* Rails API scaffolding with seed data

* CMS schema documentation and import script

* React component library (modular \+ storybook optional)

* Tailwind theme config matching the style guide

* CI/CD YAML config

* Infrastructure-as-code (Terraform optional for AWS)

---

## **🗓️ Timeline**

### **Phase 1: MVP Delivery (8 weeks)**

* Week 1–2: Rails API setup, CMS schema, auth

* Week 3–5: React layout, navigation, discovery cards

* Week 6–7: Search/filter, detail page, favorites

* Week 8: QA, a11y audit, deploy to staging

---

## **📩 Next Steps**

1. Confirm CMS (Contentful or Sanity) and auth provider (Okta? Google SSO?)

2. Assign component ownership (e.g., Cards, Sidebar, Auth, API)

3. Create project board with milestone tags

4. Begin backend and frontend repo scaffolding

5. Schedule weekly design \+ eng sync

