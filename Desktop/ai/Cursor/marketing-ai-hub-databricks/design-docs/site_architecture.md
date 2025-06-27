# Marketing AI Hub - Site Architecture & Taxonomy

**Project**: Marketing AI Hub - Databricks Deployment  
**Version**: 1.0  
**Last Updated**: January 2025  
**Live URL**: https://marketing-ai-hub-2736046192934091.aws.databricksapps.com

---

## 📋 **Overview**

The Marketing AI Hub is a comprehensive React-based application serving as a centralized platform for Square's marketing AI tools, resources, and documentation. Built with React + Vite + TypeScript and deployed on Databricks, it provides a unified interface for accessing AI-powered marketing tools and educational content.

---

## 🏗️ **Technical Architecture**

### **Core Stack**
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Custom CSS
- **Routing**: React Router v6
- **State Management**: React Context + useState hooks
- **Deployment**: Databricks Apps Platform
- **Build System**: Vite with TypeScript compilation

### **Project Structure**
```
marketing-ai-hub-databricks/
├── src/
│   ├── App.tsx                 # Main application component with routing
│   ├── main.tsx               # Application entry point
│   ├── index.css              # Global styles
│   ├── components/            # React components organized by purpose
│   ├── contexts/              # React Context providers
│   ├── data/                  # Data sources and content management
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript type definitions
│   ├── utils/                 # Utility functions
│   └── styles.css             # Additional styling
├── public/                    # Static assets
├── react_build/              # Production build output
├── databricks/               # Deployment configuration
├── design-docs/              # Design specifications and documentation
└── progress-reports/         # Development progress tracking
```

---

## 🗺️ **Site Navigation Structure**

### **Primary Navigation**
The application uses a hierarchical navigation structure with the following main sections:

#### **1. Home (`/`)**
- **Component**: `HomePage.tsx`
- **Purpose**: Landing page with featured content and tool discovery
- **Features**:
  - Auto-scrolling featured articles carousel
  - Category-based tool exploration
  - AI Launch Feed sidebar
  - Top tools showcase

#### **2. Products/Tools (`/tools`)**
- **Component**: `AllProductsPage.tsx`
- **Purpose**: Comprehensive tool directory with filtering
- **Features**:
  - Category-based filtering
  - Status-based filtering
  - Favorites system
  - Tool grid display

#### **3. Individual Product Pages (`/product/:productId`)**
- **Component**: `ProductPage.tsx`
- **Purpose**: Detailed tool documentation and access
- **Features**:
  - Tool overview and description
  - Jobs-to-be-Done framework
  - Documentation sections
  - Direct tool access links

#### **4. Content/Articles (`/articles`)**
- **Component**: `ArticlesPage.tsx`
- **Purpose**: Knowledge base and educational content
- **Features**:
  - Category filtering
  - Search functionality
  - Featured articles
  - Reading time estimates

#### **5. Individual Article Pages (`/article/:articleId`)**
- **Component**: `ArticlePage.tsx`
- **Purpose**: Full article content display
- **Features**:
  - Rich text content
  - Author information
  - Related articles
  - Social sharing

#### **6. AI Research Feed (`/ai-research-feed`)**
- **Component**: `AIResearchFeedPage.tsx`
- **Purpose**: Industry research and insights
- **Features**:
  - Research paper aggregation
  - Filtering by source and topic
  - Bookmarking system

#### **7. AI Launch Feed (`/ai-launch-feed`)**
- **Component**: `AILaunchFeedPage.tsx`
- **Purpose**: Product launches and industry updates
- **Features**:
  - Launch announcements
  - Statistics dashboard
  - Timeline view

#### **8. AI Roadmap (`/ai-roadmap`)**
- **Component**: `AIRoadmapPage.tsx`
- **Purpose**: Development roadmap and future plans
- **Features**:
  - Quarterly planning
  - Project status tracking
  - Community requests

#### **9. AI Requests/Intake (`/ai-requests-intake`)**
- **Component**: `AIRequestsIntakePage.tsx`
- **Purpose**: Request management system
- **Features**:
  - Request submission forms
  - Status tracking
  - Dashboard metrics

