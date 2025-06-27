# **Square Marketing AI Hub \- Style Guide**

**Version:** 1.0  
**Date:** June 2025  
**Maintainer:** Design & Engineering Team

---

## **Table of Contents**

1. [Design Principles](https://www-switchlabs-dev.filesusr.com/html/996eee_9204505b58c60cfc71bd13aef876b566.html#design-principles)  
2. [Color System](https://www-switchlabs-dev.filesusr.com/html/996eee_9204505b58c60cfc71bd13aef876b566.html#color-system)  
3. [Typography](https://www-switchlabs-dev.filesusr.com/html/996eee_9204505b58c60cfc71bd13aef876b566.html#typography)  
4. [Spacing & Layout](https://www-switchlabs-dev.filesusr.com/html/996eee_9204505b58c60cfc71bd13aef876b566.html#spacing--layout)  
5. [Components](https://www-switchlabs-dev.filesusr.com/html/996eee_9204505b58c60cfc71bd13aef876b566.html#components)  
6. [Interactive Elements](https://www-switchlabs-dev.filesusr.com/html/996eee_9204505b58c60cfc71bd13aef876b566.html#interactive-elements)  
7. [Layout Patterns](https://www-switchlabs-dev.filesusr.com/html/996eee_9204505b58c60cfc71bd13aef876b566.html#layout-patterns)  
8. [States & Animations](https://www-switchlabs-dev.filesusr.com/html/996eee_9204505b58c60cfc71bd13aef876b566.html#states--animations)  
9. [Responsive Design](https://www-switchlabs-dev.filesusr.com/html/996eee_9204505b58c60cfc71bd13aef876b566.html#responsive-design)  
10. [Usage Guidelines](https://www-switchlabs-dev.filesusr.com/html/996eee_9204505b58c60cfc71bd13aef876b566.html#usage-guidelines)

---

## **Design Principles**

### **Brand Alignment**

The Marketing AI Hub follows Square's design language, emphasizing:

* **Clarity**: Clean, minimal interfaces that prioritize content discovery  
* **Efficiency**: Streamlined workflows with quick access to tools  
* **Consistency**: Unified visual language across all components  
* **Accessibility**: WCAG 2.1 AA compliance with inclusive design practices

### **Visual Hierarchy**

* **Primary Actions**: Prominent CTA buttons using Square Blue  
* **Secondary Actions**: Subtle buttons with outline styling  
* **Content Organization**: Clear section divisions and card-based layouts  
* **Navigation**: Persistent sidebar with hierarchical structure

---

## **Color System**

### **Primary Palette**

#### **Square Blue**

```css
--square-blue: #006AFF;
--square-blue-hover: #0055CC;
--square-blue-light: #E6F0FF;
--square-blue-lighter: #F5F9FF;
```

**Usage**: Primary CTAs, links, focus states, brand elements

#### **Supporting Colors**

```css
--square-green: #00B67A;     /* Success states, positive indicators */
--square-yellow: #FFCF01;    /* Warning states, highlights */
--square-red: #EB5757;       /* Error states, alerts */
--button-green: #B1FF00;     /* Special action buttons */
```

### **Neutral Palette**

#### **Grays & Blacks**

```css
--square-black: #1D1D1D;        /* Primary text, headings */
--square-gray-dark: #4A4A4A;    /* Secondary text, icons */
--square-gray: #8E8E93;         /* Placeholder text, disabled states */
--square-gray-light: #D8D8D8;   /* Borders, dividers */
--square-gray-lighter: #F7F7F7; /* Input backgrounds, subtle fills */
--square-white: #FFFFFF;        /* Card backgrounds, text on dark */
```

#### **Background Colors**

```css
--bg-color: #F9FAFB;          /* Page background */
--card-bg: var(--square-white); /* Card and component backgrounds */
--field-bg: var(--square-gray-lighter); /* Form field backgrounds */
```

### **Usage Guidelines**

**Do:**

* Use Square Blue for primary actions and brand elements  
* Maintain sufficient contrast ratios (4.5:1 minimum)  
* Use neutral grays for text hierarchy  
* Apply consistent color meanings across the interface

**Don't:**

* Mix color meanings (e.g., red for success states)  
* Use colors outside the defined palette  
* Apply pure black (\#000000) for text  
* Overuse accent colors

---

## **Typography**

### **Font Family**

```css
font-family: "SquareSansText-Regular", -apple-system, BlinkMacSystemFont, 
             'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 
             'Helvetica Neue', sans-serif;
```

### **Font Weights**

* **Regular (400)**: Body text, descriptions, paragraphs  
* **Medium (500)**: Subheadings, emphasized text  
* **SemiBold (600)**: Headings, navigation, buttons

### **Type Scale**

#### **Headings**

```css
/* H1 - Page titles */
font-size: 1.2rem;
font-weight: 600;
color: var(--text-dark);

/* H2 - Section headers */
font-size: 1.5rem;
font-weight: 600;
margin-bottom: var(--spacing-md);

/* H3 - Category titles */
font-size: 1.125rem;
font-weight: 500;
margin-bottom: var(--spacing-lg);

/* H4 - Card titles */
font-size: 0.875rem;
font-weight: 500;
margin-bottom: var(--spacing-xs);
```

#### **Body Text**

```css
/* Default body */
font-size: 14px;
line-height: 1.5;
color: var(--text-dark);

/* Small text */
font-size: 0.75rem;
color: var(--square-gray);

/* Large text */
font-size: 1rem;
line-height: 1.6;
```

### **Usage Guidelines**

**Do:**

* Use consistent font weights for similar content types  
* Maintain readable line heights (1.4-1.6)  
* Apply proper text hierarchy  
* Use sentence case for most content

**Don't:**

* Mix too many font weights on one page  
* Use font sizes below 12px  
* Apply all caps extensively  
* Ignore responsive typography needs

---

## **Spacing & Layout**

### **Spacing Scale**

```css
--spacing-xs: 4px;    /* Tight spacing, inline elements */
--spacing-sm: 8px;    /* Small gaps, form elements */
--spacing-md: 16px;   /* Standard spacing, card padding */
--spacing-lg: 24px;   /* Section spacing, margins */
--spacing-xl: 32px;   /* Large sections, page margins */
--spacing-xxl: 48px;  /* Major section breaks */
```

### **Border Radius**

```css
--radius-sm: 4px;     /* Small elements, tags */
--radius-md: 8px;     /* Cards, buttons, inputs */
--radius-lg: 12px;    /* Large cards, modals */
```

### **Shadows**

```css
--shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.1);
--shadow-md: 0 4px 6px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1);
--shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.05), 0 4px 6px rgba(0, 0, 0, 0.05);
```

### **Grid Systems**

* **Main Layout**: CSS Grid with sidebar and main content areas  
* **Card Grids**: Responsive grid with auto-fit and minmax()  
* **Content Spacing**: Consistent vertical rhythm using spacing scale

---

## **Components**

### **Cards**

#### **Product Cards**

```css
.product-card {
  background: var(--card-bg);
  border-radius: var(--radius-md);
  padding: var(--spacing-lg);
  border: 1px solid var(--card-border);
  transition: all 0.2s ease;
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}
```

**Elements:**

* Icon: Emoji or image representation  
* Title: Bold heading with product name  
* Description: Brief explanation of functionality  
* Technology tags: Pills showing tech stack  
* CTA button: Primary action for prototypes  
* Favorite button: Star icon for saving

#### **Education Cards**

```css
.education-card {
  background: var(--card-bg);
  border-radius: var(--radius-md);
  padding: var(--spacing-xl);
  border: 1px solid var(--card-border);
  transition: all 0.2s ease;
}
```

### **Buttons**

#### **Primary Buttons**

```css
.product-cta-btn, .action-primary {
  background: var(--square-blue);
  color: var(--square-white);
  border: none;
  border-radius: var(--radius-md);
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.product-cta-btn:hover {
  background: var(--square-blue-hover);
  transform: translateY(-1px);
}
```

#### **Secondary Buttons**

```css
.action-secondary {
  background: transparent;
  color: var(--square-blue);
  border: 1px solid var(--square-blue);
  border-radius: var(--radius-md);
  padding: var(--spacing-sm) var(--spacing-md);
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-secondary:hover {
  background: var(--square-blue-light);
}
```

#### **Icon Buttons**

```css
.favorite-btn, .hamburger-menu {
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--spacing-sm);
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;
}

.favorite-btn:hover {
  background: var(--square-gray-lighter);
}
```

### **Form Elements**

#### **Input Fields**

```css
.search-bar, .form-group input {
  padding: var(--spacing-sm) var(--spacing-md);
  border: 1px solid var(--square-gray-light);
  border-radius: var(--radius-md);
  font-family: inherit;
  font-size: 14px;
  background-color: var(--field-bg);
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.search-bar:focus {
  outline: none;
  border-color: var(--square-blue);
  box-shadow: 0 0 0 3px rgba(0, 106, 255, 0.1);
  background-color: var(--square-white);
}
```

#### **Placeholder Text**

```css
.search-bar::placeholder {
  color: var(--square-gray);
}
```

### **Navigation**

#### **Sidebar Navigation**

```css
.sidebar-nav a {
  display: block;
  padding: var(--spacing-sm) var(--spacing-md);
  color: var(--square-gray-dark);
  text-decoration: none;
  border-radius: var(--radius-sm);
  font-size: 14px;
  transition: all 0.2s ease;
}

.sidebar-nav a:hover {
  background: var(--square-gray-lighter);
  color: var(--text-dark);
}

.sidebar-nav a.active {
  background: var(--square-blue-light);
  color: var(--square-blue);
  font-weight: 500;
}
```

#### **Hierarchical Navigation**

* Parent items expand to show sub-navigation  
* Active states propagate to parent items  
* Smooth transitions for expand/collapse

### **Badges & Tags**

#### **Status Badges**

```css
.product-badge, .status-badge {
  display: inline-block;
  padding: 2px var(--spacing-sm);
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

.product-badge.prototype {
  background: var(--square-blue-light);
  color: var(--square-blue);
}
```

#### **Technology Tags**

```css
.tech-tag {
  background: var(--square-gray-lighter);
  color: var(--square-gray-dark);
  padding: 2px var(--spacing-sm);
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 400;
}
```

---

## **Interactive Elements**

### **Hover States**

* **Cards**: Subtle lift effect with translateY(-2px) and enhanced shadow  
* **Buttons**: Background color change and slight lift  
* **Links**: Color change to Square Blue  
* **Icons**: Background color change for icon buttons

### **Focus States**

* **Inputs**: Blue border with subtle glow using box-shadow  
* **Buttons**: Consistent focus outline  
* **Navigation**: Clear visual indication of focused element

### **Active States**

* **Navigation**: Background color and text color change  
* **Buttons**: Slight depression effect  
* **Favorites**: Filled star icon with color change

### **Loading States**

* **Smooth transitions**: All interactive elements use 0.2s ease transitions  
* **Progressive enhancement**: Graceful degradation for reduced motion preferences

---

## **Layout Patterns**

### **Header Layout**

```css
.header-container {
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  align-items: center;
  padding: var(--spacing-lg);
  gap: var(--spacing-lg);
}
```

**Structure:**

* Left: Hamburger menu \+ Site title  
* Center: Search bar with icon  
* Right: Favorites filter button

### **Main Layout**

```css
.app-layout {
  display: flex;
  min-height: calc(100vh - header-height);
}

.sidebar-container {
  width: 250px;
  background: var(--square-white);
}

.main-container {
  flex: 1;
  padding: var(--spacing-xl);
}
```

### **Card Grids**

```css
.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: var(--spacing-lg);
  margin-top: var(--spacing-lg);
}
```

### **Content Sections**

* **Page headers**: Title and description with consistent spacing  
* **Section breaks**: Clear visual separation between content areas  
* **Content hierarchy**: Logical flow from general to specific

---

## **States & Animations**

### **Transition Properties**

```css
transition: all 0.2s ease;
```

### **Keyframe Animations**

```css
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### **State Management**

* **Active sections**: .active class for visible content  
* **Collapsed sidebar**: .collapsed class for mobile  
* **Favorited items**: .favorited class for saved tools  
* **Empty states**: Helpful guidance when no content is available

---

## **Responsive Design**

### **Breakpoints**

```css
/* Mobile First Approach */
@media (max-width: 768px) {
  /* Mobile styles */
}

@media (min-width: 769px) and (max-width: 1024px) {
  /* Tablet styles */
}

@media (min-width: 1025px) {
  /* Desktop styles */
}
```

### **Mobile Adaptations**

#### **Header**

* Adjusted grid proportions for smaller screens  
* Reduced spacing and font sizes  
* Simplified search container

#### **Navigation**

* Collapsible sidebar with overlay  
* Touch-friendly button sizes  
* Simplified navigation hierarchy

#### **Cards**

* Single column layout on mobile  
* Reduced padding and margins  
* Optimized touch targets

#### **Content**

* Adjusted typography scale  
* Simplified content layouts  
* Improved scroll behavior

---

## **Usage Guidelines**

### **Component Selection**

#### **When to Use Product Cards**

* Displaying tools, apps, or resources  
* Need for quick actions (CTA buttons)  
* Showing metadata (tech stack, status)  
* Enabling favorites functionality

#### **When to Use Education Cards**

* Static content presentation  
* Learning resources  
* Information without actions  
* Simple content hierarchy

#### **When to Use List Items**

* Navigation elements  
* Simple text-based content  
* Hierarchical information  
* Space-constrained areas

### **Accessibility Guidelines**

#### **Color & Contrast**

* Maintain 4.5:1 contrast ratio for normal text  
* Use 3:1 ratio for large text and UI elements  
* Don't rely solely on color to convey information  
* Provide alternative indicators for colorblind users

#### **Interactive Elements**

* Minimum 44px touch targets on mobile  
* Clear focus indicators for keyboard navigation  
* Descriptive link text and button labels  
* Proper ARIA labels and semantic HTML

#### **Typography**

* Readable font sizes (minimum 14px on mobile)  
* Adequate line spacing (1.4-1.6)  
* Proper heading hierarchy  
* Clear visual hierarchy

### **Performance Guidelines**

#### **CSS Organization**

* Use CSS custom properties for consistency  
* Minimize redundant styles  
* Leverage efficient selectors  
* Group related styles together

#### **Asset Optimization**

* Optimize font loading with font-display: swap  
* Use efficient image formats  
* Minimize CSS bundle size  
* Implement critical CSS for above-fold content

### **Brand Compliance**

#### **Visual Consistency**

* Always use Square's approved color palette  
* Maintain consistent spacing using the defined scale  
* Follow typography guidelines for brand alignment  
* Use approved iconography and imagery

#### **Voice & Tone**

* Clear, concise interface copy  
* Professional yet approachable language  
* Consistent terminology across the platform  
* Action-oriented button labels

---

## **Maintenance & Updates**

### **Version Control**

* Document all design token changes  
* Maintain backwards compatibility when possible  
* Update component documentation with changes  
* Test cross-browser compatibility

### **Style Guide Updates**

* Review quarterly for alignment with Square's design system  
* Update based on user feedback and usability testing  
* Coordinate with design system team for major changes  
* Maintain changelog of significant updates

### **Implementation Notes**

* Use CSS custom properties for theming flexibility  
* Implement proper fallbacks for older browsers  
* Test responsive behavior across devices  
* Validate accessibility compliance regularly

---

**Document Status**: ✅ Complete  
**Last Updated**: June 2025  
**Next Review**: Quarterly  
**Contact**: Design & Engineering Team for questions or updates

