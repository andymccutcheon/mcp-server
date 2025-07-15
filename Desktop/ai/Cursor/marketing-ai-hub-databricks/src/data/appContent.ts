// Type definitions
export interface AppJobsToBeDone {
  situation: string;
  motivation: string;
  outcome: string;
}

export interface AppDocumentation {
  title: string;
  contributors: string[];
  lastUpdated: string;
  content: string;
}

export interface AppContent {
  slug: string;
  jobsToBeDone?: AppJobsToBeDone;
  documentation?: AppDocumentation;
}

// Helper function to convert product name to slug
export const toSlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-')     // Replace spaces with hyphens
    .replace(/-+/g, '-');     // Replace multiple hyphens with a single one
};

// Function to load markdown content from a file
const loadMarkdownContent = (filename: string): string => {
  try {
    // In browser environment, we can't use fs directly
    // This is a placeholder - in a real implementation we'd need to handle this differently
    // For now we'll just return empty content
    return '';
  } catch (error) {
    console.error(`Error loading markdown file ${filename}:`, error);
    return '';
  }
};

// App content organized by slug
export const appContent: Record<string, AppContent> = {
  'sallygpt': {
    slug: 'sallygpt',
    jobsToBeDone: {
      situation: "You have rough prompts or content ideas that need refinement and aren't getting the AI results you want",
      motivation: "Improve your prompt quality with actionable feedback, clarity scores, and professional rewrites",
      outcome: "Create more effective prompts that generate better AI content and save time on iterations"
    },
    documentation: {
      title: "SallyGPT: Enabling Prompt Fluency for Marketers",
      contributors: ["Patrick Tangphao"],
      lastUpdated: "Apr 23, 2025",
      content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">Dedication</h3>
  <p class="text-gray-700">
    This project is dedicated to Sally Zhang, whose leadership, precision, and deep care for the team have been instrumental in shaping Square Marketing's AI enablement journey. Sally has been the connective tissue across disciplines — turning ambiguity into action, building trust across functions, and always advocating for tools that truly empower marketers.
  </p>
  <p class="text-gray-700 mt-2">
    SallyGPT isn't just a clever name — it's a nod to the spirit she brings to this work: thoughtful enablement, practical innovation, and a constant push to make AI approachable, useful, and real for the teams who need it most.
  </p>
</div>

<!-- Additional content omitted for brevity -->
`
    }
  },

  
  'picasso': {
    slug: 'picasso',
    jobsToBeDone: {
      situation: "You need high-quality marketing content (copy, images, campaigns) but lack the time or resources to create it from scratch",
      motivation: "Generate professional marketing materials quickly while maintaining brand consistency and quality standards",
      outcome: "Launch campaigns faster with AI-generated content that aligns with your brand voice and marketing goals"
    },
    documentation: {
      title: "Picasso: AI-Powered Content Generation",
      contributors: ["Marketing AI Team"],
      lastUpdated: "Jun 15, 2025",
      content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">🎨 Overview</h3>
  <p class="text-gray-700">
    Picasso is an AI-powered content generation tool designed specifically for Square marketers. It helps you create campaign-ready copy in seconds with on-brand messaging that resonates with your target audience.
  </p>
</div>

<!-- Additional content omitted for brevity -->
`
    }
  },
  'streamlink': {
    slug: 'streamlink',
    jobsToBeDone: {
      situation: "You're juggling multiple AI tools and assistants across different platforms and losing track of what's available",
      motivation: "Access all of Square Marketing's internal AI assistants from one centralized, organized hub",
      outcome: "Streamline your AI workflows and discover the right tool for each task without switching between platforms"
    },
    documentation: {
      title: "Streamlink: Your AI Assistant Hub",
      contributors: ["Marketing AI Team"],
      lastUpdated: "May 10, 2025",
      content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">🔗 Overview</h3>
  <p class="text-gray-700">
    Streamlink provides a centralized hub for all of Square Marketing's AI assistants, making it easy to discover and use the right tool for each task.
  </p>
</div>

<!-- Additional content omitted for brevity -->
`
    }
  },
  'lfc-templates': {
    slug: 'lfc-templates',
    jobsToBeDone: {
      situation: "You need to quickly preview how Iterable email or in-app templates will look, but don't want to log into Iterable and navigate through individual campaigns",
      motivation: "Preview any template instantly from one central location using just a Template ID or Campaign ID—no Iterable navigation required",
      outcome: "Save time and streamline QA by viewing accurate template rendering, metadata, and performance links all in one efficient interface"
    },
    documentation: {
      title: "LFC Templates: Streamlined Template Preview",
      contributors: ["Lifecycle Team"],
      lastUpdated: "Mar 30, 2025",
      content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">📧 Overview</h3>
  <p class="text-gray-700">
    LFC Templates allows you to quickly preview Iterable email and in-app templates without the hassle of logging into Iterable or navigating through complex campaign menus.
  </p>
</div>

<!-- Additional content omitted for brevity -->
`
    }
  },
  'messagecraft': {
    slug: 'messagecraft',
    jobsToBeDone: {
      situation: "You have rough notes, thoughts, or updates that need to be transformed into polished communications",
      motivation: "Turn rough content into professional messages formatted appropriately for different channels with minimal effort",
      outcome: "Communicate more effectively across different platforms without spending time manually crafting each message"
    },
    documentation: {
      title: "MessageCraft: Turn Rough Ideas Into Polished Communications",
      contributors: ["Square Marketing Team"],
      lastUpdated: "Jun 30, 2025",
      content: `<!-- Content from messagecraft.md would be loaded here -->`
    }
  },
  'audience-pond': {
    slug: 'audience-pond',
    jobsToBeDone: {
      situation: "You need to build audience segments visually but don't want to write SQL code or navigate complex database relationships",
      motivation: "Create precise audience segments using an intuitive drag-and-drop interface with real-time SQL generation",
      outcome: "Build and export clean, Snowflake-compatible SQL queries for audience segmentation without technical expertise"
    },
    documentation: {
      title: "Audience Pond: Visual Audience Segment Builder",
      contributors: ["Andy McCutcheon"],
      lastUpdated: "Dec 26, 2024",
      content: `<!-- Content from audiencepond.md would be loaded here -->`
    }
  },
  'metapod': {
    slug: 'metapod',
    jobsToBeDone: {
      situation: "You need help crafting effective AI prompts and are tired of inconsistent results when using AI tools",
      motivation: "Transform plain English requests into perfectly engineered prompts with a single click, no prompt expertise required",
      outcome: "Get consistently excellent results from any AI tool by using Metapod's superprompts, saving time and eliminating guesswork"
    },
    documentation: {
      title: "Metapod — One-Click Prompt Perfection",
      contributors: ["Andy McCutcheon"],
      lastUpdated: "Jun 26, 2025",
      content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">🦋 Overview</h3>
  <p class="text-gray-700">
    A tool that helps craft optimal AI prompts, translating plain English requests into optimized prompts.
  </p>
  <p class="text-gray-700 mt-2">
    <a href="https://chatgpt.com/g/g-685c7fac97e08191a73d6ab729030bc1-metapod" class="text-blue-600 hover:underline" target="_blank">Launch Metapod →</a>
    &nbsp; | &nbsp;
    <span class="text-gray-500">go/Metapod</span>
  </p>
</div>

<h2 class="text-xl font-bold mt-8 mb-3">Without vs. With Metapod</h2>

<div class="grid md:grid-cols-2 gap-6 mt-4">
  <div class="border border-gray-200 rounded-lg p-4 bg-gray-50">
    <h3 class="text-lg font-semibold mb-3 text-red-600">Without Metapod</h3>
    <ul class="list-disc pl-5 space-y-2">
      <li>You guess at wording, hope for the best</li>
      <li>Results vary—sometimes brilliant, sometimes blah</li>
      <li>You tinker, re-ask, or give up</li>
    </ul>
  </div>
  
  <div class="border border-gray-200 rounded-lg p-4 bg-green-50">
    <h3 class="text-lg font-semibold mb-3 text-green-600">With Metapod</h3>
    <ul class="list-disc pl-5 space-y-2">
      <li>You type your idea in plain English</li>
      <li>Metapod rewrites on the spot into a superprompt—concise, crystal-clear, and AI-friendly</li>
      <li>Copy-paste (or auto-run) and enjoy consistently strong answers</li>
    </ul>
  </div>
</div>

<h2 class="text-xl font-bold mt-8 mb-3">Where to Find Metapod</h2>
<p class="mb-4">Who gets it? <strong>Every Block teammate with a ChatGPT Enterprise license</strong>.</p>

<div class="grid md:grid-cols-2 gap-6 mt-6">
  <div class="border border-gray-200 rounded-lg p-6">
    <h3 class="text-lg font-semibold mb-4 text-blue-600">Method 1: Open Metapod Directly</h3>
    <ol class="list-decimal pl-5 space-y-2 mb-4">
      <li>From the GPTs menu, choose Metapod</li>
      <li>Enter your request; hit Generate</li>
      <li>Copy the superprompt</li>
      <li>Paste it into ChatGPT, Goose, Claude, Gemini—wherever you like</li>
    </ol>
    <p class="text-sm text-gray-600 italic">Perfect for saving, tweaking, or sharing prompts company‑wide</p>
  </div>
  
  <div class="border border-gray-200 rounded-lg p-6">
    <h3 class="text-lg font-semibold mb-4 text-blue-600">Method 2: @Mention Inside Any Chat</h3>
    <p class="text-sm mb-2"><strong>Prerequisite:</strong> Open Metapod once from GPTs menu first time only</p>
    <p class="text-sm mb-4"><strong>Note:</strong> @mentioning custom GPTs only works with GPT‑4</p>
    <ol class="list-decimal pl-5 space-y-2">
      <li>Prime Metapod: Open it once (only needed first time) and then return to existing chat</li>
      <li>In any GPT‑4 ChatGPT or Custom GPT session, type @Metapod and add request</li>
      <li>Metapod replies with a superprompt</li>
      <li>Click ✕ to dismiss Metapod's cameo</li>
      <li>Send "Execute the above prompt." ChatGPT runs with it</li>
    </ol>
  </div>
</div>

<h2 class="text-xl font-bold mt-8 mb-3">Additional Features</h2>
<div class="border border-blue-100 rounded-lg p-6 bg-blue-50">
  <h3 class="text-lg font-semibold mb-2">Butterfree - The Next Evolution</h3>
  <p class="mb-2">
    As good as Metapod is, it can get even better with <strong>Butterfree</strong> (<a href="https://go/butterfree" class="text-blue-600 hover:underline" target="_blank">go/butterfree</a>).
  </p>
  <p>
    Butterfree is the next evolution of Metapod that performs comprehensive gap-analysis and optimization audit, emerging with an even more finely-tuned, production ready system-prompt.
  </p>
</div>
      `
    }
  },
  'kakuna': {
    slug: 'kakuna',
    jobsToBeDone: {
      situation: "You have a clear image concept in mind but struggle to convert your plain-English idea into a structured, engine-ready prompt that captures layout, colors, and hierarchy.",
      motivation: "Use Kakuna to storyboard, specify visuals, and automatically output a precise JSON prompt—ensuring consistency and high fidelity regardless of your design or prompt-writing skills.",
      outcome: "Quickly generate repeatable, discussion-ready image drafts and save time on iterations during concepting, alignment, and brainstorming phases."
    },
    documentation: {
      title: "Kakuna: Metaprompting Assistant for Image Generation",
      contributors: ["Patrick Tangphao"],
      lastUpdated: "July 9, 2025",
      content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">🎨 Overview</h3>
  <p class="text-gray-700">
    Kakuna is a metaprompting assistant that helps transform your plain-English image concepts into structured, engine-ready prompts for consistent visual generation.
  </p>
  <p class="text-gray-700 mt-2">
    Perfect for designers and marketers who need to quickly generate repeatable, discussion-ready image drafts without deep prompt engineering expertise.
  </p>
</div>

<!-- Additional content sections can be added here -->
`
    }
  },
  'selmagpt': {
    slug: 'selmagpt',
    jobsToBeDone: {
      situation: "You need support with lifecycle marketing strategy, execution, or optimization across the seller journey",
      motivation: "Access a specialized AI assistant with deep knowledge of Square's lifecycle marketing principles, products, and infrastructure",
      outcome: "Build better lifecycle journeys, campaign briefs, and optimization strategies aligned with Square's governance principles"
    },
    documentation: {
      title: "SelmaGPT: Lifecycle Marketing Co-Pilot",
      contributors: ["Lifecycle Marketing Team"],
      lastUpdated: "May 15, 2025",
      content: `<!-- Content from selmagpt.md would be loaded here -->`
    }
  },
};

// Helper function to get app content by slug
export const getAppContentBySlug = (slug: string): AppContent | undefined => {
  return appContent[slug];
};

// Helper function to get jobsToBeDone by slug 
export const getJobsToBeDoneBySlug = (slug: string): AppJobsToBeDone | undefined => {
  return appContent[slug]?.jobsToBeDone;
};

// Helper function to get documentation by slug
export const getDocumentationBySlug = (slug: string): AppDocumentation | undefined => {
  return appContent[slug]?.documentation;
};

// Export a function to get all slugs
export const getAllSlugs = (): string[] => {
  return Object.keys(appContent);
}; 