#### **10. Education (`/education`)**
- **Component**: `EducationPage.tsx`
- **Purpose**: Training and certification programs
- **Features**:
  - Learning paths
  - Progress tracking
  - Resource library

#### **11. Who We Are (`/who-we-are`)**
- **Component**: `WhoWeArePage.tsx`
- **Purpose**: Team information and organizational structure
- **Features**:
  - Team member profiles
  - Leadership information
  - Technology partnerships

#### **12. Admin Panel (`/admin`)**
- **Component**: `AdminDashboard.tsx` + `AdminAuth.tsx`
- **Purpose**: Content management and administration
- **Features**:
  - Content editing
  - User management
  - Analytics dashboard

---

## 🏷️ **Content Taxonomy**

### **Tool Categories**
The platform organizes tools into four main categories:

#### **1. Live Prototypes**
- **Description**: Early-stage tools and experimental solutions
- **Technology**: Primarily Google Apps Script + OpenAI API
- **Status**: Active prototypes with live functionality
- **Examples**: SallyGPT, Picasso, Streamlink, AudiencePrompt

#### **2. Internal Infrastructure**
- **Description**: Backend systems powering the AI ecosystem
- **Technology**: MLflow, Docker, Kubernetes, Apache Airflow
- **Status**: System-level components
- **Examples**: AI Model Registry, Data Pipeline Hub, Authentication Gateway

#### **3. Production Apps**
- **Description**: Fully deployed tools in production environments
- **Technology**: Various production-ready stacks
- **Status**: Enterprise-grade applications
- **Examples**: HubSpot AI Integration, Smart Email Assistant, Campaign Optimizer Pro

#### **4. AIDA-Supported Apps**
- **Description**: Cross-organizational Block-wide initiatives
- **Technology**: Enterprise-scale platforms
- **Status**: Cross-org and Block-wide deployments
- **Examples**: Block AI Governance Platform, Universal AI Analytics

### **Tool Status Types**
- **Active**: Fully operational and available for use
- **Beta**: Testing phase with limited availability
- **Prototype**: Early development stage
- **Deprecated**: No longer maintained
- **Coming Soon**: Planned for future release

### **Article Categories**
Content is organized into six main categories:

#### **1. AI Strategy**
- Focus: High-level strategic planning and vision
- Examples: "Square Marketing AI Strategy: Looking Ahead to 2025"

#### **2. Tool Spotlights**
- Focus: Detailed tool features and capabilities
- Examples: Individual tool deep-dives and feature announcements

#### **3. Best Practices**
- Focus: Practical guidance and methodologies
- Examples: "A Practical Guide to Building Custom GPTs for Marketers"

#### **4. Case Studies**
- Focus: Real-world implementation examples
- Examples: Success stories and implementation guides

#### **5. Industry Insights**
- Focus: Market trends and external research
- Examples: AI industry analysis and competitive intelligence

#### **6. Team Updates**
- Focus: Internal communications and announcements
- Examples: Team changes, project updates, milestone celebrations

---

## 🎨 **Component Architecture**

### **Layout Components**
Located in `src/components/layout/`:

#### **Header (`Header.tsx`)**
- **Purpose**: Top navigation bar with search and user controls
- **Features**:
  - Global search functionality
  - Favorites toggle
  - Submit Request button
  - Mobile-responsive hamburger menu

#### **Sidebar (`Sidebar.tsx`)**
- **Purpose**: Left navigation panel with category filtering
- **Features**:
  - Expandable product categories
  - Page navigation
  - Category-based filtering
  - Mobile-responsive design

### **Feature Components**
Located in `src/components/features/`:

#### **Core Page Components**
- `HomePage.tsx` - Landing page with featured content
- `AllProductsPage.tsx` - Tool directory with filtering
- `ProductPage.tsx` - Individual tool details
- `ArticlesPage.tsx` - Content library
- `ArticlePage.tsx` - Individual article display
- `EducationPage.tsx` - Training and resources
- `WhoWeArePage.tsx` - Team information

#### **Specialized Components**
- `FeaturedContent.tsx` - Auto-scrolling article carousel
- `ToolGrid.tsx` - Tool display grid
- `AILaunchFeedPage.tsx` - Product launch feed
- `AIResearchFeedPage.tsx` - Research aggregation
- `AIRoadmapPage.tsx` - Development roadmap
- `AIRequestsIntakePage.tsx` - Request management

