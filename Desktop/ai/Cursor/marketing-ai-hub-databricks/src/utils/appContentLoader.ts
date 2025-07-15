import { AppContent, AppDocumentation, getAppContentBySlug } from '../data/appContent';

// Import all JSON files directly as modules
import audiencepondJson from '../data/content/json/audiencepond_standardized.json';
import lfctemplatesJson from '../data/content/json/lfctemplates_standardized.json';
import messagecraftJson from '../data/content/json/messagecraft_standardized.json';
import metapodJson from '../data/content/json/metapod_standardized.json';
import picassoJson from '../data/content/json/picasso_full_standardized.json';
import sallygptJson from '../data/content/json/sallygpt_standardized.json';
import selmagptJson from '../data/content/json/selmagpt_standardized.json';
import streamlinkJson from '../data/content/json/streamlink_standardized.json';
import gtmcopilotJson from '../data/content/json/gtmcopilot_standardized.json';
import kakunaJson from '../data/content/json/kakuna_standardized.json';

// Map slugs to their corresponding JSON content
const jsonContentMap: Record<string, any> = {
  // Standard mappings
  'audiencepond': audiencepondJson,
  'audience-pond': audiencepondJson, // Handle both slug formats
  'lfctemplates': lfctemplatesJson,
  'lfc-templates': lfctemplatesJson,
  'messagecraft': messagecraftJson,
  'metapod': metapodJson,
  'picasso': picassoJson,
  'sallygpt': sallygptJson,
  'selmagpt': selmagptJson,
  'streamlink': streamlinkJson, 
  "kakuna": kakunaJson,
  "gtmcopilot": gtmcopilotJson
};

/**
 * Helper function to find JSON content with flexible matching
 * This helps handle case differences and different slug formats
 */
const findJsonContent = (slug: string): any => {
  // First try exact match
  if (jsonContentMap[slug]) {
    return jsonContentMap[slug];
  }
  
  // Try lowercase
  const lowerSlug = slug.toLowerCase();
  if (jsonContentMap[lowerSlug]) {
    return jsonContentMap[lowerSlug];
  }
  
  // Try with/without hyphens
  const slugWithHyphen = lowerSlug.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
  if (jsonContentMap[slugWithHyphen]) {
    return jsonContentMap[slugWithHyphen];
  }
  
  const slugWithoutHyphen = lowerSlug.replace(/-/g, '');
  if (jsonContentMap[slugWithoutHyphen]) {
    return jsonContentMap[slugWithoutHyphen];
  }
  
  // Handle special cases
  if (lowerSlug === 'lfctemplates' || lowerSlug === 'lfc-templates' || lowerSlug === 'lfctemplate') {
    return lfctemplatesJson;
  }
  
  if (lowerSlug === 'audiencepond' || lowerSlug === 'audience-pond') {
    return audiencepondJson;
  }
  
  return null;
};

/**
 * Function to get full app content with loaded content
 * Combines the base app content with documentation from various sources
 */
export const getFullAppContent = async (slug: string): Promise<AppContent | undefined> => {
  try {
    console.log(`Getting full app content for ${slug}`);
    
    // Get the base app content
    const appContent = getAppContentBySlug(slug);
    if (!appContent) {
      console.error(`No app content found for slug: ${slug}`);
      return undefined;
    }
    
    // Clone the app content to avoid modifying the original
    const fullContent: AppContent = { ...appContent };
    
    // Try to load the documentation content from the structured JSON
    const structuredJsonHtml = await fetchStructuredJsonContent(slug);
    
    if (structuredJsonHtml) {
      console.log(`Using structured JSON content for ${slug}`);
      
      // Create a documentation object if it doesn't exist
      if (!fullContent.documentation) {
        fullContent.documentation = {
          title: fullContent.slug,
          contributors: [],
          lastUpdated: new Date().toLocaleDateString(),
          content: ''
        };
      }
      
      // Set the content from the structured JSON
      if (fullContent.documentation) {
        fullContent.documentation.content = structuredJsonHtml;
      }
      return fullContent;
    }
    
    // If structured JSON content wasn't available, try the integrated approach
    console.log(`Trying integrated content for ${slug}`);
    const integratedHtml = await fetchIntegratedContent(slug);
    
    if (integratedHtml) {
      console.log(`Using integrated content for ${slug}`);
      
      // Create a documentation object if it doesn't exist
      if (!fullContent.documentation) {
        fullContent.documentation = {
          title: fullContent.slug,
          contributors: [],
          lastUpdated: new Date().toLocaleDateString(),
          content: ''
        };
      }
      
      // Set the content from the integrated approach
      if (fullContent.documentation) {
        fullContent.documentation.content = integratedHtml;
      }
      return fullContent;
    }
    
    // If we still don't have content, return the app content without HTML content
    console.log(`No HTML content found for ${slug}, returning base app content`);
    return fullContent;
  } catch (error) {
    console.error(`Error in getFullAppContent for ${slug}:`, error);
    return undefined;
  }
};

