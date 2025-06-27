# **🎨 Style Guide Summary (For Devs)**

## **1\. Color Tokens (Tailwind Overrides)**

```javascript
// tailwind.config.js
colors: {
  brand: {
    blue: '#006AFF',
    blueHover: '#0055CC',
    green: '#00B67A',
    yellow: '#FFCF01',
    red: '#EB5757'
  },
  gray: {
    dark: '#4A4A4A',
    light: '#D8D8D8',
    lighter: '#F7F7F7'
  }
}
```

## **2\. Typography**

* Font: `"SquareSansText-Regular", system-ui`

* Sizes:

  * Body: `text-sm`

  * H1: `text-2xl font-semibold`

  * H2: `text-xl font-semibold`

  * Cards: `text-base font-medium`

## **3\. Layout & Spacing**

* Grid: `grid grid-cols-[auto,1fr]` with `gap-6`

* Padding scale: `p-2`, `p-4`, `p-6`

* Border radius:

  * Small: `rounded-sm`

  * Default: `rounded-md`

  * Large: `rounded-lg`

## **4\. Components**

### **Buttons**

```
<button className="bg-brand-blue text-white rounded-md px-4 py-2 hover:bg-brand-blueHover">
  CTA
</button>
```

### **ToolCard**

```
<div className="bg-white border p-6 rounded-md shadow-sm hover:shadow-md transition">
  <h3 className="text-lg font-semibold">Tool Name</h3>
  <p className="text-gray-dark">Description...</p>
</div>
```

### **Search Bar**

```
<input
  className="w-full px-4 py-2 border border-gray-light rounded-md focus:ring-2 focus:ring-brand-blue"
  placeholder="Search tools..."
/>
```

---

**Next Steps:**

* Set up project repos if not already done

* Align with Design team on any remaining tokens/components

* Assign ownership for components and endpoints

* Begin implementation from navigation shell down