### **Common Components**
Located in `src/components/common/`:

#### **Reusable UI Elements**
- `Button.tsx` - Standardized button component
- `SearchBar.tsx` - Search input with filtering
- `AILaunchFeedSidebar.tsx` - Sidebar feed component

### **Card Components**
Located in `src/components/cards/`:

#### **Display Components**
- `ToolCard.tsx` - Individual tool display card

### **UI Components**
Located in `src/components/ui/`:

#### **Visual Effects**
- `Aurora.tsx` - Animated background effects
- `DecryptedText.tsx` - Text animation effects
- `Iridescence.tsx` - Color gradient effects
- `Particles.tsx` - Particle animation system

### **Admin Components**
Located in `src/components/admin/`:

#### **Administrative Interface**
- `AdminDashboard.tsx` - Main admin interface
- `AdminAuth.tsx` - Authentication wrapper
- `ContentEditor.tsx` - Content management system
- `AdminNavigation.tsx` - Admin navigation (placeholder)

---

## 📊 **Data Architecture**

### **Data Sources**
Located in `src/data/`:

#### **Primary Data Files**
- `mockData.ts` - Main tool definitions and metadata
- `products.json` - Tool data imported from JSON
- `articles.ts` - Article content and metadata

#### **Content Management**
Located in `src/data/content/`:
- `homePage.json` - Homepage content
- `education.json` - Education page content
- `whoWeAre.json` - Team information
- `aiResearchFeed.json` - Research feed content
- `aiLaunchFeed.json` - Launch feed content
- `aiRoadmap.json` - Roadmap content
- `aiRequestsIntake.json` - Request system content

### **Type Definitions**
Located in `src/types/index.ts`:

#### **Core Interfaces**
```typescript
interface Tool {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: ToolCategory;
  status: ToolStatus;
  techStack: string[];
  links: {
    primary?: string;
    documentation?: string;
    repository?: string;
  };
  metadata?: {
    lastUpdated?: string;
    team?: string;
    version?: string;
  };
  jobsToBeDone?: {
    situation: string;
    motivation: string;
    outcome: string;
  };
  documentation?: {
    title?: string;
    content: string;
    lastUpdated?: string;
    contributors?: string[];
  };
}

interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
  };
  category: ArticleCategory;
  publishedAt: string;
  readTime: number;
  featured?: boolean;
  coverImage?: string;
  tags?: string[];
}
```

---

## 🎯 **User Experience Patterns**

### **Navigation Patterns**
1. **Hierarchical Navigation**: Main sections → Subsections → Individual items
2. **Category-Based Filtering**: Tools organized by development stage and purpose
3. **Search-First Discovery**: Global search with intelligent filtering
4. **Favorites System**: Personal tool curation and quick access

### **Content Discovery**
1. **Featured Content Carousel**: Auto-scrolling highlights on homepage
2. **Category-Based Browsing**: Tools grouped by type and maturity
3. **Tag-Based Filtering**: Articles organized by topic and type
4. **Related Content**: Cross-linking between tools and articles

### **Information Architecture**
1. **Progressive Disclosure**: Overview → Details → Documentation
2. **Jobs-to-be-Done Framework**: Situation → Motivation → Outcome
3. **Multi-Modal Content**: Text, images, videos, and interactive elements
4. **Responsive Design**: Mobile-first approach with desktop enhancements

---

## 🔧 **State Management**

### **Global State**
Managed through React Context (`src/contexts/ContentContext.tsx`):
- User preferences and favorites
- Search state and filters
- Navigation state
- Content loading states

### **Local State**
Component-level state management using React hooks:
- Form inputs and validation
- UI interaction states
- Modal and drawer visibility
- Animation and transition states

### **Data Flow**
1. **Data Loading**: Static imports from JSON files and TypeScript modules
2. **State Updates**: Event-driven updates through callback props
3. **Persistence**: Local storage for user preferences
4. **Synchronization**: Real-time updates for collaborative features

---

## 🎨 **Design System**

### **Color Palette**
- **Primary Blue**: `#006AFF` (Square Blue)
- **Secondary Colors**: Gray scale from `#F9FAFB` to `#111827`
- **Accent Colors**: Status-based (green, yellow, red, blue)
- **Brand Colors**: Square-specific palette