/**
 * Helper function to capitalize first letter of a string
 */
const capitalizeFirstLetter = (string: string): string => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};

/**
 * Map slugs to their corresponding RTF filenames
 */
const mapSlugToRtfFilename = (slug: string): string => {
  const rtfFileMap: Record<string, string> = {
    'sallygpt': 'SallyGPT FAQ (go_sallygptfaq).rtf',
    'picasso': 'picasso.md', // Fallback to markdown since no RTF version exists
    'metapod': 'metapod_structured.json',
    'messagecraft': 'MessageCraft AI (go_messagecraftfaq).rtf',
    'lfc-templates': 'LFC Templates_ User Guide (go_lfctemplatesfaq).rtf',
    'selmagpt': '👋 Meet Selma_ Your Square Lifecycle Marketing Co-Pilot.rtf',
    'streamlink': 'Streamlink FAQ - go_streamlinkfaq.rtf',
    'audience-pond': '📘 AudiencePrompt User Guide (go_audiencepondFAQ).rtf'
  };
  
  return rtfFileMap[slug] || `${slug}.rtf`;
};

/**
 * Improved RTF to HTML converter for basic RTF files
 * This is still a simplified version but handles more RTF formatting
 */
const convertRtfToHtml = (rtfText: string): string => {
  if (!rtfText) return '';
  
  // Remove RTF headers and control sequences
  let html = rtfText
    .replace(/^[\s\S]*\\rtf1[\s\S]*?\\viewkind4/, '') // Remove RTF header
    .replace(/\{\\[\w\*]+\s?[^{}]*\}/g, '') // Remove control groups
    .replace(/\\pard/g, '\n') // Convert paragraph markers to newlines
    .replace(/\\par\s?/g, '\n\n') // Convert paragraph endings to double newlines
    .replace(/\\tab\s?/g, '    ') // Convert tabs to spaces
    .replace(/\\line\s?/g, '\n') // Convert line breaks
    .replace(/\\bullet\s?/g, '• ') // Convert bullets
    .replace(/\\b(\s+)/g, '<strong>$1</strong>') // Bold text
    .replace(/\\i(\s+)/g, '<em>$1</em>') // Italic text
    .replace(/\\ul(\s+)/g, '<u>$1</u>') // Underlined text
    .replace(/\\strike(\s+)/g, '<strike>$1</strike>') // Strikethrough text
    .replace(/\\f\d+\s?/g, '') // Remove font specifications
    .replace(/\\fs\d+\s?/g, '') // Remove font size specs
    .replace(/\\cf\d+\s?/g, '') // Remove color specs
    .replace(/\\[a-z0-9]+/g, '') // Remove other control words
    .replace(/\\\\/g, '\\') // Convert escaped backslashes
    .replace(/\\'[0-9a-f]{2}/g, '') // Remove hex characters
    .replace(/\\~|\\-|\\_|\\:|\\;|\\,|\\\}|\\\{/g, '') // Remove special chars
    .replace(/\{\\\*[^{}]*\}/g, '') // Remove additional info groups
    .replace(/\{\\\*\\[^\}]*\}/g, '') // Remove more advanced info groups
    .replace(/\n\s*\n/g, '\n\n') // Normalize line breaks
    .replace(/^\s+|\s+$/g, ''); // Trim whitespace
  
  // Convert newlines to paragraphs
  html = html.split(/\n\s*\n/).map(p => `<p>${p.trim()}</p>`).join('');
  
  // Handle basic formatting that might be in markdown-style in the RTF
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'); // Bold
  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>'); // Italic
  html = html.replace(/```(.*?)```/g, '<code>$1</code>'); // Code
  html = html.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-blue-600 hover:underline">$1</a>'); // Links
  
  // Headings (simple matching for # style markdown headings that might be in the RTF)
  html = html.replace(/<p>#{3}\s*(.*?)<\/p>/g, '<h3>$1</h3>');
  html = html.replace(/<p>#{2}\s*(.*?)<\/p>/g, '<h2>$1</h2>');
  html = html.replace(/<p>#\s*(.*?)<\/p>/g, '<h1>$1</h1>');
  
  // Add CSS for better styling
  return `<div class="rtf-content prose prose-gray max-w-none">${html}</div>`;
};

/**
 * Enhanced markdown to HTML converter
 * Provides better handling of Markdown elements with improved styling
 */
const convertMarkdownToHtml = (markdown: string): string => {
  if (!markdown) return '';

  let html = markdown;

  // Convert code blocks (```code```) - must do this before other formatting
  html = html.replace(/```([^`]+)```/g, '<pre><code>$1</code></pre>');
  
  // Convert inline code (`code`) - must do this before other formatting
  html = html.replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-1 rounded text-sm">$1</code>');

  // Convert headers: # Header -> <h1>Header</h1>, ## Header -> <h2>Header</h2>, etc.
  html = html.replace(/^### (.*$)/gim, '<h3 class="text-lg font-semibold mt-6 mb-2">$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold mt-8 mb-3">$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold mt-10 mb-4">$1</h1>');
  
  // Convert bold: **text** -> <strong>text</strong>
  html = html.replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>');
  
  // Convert italic: *text* -> <em>text</em>
  html = html.replace(/\*([^\*]+)\*/gim, '<em>$1</em>');
  
  // Convert links: [text](url) -> <a href="url">text</a>
  html = html.replace(/\[(.*?)\]\((.*?)\)/gim, '<a href="$2" class="text-blue-600 hover:underline">$1</a>');
  
  // Convert unordered lists: * item -> <li>item</li>
  html = html.replace(/^\* (.*$)/gim, '<li class="ml-5">$1</li>');
  
  // Convert ordered lists: 1. item -> <li>item</li>
  html = html.replace(/^\d+\. (.*$)/gim, '<li class="ml-5">$1</li>');
  
  // Wrap lists with proper tags
  let hasUl = html.includes('<li');
  if (hasUl) {
    // First, wrap all list items in <ul> tags
    html = html.replace(/(<li.*>.*<\/li>)/gim, '<ul class="list-disc my-4">$1</ul>');
    
    // Then remove duplicate <ul> tags
    html = html.replace(/<\/ul>\s*<ul class="list-disc my-4">/gim, '');
  }
  
  // Convert horizontal lines: --- -> <hr>
  html = html.replace(/^---$/gim, '<hr class="my-6 border-t border-gray-300">');
  
  // Convert paragraphs: empty line between text -> <p>text</p>
  // This needs to happen after lists to avoid messing them up
  const paragraphs = html.split(/\n\n+/);
  html = paragraphs.map(p => {
    // Skip if already wrapped in a block element
    if (p.trim().startsWith('<h') || 
        p.trim().startsWith('<ul') || 
        p.trim().startsWith('<pre') || 
        p.trim().startsWith('<hr') ||
        p.trim().startsWith('<p')) {
      return p;
    }
    return `<p class="mb-4">${p.replace(/\n/g, '<br>')}</p>`;
  }).join('\n\n');
  
  // Convert tables
  if (html.includes('|')) {
    // Process table rows
    const rows = html.split('\n').filter(row => row.includes('|'));
    if (rows.length > 2) {
      const tableHtml = '<table class="min-w-full border border-gray-200 rounded-lg my-6">' +
        '<thead class="bg-gray-50">' +
        '<tr>' +
        rows[0].split('|')
          .filter(cell => cell.trim().length > 0)
          .map(cell => `<th class="px-4 py-2 text-left text-sm font-medium text-gray-900">${cell.trim()}</th>`)
          .join('') +
        '</tr>' +
        '</thead>' +
        '<tbody class="divide-y divide-gray-200">' +
        rows.slice(2).map(row => 
          '<tr>' + 
          row.split('|')
            .filter(cell => cell.trim().length > 0)
            .map(cell => `<td class="px-4 py-2 text-sm text-gray-700">${cell.trim()}</td>`)
            .join('') + 
          '</tr>'
        ).join('') +
        '</tbody>' +
        '</table>';
      
      // Find and replace the table in the HTML
      const tableStart = html.indexOf(rows[0]);
      const tableEnd = html.indexOf(rows[rows.length-1]) + rows[rows.length-1].length;
      html = html.substring(0, tableStart) + tableHtml + html.substring(tableEnd);
    }
  }
  
  return `<div class="markdown-content prose prose-gray max-w-none">${html}</div>`;
};

/**
 * Helper function to format text with markdown-like formatting
 */
const formatTextWithMarkdown = (text: string): string => {
  if (!text) return '';
  
  let formattedText = text;

  // Bold text (**text**)
  formattedText = formattedText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // Italic text (*text*)
  formattedText = formattedText.replace(/\*(.*?)\*/g, '<em>$1</em>');

  // Code blocks (```code```)
  formattedText = formattedText.replace(/```([^`]+)```/g, '<pre><code>$1</code></pre>');

  // Inline code (`code`)
  formattedText = formattedText.replace(/`([^`]+)`/g, '<code class="bg-gray-100 px-1 rounded text-sm">$1</code>');

  // Links ([text](url))
  formattedText = formattedText.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-blue-600 hover:underline">$1</a>');

  return formattedText;
};

// In a browser environment, we can't use filesystem APIs directly
// This function loads the documentation metadata from the app content
export const loadAppDocumentation = async (slug: string): Promise<AppDocumentation | undefined> => {
  try {
    console.log(`Loading documentation metadata for ${slug}`);
    
    // Get the base app content
    const appContent = getAppContentBySlug(slug);
    if (!appContent) {
      console.error(`No app content found for slug: ${slug}`);
      return undefined;
    }
    
    if (!appContent.documentation) {
      console.log(`No documentation metadata exists for ${slug}`);
      return undefined;
    }
    
    // Return the documentation object from the app content
    console.log(`Loaded documentation metadata for ${slug}:`, appContent.documentation);
    return appContent.documentation;
  } catch (error) {
    console.error(`Error loading documentation metadata for ${slug}:`, error);
    return undefined;
  }
};

/**
 * Fetch RTF content for a slug from the rtf directory
 * Try multiple paths to find the RTF file
 */
export const fetchRtfContent = async (slug: string): Promise<string | undefined> => {
  try {
    const rtfFilename = mapSlugToRtfFilename(slug);
    console.log(`Fetching RTF for ${slug} (file: ${rtfFilename})`);
    
    // Try multiple paths in sequence
    const pathsToTry = [
      `/src/data/content/rtf/${rtfFilename}`,  // Original path
      `/data/content/rtf/${rtfFilename}`,      // Try without src
      `/content/rtf/${rtfFilename}`,           // Try just content/rtf
      `/rtf/${rtfFilename}`                    // Try just rtf folder
    ];
    
    let rtfContent: string | undefined = undefined;
    let successPath = '';
    
    // Try each path in sequence until one works
    for (const path of pathsToTry) {
      try {
        console.log(`Trying path: ${path}`);
        const response = await fetch(path);
        if (response.ok) {
          rtfContent = await response.text();
          successPath = path;
          console.log(`Successfully fetched RTF from ${path}, length: ${rtfContent.length}`);
          break;
        } else {
          console.log(`Path ${path} failed: ${response.status} ${response.statusText}`);
        }
      } catch (e) {
        console.log(`Error with path ${path}:`, e);
        // Continue to next path
      }
    }
    
    // If RTF content was found, return it
    if (rtfContent) {
      return rtfContent;
    }
    
    // If no RTF content was found and this is Picasso, try markdown
    if (slug === 'picasso' || rtfFilename === 'picasso.md') {
      console.log(`Falling back to markdown for ${slug}`);
      return await fetchMarkdownContent(slug);
    }
    
    // No content found
    console.error(`Could not find RTF file for ${slug} in any location`);
    return undefined;
  } catch (error) {
    console.error(`Error in fetchRtfContent for ${slug}:`, error);
    return undefined;
  }
};

/**
 * Fetch markdown content (used as fallback for picasso)
 * Try multiple paths to find the markdown file
 */
export const fetchMarkdownContent = async (slug: string): Promise<string | undefined> => {
  try {
    console.log(`Fetching markdown for ${slug}`);
    
    // Try multiple paths in sequence
    const pathsToTry = [
      `/documentation/${slug}.md`,       // Original path
      `/src/data/content/documentation/${slug}.md`, // New path
      `/data/content/documentation/${slug}.md`,     // Try without src
      `/content/documentation/${slug}.md`,          // Try just content/docs
      `/src/data/content/${slug}.md`,              // Original content location
      `/${slug}.md`                                // Root path
    ];
    
    let markdownContent: string | undefined = undefined;
    let successPath = '';
    
    // Try each path in sequence until one works
    for (const path of pathsToTry) {
      try {
        console.log(`Trying markdown path: ${path}`);
        const response = await fetch(path);
        if (response.ok) {
          markdownContent = await response.text();
          successPath = path;
          console.log(`Successfully fetched markdown from ${path}, length: ${markdownContent.length}`);
          break;
        } else {
          console.log(`Path ${path} failed: ${response.status} ${response.statusText}`);
        }
      } catch (e) {
        console.log(`Error with path ${path}:`, e);
        // Continue to next path
      }
    }
    
    // If markdown content was found, return it
    if (markdownContent) {
      return markdownContent;
    }
    
    // No content found
    console.error(`Could not find markdown file for ${slug} in any location`);
    return undefined;
  } catch (error) {
    console.error(`Error fetching markdown for ${slug}:`, error);
    return undefined;
  }
};

/**
 * Fetch content using an integrated approach that tries both RTF and markdown
 * This function simplifies the process by handling all content retrieval in one place
 */
export const fetchIntegratedContent = async (slug: string): Promise<string | undefined> => {
  try {
    console.log(`Fetching integrated content for ${slug}`);
    
    const rtfFilename = mapSlugToRtfFilename(slug);
    
    // For Metapod, try text file first (special case for reliability)
    if (slug === 'metapod') {
      try {
        console.log(`Using plain text for Metapod`);
        const response = await fetch(`/json/metapod_structured.json`);
        if (response.ok) {
          const plainText = await response.text();
          console.log(`Successfully loaded plain text for Metapod, length: ${plainText.length}`);
          // Simple HTML formatting for the plain text
          const html = plainText
            .split('\n\n')
            .map(para => {
              if (para.trim().startsWith('#') || para.trim().startsWith('-')) {
                return `<p class="font-bold">${para}</p>`;
              }
              return `<p>${para}</p>`;
            })
            .join('\n');
          return `<div class="prose prose-gray max-w-none">${html}</div>`;
        }
      } catch (e) {
        console.log(`Error loading plain text for Metapod:`, e);
      }
    }
    
    // For Picasso, always use markdown
    if (slug === 'picasso') {
      console.log(`Using markdown for Picasso`);
      const markdownContent = await fetchMarkdownContent(slug);
      if (markdownContent) {
        return convertMarkdownToHtml(markdownContent);
      }
      return undefined;
    }
    
    // Try RTF from multiple locations
    const rtfPathsToTry = [
      `/src/data/content/rtf/${rtfFilename}`,  // Original path
      `/rtf/${rtfFilename}`,                   // New public path
      `/data/content/rtf/${rtfFilename}`       // Alternative path
    ];
    
    for (const path of rtfPathsToTry) {
      try {
        console.log(`Trying RTF from ${path}`);
        const response = await fetch(path);
        if (response.ok) {
          const rtfContent = await response.text();
          console.log(`Successfully loaded RTF from ${path}, length: ${rtfContent.length}`);
          return convertRtfToHtml(rtfContent);
        }
      } catch (e) {
        console.log(`Error trying RTF from ${path}:`, e);
      }
    }
    
    // If RTF failed, try markdown as fallback
    console.log(`Trying markdown as fallback for ${slug}`);
    try {
      const markdownContent = await fetchMarkdownContent(slug);
      if (markdownContent) {
        return convertMarkdownToHtml(markdownContent);
      }
    } catch (error) {
      console.log(`Error loading markdown fallback for ${slug}:`, error);
    }
    
    // As a last resort, try a text file with the slug name
    try {
      console.log(`Trying text file as final fallback for ${slug}`);
      const response = await fetch(`/rtf/${slug}.txt`);
      if (response.ok) {
        const textContent = await response.text();
        console.log(`Successfully loaded text for ${slug}, length: ${textContent.length}`);
        // Simple HTML formatting for the text
        const html = textContent
          .split('\n\n')
          .map(para => `<p>${para}</p>`)
          .join('\n');
        return `<div class="prose prose-gray max-w-none">${html}</div>`;
      }
    } catch (e) {
      console.log(`Error loading text fallback for ${slug}:`, e);
    }
    
    console.log(`No content found for ${slug}`);
    return undefined;
  } catch (error) {
    console.error(`Error in fetchIntegratedContent for ${slug}:`, error);
    return undefined;
  }
};

/**
 * Fetch structured JSON content for a product
 * This function loads content from imported JSON modules instead of HTTP requests
 */
export const fetchStructuredJsonContent = async (slug: string): Promise<string | undefined> => {
  try {
    console.log(`Loading structured JSON content for ${slug}`);
    
    // Debug: Log available JSON keys
    console.log('Available JSON files:', Object.keys(jsonContentMap));
    
    // Get the JSON content using the flexible matcher
    const jsonContent = findJsonContent(slug);
    
    if (!jsonContent) {
      console.log(`No structured JSON found for ${slug} after flexible matching`);
      return undefined;
    }
    
    console.log(`Successfully loaded JSON content for ${slug}`);
    
    // Convert the structured JSON to formatted HTML content
    return convertJsonToHtml(jsonContent, slug);
  } catch (error) {
    console.error(`Error loading structured JSON for ${slug}:`, error);
    return undefined;
  }
};

/**
 * Convert structured JSON to HTML
 * This function transforms the structured JSON data into nicely formatted HTML
 */
const convertJsonToHtml = (json: any, slug: string): string => {
  if (!json || !json.sections || !Array.isArray(json.sections)) {
    console.error(`Invalid JSON structure for ${slug}`);
    return `<div class="error-message">Error: Invalid content structure</div>`;
  }
  
  let html = '';
  let tocHtml = '';
  
  // Add title section
  html += `<div class="mb-8">
    <h1 class="text-3xl font-bold text-gray-900 mb-4">${json.title || slug}</h1>
  `;
  
  // Process metadata if available
  if (json.metadata) {
    html += `<div class="flex flex-wrap gap-4 text-sm">`;
    
    // Author
    if (json.metadata.author) {
      html += `<div class="flex items-center gap-2"><span>👤</span> <span>Author: <strong class="text-gray-700">${json.metadata.author}</strong></span></div>`;
    }
    
    // Contributors
    if (json.metadata.contributors) {
      html += `<div class="flex items-center gap-2"><span>👤</span> <span>Contributors: <strong class="text-gray-700">${json.metadata.contributors}</strong></span></div>`;
    }
    
    // Date or Last Updated
    if (json.metadata.date || json.metadata.lastUpdated) {
      const dateLabel = json.metadata.lastUpdated ? 'Last updated' : 'Date';
      const dateValue = json.metadata.lastUpdated || json.metadata.date;
      html += `<div class="flex items-center gap-2"><span>🗓️</span> <span>${dateLabel}: <strong class="text-gray-700">${dateValue}</strong></span></div>`;
    }
    
    // Links
    if (json.metadata.links && json.metadata.links.length > 0) {
      json.metadata.links.forEach((link: any) => {
        if (link.url && link.url.startsWith('http')) {
          html += `<div class="flex items-center gap-2"><span>🔗</span> <span>${link.label || 'Link'}: <a href="${link.url}" target="_blank" class="text-blue-600 hover:underline">${link.label || link.url}</a></span></div>`;
        } else {
          html += `<div class="flex items-center gap-2"><span>🔗</span> <span>${link.label || 'Link'}: <strong class="text-gray-700">${link.url || link.label}</strong></span></div>`;
        }
      });
    }
    
    html += `</div>`;
  }
  
  html += `</div>`;
  
  // Generate table of contents
  if (json.sections.length > 1) {
    tocHtml = `<nav class="bg-gray-50 p-4 rounded-lg mb-8">
      <h2 class="text-lg font-semibold mb-3 text-gray-900">Contents</h2>
      <ul class="list-none space-y-1">`;
      
    json.sections.forEach((section: any) => {
      if (section.title) {
        tocHtml += `<li><a href="#${section.id || slugify(section.title)}" class="text-blue-600 hover:underline">${section.title}</a></li>`;
      }
    });
    
    tocHtml += `</ul></nav>`;
  }
  
  // Include table of contents in HTML
  html += tocHtml;
  
  // Process all sections
  json.sections.forEach((section: any, index: number) => {
    html += processStandardizedSection(section, index, slug);
  });
  
  return html;
};

/**
 * Helper function to slugify a string for use in IDs
 */
const slugify = (text: string): string => {
  return text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
    .replace(/\-\-+/g, '-')         // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start of text
    .replace(/-+$/, '');            // Trim - from end of text
};

/**
 * Process a single section from the standardized JSON structure
 */
const processStandardizedSection = (section: any, index: number, slug: string): string => {
  if (!section.title) {
    return '';
  }
  
  const sectionId = section.id || slugify(section.title);
  
  let sectionHtml = `<section id="${sectionId}" class="mb-10 pb-6 border-b border-gray-100">
    <h2 class="text-2xl font-bold text-gray-900 mb-4">${section.title}</h2>
  `;
  
  // Process content based on the section type and structure
  if (section.content) {
    // Process main text if available
    if (section.content.text) {
      sectionHtml += `<div class="prose prose-gray max-w-none mb-6">
        ${formatTextWithMarkdown(section.content.text)}
      </div>`;
    }
    
    // Process list items if available
    if (section.content.items && section.content.items.length > 0) {
      if (section.type === 'features') {
        // Feature grid layout
        sectionHtml += `<div class="grid md:grid-cols-2 gap-6">`;
        
        section.content.items.forEach((item: any) => {
          sectionHtml += `<div class="border border-gray-200 rounded-lg p-4">
            <h3 class="text-lg font-semibold mb-2 text-blue-600">${item.title}</h3>`;
            
          if (item.description) {
            sectionHtml += `<p class="text-gray-700 mb-3">${formatTextWithMarkdown(item.description)}</p>`;
          }
          
          if (item.details && item.details.length > 0) {
            sectionHtml += `<ul class="list-disc pl-5 space-y-1">`;
            item.details.forEach((detail: string) => {
              sectionHtml += `<li class="text-gray-700">${formatTextWithMarkdown(detail)}</li>`;
            });
            sectionHtml += `</ul>`;
          }
          
          sectionHtml += `</div>`;
        });
        
        sectionHtml += `</div>`;
      }
      else if (section.type === 'steps') {
        // Steps layout with numbered lists
        section.content.items.forEach((item: any) => {
          sectionHtml += `<div class="bg-gray-50 border border-gray-200 rounded-lg p-4 mb-4">
            <h3 class="text-lg font-semibold mb-3 text-blue-600">${item.title}</h3>`;
          
          if (item.description) {
            sectionHtml += `<p class="text-gray-700 mb-3">${formatTextWithMarkdown(item.description)}</p>`;
          }
          
          if (item.details && item.details.length > 0) {
            sectionHtml += `<ol class="list-decimal pl-5 space-y-1">`;
            item.details.forEach((detail: string) => {
              // Check if this is a subheader (starts with heading markers like "Prerequisites:")
              if (detail.endsWith(':') && !detail.includes('-')) {
                sectionHtml += `</ol><p class="font-medium text-gray-700 mt-3 mb-2">${formatTextWithMarkdown(detail)}</p><ol class="list-decimal pl-5 space-y-1">`;
              } 
              // Check if this is a non-step line (like a blank line or a note)
              else if (detail.trim() === '') {
                sectionHtml += `<div class="my-2"></div>`;
              }
              // Check if this is a bullet point
              else if (detail.startsWith('-')) {
                sectionHtml += `<li class="text-gray-700">${formatTextWithMarkdown(detail.substring(1).trim())}</li>`;
              } else {
                sectionHtml += `<li class="text-gray-700">${formatTextWithMarkdown(detail)}</li>`;
              }
            });
            sectionHtml += `</ol>`;
          }
          
          sectionHtml += `</div>`;
        });
      }
      else {
        // Default list layout
        sectionHtml += `<ul class="list-disc pl-5 space-y-2 text-gray-700">`;
        section.content.items.forEach((item: any) => {
          sectionHtml += `<li>${formatTextWithMarkdown(item.title)}</li>`;
        });
        sectionHtml += `</ul>`;
      }
    }
    
    // Process subsections if available
    if (section.content.subsections && section.content.subsections.length > 0) {
      // Check if this is a comparison (before/after) layout
      const hasBeforeAfter = section.content.subsections.some((subsection: any) => 
        subsection.title.toLowerCase().includes('before') || 
        subsection.title.toLowerCase().includes('without') ||
        subsection.title.toLowerCase().includes('after') || 
        subsection.title.toLowerCase().includes('with'));
      
      if (hasBeforeAfter) {
        // Comparison layout (before/after)
        sectionHtml += `<div class="grid md:grid-cols-2 gap-6 mt-4">`;
        
        section.content.subsections.forEach((subsection: any) => {
          const isPositive = subsection.title.toLowerCase().includes('after') || 
                            subsection.title.toLowerCase().includes('with');
                            
          const bgColor = isPositive ? 'bg-green-50' : 'bg-gray-50';
          const textColor = isPositive ? 'text-green-600' : 'text-red-600';
          
          sectionHtml += `<div class="border border-gray-200 rounded-lg p-4 ${bgColor}">
            <h3 class="text-lg font-semibold mb-3 ${textColor}">${subsection.title}</h3>`;
            
          if (subsection.content && subsection.content.items && subsection.content.items.length > 0) {
            sectionHtml += `<ul class="list-disc pl-5 space-y-2">`;
            subsection.content.items.forEach((item: any) => {
              sectionHtml += `<li>${formatTextWithMarkdown(item.title)}</li>`;
            });
            sectionHtml += `</ul>`;
          }
          
          sectionHtml += `</div>`;
        });
        
        sectionHtml += `</div>`;
      }
      else {
        // Regular subsections
        section.content.subsections.forEach((subsection: any) => {
          sectionHtml += `<div class="mt-6 mb-4">
            <h3 class="text-xl font-semibold text-gray-800 mb-3">${subsection.title}</h3>`;
            
          if (subsection.content && subsection.content.text) {
            sectionHtml += `<div class="prose prose-gray max-w-none">
              ${formatTextWithMarkdown(subsection.content.text)}
            </div>`;
          }
          
          if (subsection.content && subsection.content.items && subsection.content.items.length > 0) {
            sectionHtml += `<ul class="list-disc pl-5 space-y-1 mt-2">`;
            subsection.content.items.forEach((item: any) => {
              sectionHtml += `<li class="text-gray-700">${formatTextWithMarkdown(item.title)}</li>`;
            });
            sectionHtml += `</ul>`;
          }
          
          sectionHtml += `</div>`;
        });
      }
    }
  }
  
  sectionHtml += `</section>`;
  return sectionHtml;
};