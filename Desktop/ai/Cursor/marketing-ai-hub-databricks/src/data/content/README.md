# Content JSON Files

This directory contains structured JSON files with all the placeholder content for each page of the Marketing AI Hub. These files make it easy to update content without modifying the React components.

## Files Overview

### 📚 `education.json`
Content for the Education & Training page including:
- Learning paths with progress tracking
- Quick action cards
- Recent resources and documentation

### 👥 `whoWeAre.json`
Team and organization information including:
- Leadership team profiles
- Development team members
- Technology partnerships
- Company values and principles
- Contact information

### 🔬 `aiResearchFeed.json`
AI research articles and industry insights including:
- Featured research papers
- Filter tags for categorization
- Recent articles from major AI companies

### 🚀 `aiLaunchFeed.json`
Product launches and industry updates including:
- Launch statistics
- Recent tool releases
- Upcoming product announcements

### 🗺️ `aiRoadmap.json`
Development roadmap and future plans including:
- Quarterly project timelines
- Community feature requests
- Progress tracking

### 📝 `aiRequestsIntake.json`
Request management system including:
- Dashboard statistics
- Recent request examples
- Form field definitions

### 🏠 `homePage.json`
Homepage content including:
- Hero section text
- Category navigation links
- AI recommendation cards

## How to Update Content

1. **Edit the JSON files** directly with your real content
2. **Maintain the structure** - keep the same field names and data types
3. **Test locally** to ensure the changes render correctly
4. **Deploy** using the same Databricks deployment process

## Data Structure Guidelines

- **Text fields**: Replace placeholder text with real content
- **Arrays**: Add/remove items as needed while maintaining object structure
- **Icons**: Use emoji or update to icon URLs/paths
- **Links**: Add real URLs where placeholder links exist
- **Colors**: CSS classes for styling (can be customized in Tailwind config)

## Example: Updating Team Members

```json
{
  "leadership": [
    {
      "name": "Your Real Name",
      "role": "Your Actual Title", 
      "icon": "👨‍💼",
      "bio": "Your real bio and background..."
    }
  ]
}
```

The React components will automatically consume the updated JSON data when you rebuild and deploy the application. 