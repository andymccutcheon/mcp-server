# Square Marketing AI Hub v2.0

A centralized single-page web application designed to provide marketers with streamlined access to all AI-powered tools, prototypes, resources, and initiatives within the Square ecosystem.

## 🚀 Features

### Core Features (MVP)
- **🧭 Navigation System**: Responsive sidebar with category and status filtering
- **🔍 Tool Discovery**: Card-based grid layout with search and filtering capabilities
- **⭐ Favorites System**: Save and organize your most-used tools
- **📱 Responsive Design**: Mobile-first approach with collapsible navigation
- **🎯 Direct Tool Access**: "Use it now" CTAs linking to live tools
- **📊 Real-time Search**: Instant filtering across tool names, descriptions, and tech stacks

### Design System
- **🎨 Square Brand Compliance**: Follows Square's design language and color palette
- **🖼️ Branded Icons**: Uses actual tool icons from Square's CDN for Live Prototypes
- **♿ Accessibility**: WCAG 2.1 AA compliant with keyboard navigation support
- **⚡ Performance**: Optimized for < 2s load times and < 300ms search responses
- **📐 Consistent Spacing**: Utility-first CSS with standardized spacing scale

## 🛠️ Tech Stack

- **Frontend**: React 18+ with TypeScript
- **Styling**: Tailwind CSS with custom design tokens
- **Build Tool**: Vite for fast development and optimized builds
- **State Management**: React hooks with Context API
- **Package Manager**: Yarn (installed via Homebrew)

## 🏗️ Architecture

```
src/
├── components/
│   ├── common/          # Reusable UI components (Button, SearchBar)
│   ├── layout/          # Layout components (Header, Sidebar)
│   ├── cards/           # Card components (ToolCard)
│   └── features/        # Feature-specific components (ToolGrid)
├── types/               # TypeScript type definitions
├── data/                # Mock data and API interfaces
├── App.tsx              # Main application component
└── main.tsx             # Application entry point
```

## 🚦 Getting Started

### Prerequisites
- Node.js v18+
- Yarn v1.22+ (installed via Homebrew)
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd marketing-ai-hub
   ```

2. **Install dependencies**
   ```bash
   yarn install
   ```

3. **Start development server**
   ```bash
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn lint` - Run ESLint

## 📋 Tool Categories

The application organizes tools into the following categories:

- **Live Prototypes**: Working prototypes ready for testing
- **Infrastructure**: Backend tools and platforms
- **Production Apps**: Fully deployed applications
- **AIDA-Supported**: AI-powered tools with AIDA integration
- **Educational Resources**: Learning materials and documentation

## 🎯 Tool Status Types

- **Active**: Fully operational and supported
- **Beta**: Feature-complete but in testing phase
- **Prototype**: Early-stage development
- **Coming Soon**: Planned for future release
- **Deprecated**: No longer maintained

## 🎨 Design Tokens

### Colors
```css
/* Primary Brand Colors */
--square-blue: #006AFF
--square-blue-hover: #0055CC
--square-blue-light: #E6F0FF

/* Status Colors */
--square-green: #00B67A    /* Success/Active */
--square-yellow: #FFCF01   /* Warning/Beta */
--square-red: #EB5757      /* Error/Deprecated */

/* Neutral Palette */
--square-black: #1D1D1D
--square-gray-dark: #4A4A4A
--square-gray: #8E8E93
--square-gray-light: #D8D8D8
--square-gray-lighter: #F7F7F7
```

### Spacing Scale
```css
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--spacing-xl: 32px
--spacing-xxl: 48px
```

## 🔧 Customization

### Data Sources
The application now uses real data from `src/data/products.json` for Live Prototypes, Infrastructure, Production Apps, and AIDA-Supported tools. Educational resources are managed in `src/data/mockData.ts`.

### Live Prototypes
The current Live Prototypes include:
- **SallyGPT**: Prompt evaluation and feedback tool
- **Picasso**: AI-powered content generation
- **Streamlink**: Hub for internal AI assistants  
- **messageCraft**: Message refinement tool
- **LFC Templates**: Lifecycle content templates
- **AndyGPT**: Campaign concept transformer
- **AudiencePrompt**: SQL query generator
- **AudiencePond**: Visual audience segment builder

### Adding New Tools
To add new tools, update the `products.json` file or add to `mockData.ts`. Example tool structure:

```typescript
{
  id: 'unique-id',
  name: 'Tool Name',
  description: 'Tool description...',
  icon: '🔧',
  category: 'Live Prototypes',
  status: 'Active',
  techStack: ['React', 'Node.js'],
  links: {
    primary: 'https://tool-url.com',
    documentation: 'https://docs-url.com'
  },
  metadata: {
    lastUpdated: '2025-06-01',
    team: 'Team Name',
    version: '1.0.0'
  }
}
```

### Modifying Design Tokens
Update the Tailwind configuration in `tailwind.config.js` to modify colors, spacing, or other design tokens.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (single column, collapsible sidebar)
- **Tablet**: 768px - 1024px (two columns)
- **Desktop**: > 1024px (three columns, persistent sidebar)

## 🖼️ Icon Handling

The application intelligently handles both image URLs and emoji icons with category-specific styling:
- **Live Prototypes**: Large circular icons (125px x 125px) with actual branded images from Square's CDN
- **Other Categories**: Small square icons (32px x 32px) with placeholder images or emoji fallbacks
- **Error Handling**: Automatic fallback to emoji if image fails to load
- **Responsive**: Icons are optimized for all screen sizes
- **Clean Design**: Status badges removed for a cleaner, more focused appearance
- **Enhanced Typography**: Larger, bolder titles (1.7rem) with improved readability and spacing

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader compatibility
- High contrast color ratios (4.5:1 minimum)
- Proper alt text for all images

## 🔮 Future Enhancements

### Phase 2 Features
- **Analytics Dashboard**: Usage metrics and adoption tracking
- **Personalized Recommendations**: AI-powered tool suggestions
- **Advanced Search**: Faceted search with saved queries

### Phase 3 Features
- **Community Features**: Ratings, comments, and user examples
- **Integration Hub**: Direct tool embedding and SSO
- **Learning Center**: Interactive tutorials and best practices

## 🚀 Deployment

### nginx Configuration
The application includes a custom nginx configuration (`nginx.conf`) optimized for Square's Kubernetes infrastructure:

- **Health Check Endpoints**: Includes both `/_status` and `/health` endpoints for Envoy proxy health checks
- **SPA Routing Support**: Proper fallback to `index.html` for React Router
- **Security Headers**: X-Frame-Options, X-Content-Type-Options, and XSS protection
- **Gzip Compression**: Optimized compression for static assets
- **Cache Control**: Appropriate caching strategies for different file types

**Note**: The `/_status` endpoint is specifically required for Envoy proxy health checks in Square's Cloud CD deployment pipeline.

## 🤝 Contributing

1. Follow the established component architecture
2. Maintain TypeScript type safety
3. Adhere to the design system guidelines
4. Test responsive behavior across devices
5. Ensure accessibility compliance

## 📄 License

This project is proprietary to Square, Inc.

## 📞 Support

For questions or support:
- **Engineering Team**: [engineering-team@squareup.com]
- **Product Owner**: Andy McCutcheon
- **Design System**: [design-system@squareup.com]

---

**Built with ❤️ by the Square Marketing & Engineering Teams** # Build trigger: Thu Jun 12 10:09:55 MDT 2025