### **Typography**
- **Primary Font**: SquareSansText-Regular
- **Fallback**: System font stack (Inter, system-ui, sans-serif)
- **Scale**: 12px to 48px with consistent line heights

### **Spacing System**
- **Base Unit**: 4px
- **Scale**: 4px, 8px, 12px, 16px, 24px, 32px, 48px
- **Responsive**: Mobile-first with desktop enhancements

### **Component Standards**
- **Buttons**: Primary, secondary, and ghost variants
- **Cards**: Consistent padding, borders, and shadows
- **Forms**: Standardized inputs and validation states
- **Navigation**: Consistent hover and active states

---

## 🚀 **Deployment Architecture**

### **Build Process**
1. **Development**: `npm run dev` (Vite dev server on localhost:3000)
2. **Build**: `npm run build` (TypeScript compilation + Vite bundling)
3. **Output**: Static files in `dist/` directory
4. **Copy**: Assets moved to `react_build/` for deployment

### **Deployment Pipeline**
1. **Local Build**: Vite production build
2. **File Copy**: `dist/*` → `react_build/`
3. **Databricks Upload**: `./deploy.sh` script
4. **App Deployment**: Databricks Apps Platform
5. **Verification**: Live URL testing

### **Production Environment**
- **Platform**: Databricks Apps
- **URL**: https://marketing-ai-hub-2736046192934091.aws.databricksapps.com
- **Status**: Active and operational
- **Monitoring**: Manual verification via `databricks apps list`

---

## 📈 **Performance Characteristics**

### **Build Metrics**
- **Build Time**: ~1.32 seconds
- **Bundle Size**: 
  - CSS: 46.21 kB
  - JavaScript: 401.62 kB
  - HTML: 0.47 kB

### **Optimization Strategies**
1. **Code Splitting**: Route-based lazy loading
2. **Asset Optimization**: Image compression and format optimization
3. **Bundle Analysis**: Regular bundle size monitoring
4. **Caching**: Browser caching for static assets

---

## 🔒 **Security & Access Control**

### **Authentication**
- **Admin Access**: Simple authentication for content management
- **User Sessions**: Browser-based session management
- **Route Protection**: Protected admin routes

### **Data Security**
- **Client-Side Only**: No sensitive server-side data
- **Static Assets**: Public read-only content
- **API Security**: External API keys managed securely

---

## 📋 **Content Management**

### **Content Types**
1. **Tools**: Product information and documentation
2. **Articles**: Educational and informational content
3. **Team Information**: Personnel and organizational data
4. **Educational Resources**: Training materials and guides

### **Content Updates**
1. **JSON Files**: Direct file editing for structured content
2. **TypeScript Modules**: Code-based content for complex layouts
3. **Admin Interface**: UI-based content management (in development)
4. **Version Control**: Git-based change tracking

### **Content Standards**
1. **Accessibility**: WCAG 2.1 AA compliance
2. **SEO**: Semantic HTML and meta information
3. **Performance**: Optimized images and content delivery
4. **Consistency**: Standardized formatting and structure

---

## 🔮 **Future Enhancements**

### **Planned Features**
1. **Interactive Demos**: Live tool demonstrations
2. **User Analytics**: Usage tracking and insights
3. **API Integration**: Real-time data synchronization
4. **Advanced Search**: AI-powered search and recommendations

### **Technical Improvements**
1. **Performance Optimization**: Bundle size reduction
2. **Progressive Web App**: Offline functionality
3. **Advanced Caching**: Service worker implementation
4. **Monitoring**: Error tracking and performance monitoring

---

## 📞 **Support & Maintenance**

### **Development Team**
- **Primary Contact**: Marketing AI Team
- **Email**: marketing-ai@squareup.com
- **Documentation**: Internal design docs and progress reports

### **Maintenance Schedule**
- **Regular Updates**: Content and feature updates as needed
- **Security Patches**: Dependency updates and security fixes
- **Performance Reviews**: Quarterly performance analysis
- **User Feedback**: Continuous improvement based on user input

---

*This document serves as the definitive reference for the Marketing AI Hub architecture and should be updated as the platform evolves.* 