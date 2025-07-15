import { Tool, User } from '../types';
import productsData from './products.json';

/**
 * Marketing AI Hub - Mock Data
 * 
 * This file imports live data from products.json and converts it to the application's
 * Tool interface. The Live Prototypes are now populated with real tools and their
 * actual branded icons from Square's CDN:
 * - SallyGPT: Prompt evaluation and feedback
 * - Picasso: AI-powered content generation
 * - Streamlink: Hub for internal AI assistants
 * - messageCraft: Message refinement tool
 * - LFC Templates: Lifecycle content templates
 * - Metapod: One-click prompt perfection
 * - SelmaGPT: Lifecycle marketing co-pilot
 * - AudiencePond: Visual audience segment builder
 */

// Helper function to convert badge to status
const mapBadgeToStatus = (badge: string, badgeType: string): 'Active' | 'Beta' | 'Prototype' | 'Deprecated' | 'Coming Soon' => {
  if (badge === 'Live') return 'Active';
  if (badgeType === 'prototype') return 'Prototype';
  if (badgeType === 'production') return 'Active';
  if (badgeType === 'infrastructure') return 'Active';
  if (badgeType === 'aida') return 'Active';
  return 'Active';
};

// Helper function to use actual image URL from products.json
const getIcon = (iconUrl: string, _title: string): string => {
  // Return the actual image URL from the products.json data
  return iconUrl;
};

// Convert product name to slug
const toSlug = (name: string): string => {
  return name
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-')     // Replace spaces with hyphens
    .replace(/-+/g, '-');     // Replace multiple hyphens with a single one
};

// Convert Live Prototypes from products.json
const livePrototypes: Tool[] = productsData.prototypes.products.map((product, index) => ({
  id: toSlug(product.title),
  name: product.title,
  description: product.description,
  icon: getIcon(product.icon, product.title),
  category: 'Live Prototypes' as const,
  status: mapBadgeToStatus(product.badge, product.badgeType),
  techStack: product.tech.split(', '),
  links: {
    primary: product.link || undefined,
    documentation: product.goLink ? `https://goto.squareup.com/${product.goLink.replace('go/', '')}` : undefined,
  },
  metadata: {
    lastUpdated: '2025-06-01',
    team: 'Marketing AI Team',
    version: '1.0.0',
  },
  jobsToBeDone: index === 0 ? {
    situation: "You have rough prompts or content ideas that need refinement and aren't getting the AI results you want",
    motivation: "Improve your prompt quality with actionable feedback, clarity scores, and professional rewrites",
    outcome: "Create more effective prompts that generate better AI content and save time on iterations"
  } : index === 1 ? {
    situation: "You need high-quality marketing content (copy, images, campaigns) but lack the time or resources to create it from scratch",
    motivation: "Generate professional marketing materials quickly while maintaining brand consistency and quality standards",
    outcome: "Launch campaigns faster with AI-generated content that aligns with your brand voice and marketing goals"
  } : index === 2 ? {
    situation: "You're juggling multiple AI tools and assistants across different platforms and losing track of what's available",
    motivation: "Access all of Square Marketing's internal AI assistants from one centralized, organized hub",
    outcome: "Streamline your AI workflows and discover the right tool for each task without switching between platforms"
  } : index === 4 ? {
    situation: "You need to quickly preview how Iterable email or in-app templates will look, but don't want to log into Iterable and navigate through individual campaigns",
    motivation: "Preview any template instantly from one central location using just a Template ID or Campaign ID—no Iterable navigation required",
    outcome: "Save time and streamline QA by viewing accurate template rendering, metadata, and performance links all in one efficient interface"
  } : index === 5 ? {
    situation: "You need to build audience segments visually but don't want to write SQL code or navigate complex database relationships",
    motivation: "Create precise audience segments using an intuitive drag-and-drop interface with real-time SQL generation",
    outcome: "Build and export clean, Snowflake-compatible SQL queries for audience segmentation without technical expertise"
  } : index === 6 ? {
    situation: "You need help crafting effective AI prompts and are tired of inconsistent results when using AI tools",
    motivation: "Transform plain English requests into perfectly engineered prompts with a single click, no prompt expertise required",
    outcome: "Get consistently excellent results from any AI tool by using Metapod's superprompts, saving time and eliminating guesswork"
  } : index === 7 ? {
    situation: "You need support with lifecycle marketing strategy, execution, or optimization across the seller journey",
    motivation: "Access a specialized AI assistant with deep knowledge of Square's lifecycle marketing principles, products, and infrastructure",
    outcome: "Build better lifecycle journeys, campaign briefs, and optimization strategies aligned with Square's governance principles"
  } : index === 8 ? undefined : index === 9 ? undefined : undefined,
  documentation: index === 1 ? {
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

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">⚠️ Why does it say "SallyGPT (Unverified)" when I open it?</h2>
  <p class="text-gray-700 mb-3">
    This message is expected the first time you use SallyGPT. Since it's built with Google Apps Script and hasn't completed Google's app verification process, you'll see a warning like this:
  </p>
  <div class="bg-gray-100 p-3 rounded mb-3">
    <p class="font-medium">SallyGPT (Unverified)</p>
    <p class="text-sm">SallyGPT needs your permission to access your data on Google.</p>
  </div>
  <p class="text-gray-700">Don't worry — this is safe and normal. SallyGPT is a lightweight AI assistant created by the Square Marketing team to help you build prompt fluency, not collect your data.</p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🔒 What's actually happening?</h2>
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li>The app asks for permission to read/write to Google services (like Docs or Sheets) only to deliver coaching directly in your workspace.</li>
    <li>Your prompts are not stored, shared, or used to train any models.</li>
    <li>You can click "Review Permissions" and safely proceed.</li>
  </ul>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">💡 What is SallyGPT?</h2>
  <p class="text-gray-700 mb-3">
    SallyGPT is your real-time AI prompt coach — built for marketers, copywriters, and GTM teammates learning to wield AI more effectively. It scores and rewrites your prompts instantly so you get better outputs and build better habits over time.
  </p>
  <p class="text-gray-700">Still unsure? DM @Patrick Tangphao or ask in #sallygpt for support.</p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🎯 Vision</h2>
  <p class="text-gray-700">
    SallyGPT is Square Marketing's foundational step toward building org-wide AI fluency. It's a lightweight, GPT-4–powered assistant that teaches prompt literacy in real time — helping marketers write better prompts, get better outputs, and build confidence in their ability to wield AI.
  </p>
  <p class="text-gray-700 mt-2">
    By embedding coaching into the actual workflow, SallyGPT creates a culture of iteration, skill-building, and smart prompting that compounds over time.
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">👥 Who It's For</h2>
  <p class="text-gray-700 mb-2">SallyGPT is built for:</p>
  <ul class="list-disc pl-6 space-y-1 text-gray-700">
    <li>Marketers experimenting with AI but unsure what makes a "good" prompt</li>
    <li>Creative ops and copywriters looking to improve first-draft quality</li>
    <li>GTM team members doing trial-and-error prompting in ChatGPT</li>
    <li>Anyone who's asked "Can someone look at this prompt for me?"</li>
  </ul>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🧠 What It Does</h2>
  <div class="overflow-x-auto">
    <table class="min-w-full border border-gray-200 rounded-lg">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">Before SallyGPT</th>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">After SallyGPT</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">Vague prompt, weak output</td>
          <td class="px-4 py-3 text-sm text-gray-700">Clearer input → better first drafts</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">Unsure how to improve a prompt</td>
          <td class="px-4 py-3 text-sm text-gray-700">Score + suggestions built in</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">Relying on AI-savvy teammates for help</td>
          <td class="px-4 py-3 text-sm text-gray-700">Get coaching instantly in the same UI</td>
        </tr>
      </tbody>
    </table>
  </div>
  <p class="text-gray-700 mt-3">SallyGPT is not just a chatbot — it's a prompt coach. Each prompt is evaluated, scored, and improved in real time.</p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">✨ Key Features</h2>
  
  <div class="space-y-4">
    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">1. ChatGPT-Like Interface</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>GPT-4 responses appear instantly</li>
        <li>Familiar chat layout with simple input</li>
      </ul>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">2. Real-Time Coaching</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Each prompt gets scored on Clarity, Context, and Specificity (1–5 scale)</li>
        <li>Inline critique and best-practice tips</li>
        <li>Suggested rewrites provided instantly</li>
      </ul>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">3. XP + Leveling System</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Earn XP for submitting prompts (stronger prompts = more XP)</li>
        <li>Level up as you improve</li>
        <li>Track your growth over time in the Profile panel</li>
      </ul>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">4. Badges</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Unlock badges for strong prompting habits (e.g., Clarity, Specificity)</li>
        <li>Special achievements like First Prompt or Rewrite Wizard</li>
        <li>View all badges (unlocked + locked) in the full badge gallery</li>
      </ul>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">5. Modes</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Beginner Mode = more guidance, foundational feedback</li>
        <li>Advanced Mode = stricter standards, more XP for strong prompts</li>
      </ul>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">6. Reset & Retry</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Use "Reset All Data" in Settings to clear your XP, scores, and badges</li>
        <li>Great for testing or starting over</li>
      </ul>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🔍 Common Questions</h2>
  
  <div class="space-y-4">
    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">🧠 What makes a good prompt?</h3>
      <p class="text-gray-700 mb-2">Good prompts are:</p>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Clear — what do you want?</li>
        <li>Contextual — who is it for?</li>
        <li>Specific — what format, tone, or constraints?</li>
      </ul>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">✍️ How do I start?</h3>
      <p class="text-gray-700">Just type your prompt and hit send. SallyGPT does the rest — GPT-4 will respond, and your prompt will be scored with tips and a rewrite suggestion.</p>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">🏅 What's the point of XP and badges?</h3>
      <p class="text-gray-700">They help you track progress and reward strong prompting. More XP = higher level. Badges show mastery in different skills.</p>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">📊 Will this train an AI model?</h3>
      <p class="text-gray-700">No. SallyGPT does not retain your prompts — it's for your skill building, not AI training.</p>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">🧽 Can I reset everything?</h3>
      <p class="text-gray-700">Yes. Go to ⚙️ Settings → Reset All Data.</p>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">💬 Need Help?</h2>
  <p class="text-gray-700">DM @Patrick Tangphao or drop feedback in #sallygpt</p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🧪 Try These Prompts:</h2>
  <ul class="list-disc pl-6 space-y-1 text-gray-700">
    <li>"Write a subject line for a new feature launch targeting restaurants"</li>
    <li>"Create 2 versions of landing page hero copy for sellers in Canada"</li>
    <li>"Rewrite this vague brief to sound more actionable"</li>
  </ul>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🏁 Final Note</h2>
  <p class="text-gray-700">
    SallyGPT is designed to grow with you. It's not just here to help you get outputs — it's here to help you become fluent in prompt design, AI thinking, and creative leverage.
  </p>
  <p class="text-gray-700 mt-2 font-medium">
    Let's train the org not just to use AI — but to wield it well.
  </p>
</div>
    `
  } : index === 2 ? {
    title: "Picasso: AI-Powered Content Assistant",
    contributors: ["Square Marketing Team"],
    lastUpdated: "2025",
    content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">📣 TL;DR</h3>
  <p class="text-gray-700 mb-3">
    Picasso is your AI-powered content assistant — built for Square marketers who need fast, high-quality, on-brand campaign copy without starting from scratch.
  </p>
  <p class="text-gray-700 mb-3">
    Whether you're a PMM, or creative-strapped team, Picasso will deliver 5 content variants per prompt, each tailored to your selected product, audience, and campaign stage.
  </p>
  <p class="text-gray-700">
    Every output is scored using Square's historical performance data — so your next campaign can be built on the insights and successes of all the ones that came before it — and yes, it still goes through normal legal review like any other marketing asset.
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🚀 What Is Picasso?</h2>
  <p class="text-gray-700 mb-3">
    Picasso is Square's purpose-built AI content generation tool for marketers. While it leverages OpenAI's large language models, it goes far beyond what tools like ChatGPT can do on their own.
  </p>
  <p class="text-gray-700 mb-3">Here's what makes Picasso different—and better—for Square marketing:</p>
  
  <div class="space-y-4">
    <div>
      <h4 class="font-medium text-gray-900">Trained with Square-specific context:</h4>
      <p class="text-gray-700">Picasso retrieves relevant historical email and in-app message templates from past Square campaigns and combines them with your input prompt. This helps guide the generation process with content that's aligned to Square's brand voice, tone, and messaging strategy.</p>
    </div>
    
    <div>
      <h4 class="font-medium text-gray-900">Optimized for conversion:</h4>
      <p class="text-gray-700">After OpenAI generates candidate messages, Picasso applies a first-party ML scoring model trained on Square's real campaign performance data to predict which messages are most likely to drive bottom-of-funnel (BoF) conversions.</p>
    </div>
    
    <div>
      <h4 class="font-medium text-gray-900">Tailored for marketing execution:</h4>
      <p class="text-gray-700">Picasso understands the structure, components, and goals of lifecycle and acquisition campaigns at Square. It produces message variants with headlines, CTAs, and body copy that match marketing formats—not just generic AI text.</p>
    </div>
  </div>
  
  <p class="text-gray-700 mt-4">
    So, while ChatGPT can be a good general-purpose tool, Picasso is designed to meet the specific standards, objectives, and creative needs of Square marketers. You get faster workflows, on-brand content, and data-informed messaging—all without needing to start from scratch.
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🧑‍🎨 Picasso is designed for:</h2>
  <ul class="list-disc pl-6 space-y-1 text-gray-700">
    <li>PMMs who need high-quality copy to accelerate go-to-market execution</li>
    <li>Creative-constrained teams needing help scaling content creation</li>
    <li>Copywriters looking to create variants for A/B testing or kickstart ideation</li>
  </ul>
  <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-3">
    <p class="text-gray-700"><strong>💡 COMING SOON:</strong> Support for Lead Gen, Media Comms, Content Marketing, and Marketo-based campaigns is all in the works.</p>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🧭 When to Use Picasso</h2>
  <p class="text-gray-700 mb-2">Use Picasso when:</p>
  <ul class="list-disc pl-6 space-y-1 text-gray-700">
    <li>You want to generate content ideas fast</li>
    <li>You need copy variants for testing</li>
    <li>You're low on creative resources</li>
    <li>You need reliable content that aligns with Square's brand voice, tone, and style guidelines</li>
  </ul>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">✨ Key Features</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="bg-gray-50 p-4 rounded-lg">
      <h4 class="font-medium text-gray-900 mb-2">Context-Aware Copy</h4>
      <p class="text-sm text-gray-700">Uses Square's historical marketing templates to guide output</p>
    </div>
    <div class="bg-gray-50 p-4 rounded-lg">
      <h4 class="font-medium text-gray-900 mb-2">Relative Quality Score</h4>
      <p class="text-sm text-gray-700">Ranks outputs with an ML model trained on real campaign performance</p>
    </div>
    <div class="bg-gray-50 p-4 rounded-lg">
      <h4 class="font-medium text-gray-900 mb-2">Modular Output</h4>
      <p class="text-sm text-gray-700">Choose specific components (e.g. subject line, CTA) or generate a full message</p>
    </div>
    <div class="bg-gray-50 p-4 rounded-lg">
      <h4 class="font-medium text-gray-900 mb-2">Multi-Locale Support</h4>
      <p class="text-sm text-gray-700">Generates content for both domestic and international campaigns</p>
    </div>
    <div class="bg-gray-50 p-4 rounded-lg">
      <h4 class="font-medium text-gray-900 mb-2">Explainability</h4>
      <p class="text-sm text-gray-700">Understand why a message is predicted to perform</p>
    </div>
    <div class="bg-gray-50 p-4 rounded-lg">
      <h4 class="font-medium text-gray-900 mb-2">Content Resets & Editing</h4>
      <p class="text-sm text-gray-700">Tweak or regenerate content quickly as you iterate</p>
    </div>
  </div>
</div>

<div class="mb-6" id="getting-started">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🏁 Getting Started with Picasso</h2>
  <div class="space-y-3">
    <div class="flex items-start gap-3">
      <div class="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
      <p class="text-gray-700">Visit <strong>go/picasso</strong></p>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
      <p class="text-gray-700">Choose your channel: <strong>Email</strong> or <strong>In App</strong></p>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
      <div>
        <p class="text-gray-700 mb-1">Define your campaign details:</p>
        <p class="text-sm text-gray-600">Lifecycle Stage, Product, Audience, Locale</p>
        <p class="text-sm text-gray-600">Select which message components to generate (e.g. Subject Line, Paragraph 1, CTA)</p>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
      <div>
        <p class="text-gray-700 mb-1">Provide a prompt:</p>
        <div class="bg-gray-100 p-2 rounded text-sm font-mono">
          Write me an [EMAIL/IN APP] for [LIFECYCLE STAGE]-stage [AUDIENCE] sellers who haven't tried [PRODUCT]. Highlight benefits like [BENEFIT 1], [BENEFIT 2], [BENEFIT 3].
        </div>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">5</div>
      <p class="text-gray-700">Click <strong>"Generate Copy"</strong></p>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">6</div>
      <div>
        <p class="text-gray-700 mb-1">Review your 5 content versions, each with a Relative Quality Score:</p>
        <p class="text-sm text-gray-600">High scores = predicted to perform well based on past Square campaigns</p>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">7</div>
      <p class="text-gray-700">Use it! Copy, edit, or ask for new variants.</p>
    </div>
  </div>
  <div class="bg-red-50 border border-red-200 rounded-lg p-3 mt-4">
    <p class="text-gray-700"><strong>Don't forget:</strong> content still requires legal and creative review before launch.</p>
  </div>
</div>

<div class="mb-6" id="best-practices">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">📝 Best Practices</h2>
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li>Leverage Picasso to speed up ideation, but always layer in your strategic goals</li>
    <li>Test variants (subject lines, CTAs) to optimize performance</li>
    <li>Use Explain to learn from Picasso's rationale for better prompts over time</li>
    <li>Relative Quality Score: Predicts strength based on past performance, not a CVR guarantee</li>
    <li>Legal Review: Still required—follow standard processes</li>
  </ul>
  <p class="text-gray-700 mt-3">
    Great prompts = great content. But crafting the perfect prompt can feel like a chore. That's where our prompt refinement tools come in. They are here to work with you to take your campaign from idea to Picasso-ready prompt.
  </p>
</div>

<div class="mb-6" id="prompt-guide">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🖼️ Prompt Guide</h2>
  <p class="text-gray-700 mb-3">A good starting point for drafting your Picasso prompt:</p>
  <div class="bg-gray-100 p-3 rounded mb-4 font-mono text-sm">
    Write me an [EMAIL/IN APP] for [LIFECYCLE STAGE]-stage [PRODUCT/AUDIENCE] sellers. Highlight benefits like [BENEFIT 1], [BENEFIT 2], [BENEFIT 3].
  </div>
  
  <h3 class="text-lg font-medium text-gray-900 mb-3">General Guidance</h3>
  <div class="space-y-3">
    <div>
      <span class="font-bold text-blue-600">1️⃣</span>
      <span class="text-gray-700 ml-2">Start by telling Picasso exactly what you want it to do</span>
      <p class="text-sm text-gray-600 ml-6">Ex: "Write me an email…" or "I want an email that…"</p>
    </div>
    <div>
      <span class="font-bold text-blue-600">2️⃣</span>
      <span class="text-gray-700 ml-2">Relevant keywords should be put in quotation marks</span>
      <p class="text-sm text-gray-600 ml-6">Ex: "Write me an email about "National Coffee Day" that talks about Square Loyalty…"</p>
    </div>
    <div>
      <span class="font-bold text-blue-600">3️⃣</span>
      <span class="text-gray-700 ml-2">If there are key points you'd like to make, be sure to itemize them</span>
    </div>
  </div>
</div>

<div class="mb-6" id="faq">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">❓ FAQ</h2>
  
  <div class="space-y-4">
    <div>
      <h4 class="font-medium text-gray-900 mb-2">How does Picasso work?</h4>
      <p class="text-gray-700 text-sm">Picasso works by retrieving relevant historical templates based on your message description. We then augment the information in the historical templates with your message description as input to OpenAI. The outputs are then passed through a first-party machine learning model trained on Square's historical campaign performance data.</p>
    </div>

    <div>
      <h4 class="font-medium text-gray-900 mb-2">Isn't this the same as ChatGPT?</h4>
      <p class="text-gray-700 text-sm">Picasso is not the same as ChatGPT. ChatGPT is unaware of Square's messaging style and performance. Picasso uses Square's historical marketing campaigns, tone and style guides, localization principles and more to provide highly-detailed context.</p>
    </div>

    <div>
      <h4 class="font-medium text-gray-900 mb-2">What is Picasso's Conversion Quality Score?</h4>
      <p class="text-gray-700 text-sm">The Conversion Quality Score is not a prediction of your campaign's conversion rate. It's a data-driven indication of how strong the generated content is based on the prompt and Square historical data.</p>
    </div>

    <div>
      <h4 class="font-medium text-gray-900 mb-2">Do I need legal approval for Picasso-generated content?</h4>
      <p class="text-gray-700 text-sm">Yes. Any marketing copy generated by Picasso should follow the same established review process in place for our marketing messaging.</p>
    </div>

    <div>
      <h4 class="font-medium text-gray-900 mb-2">Do we share our data with OpenAI?</h4>
      <p class="text-gray-700 text-sm">No, we do not. All first-party Square data is handled in-house and is not sent to OpenAI. We take steps to remove any PII that may be contained in the historical templates.</p>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">💬 Give Feedback & Make Feature Requests</h2>
  <p class="text-gray-700 mb-2">Help us improve Picasso! We're actively developing this product and want your input.</p>
  <div class="bg-blue-50 border border-blue-200 rounded-lg p-3">
    <p class="text-gray-700"><strong>🛠️ Share your feedback or feature requests:</strong></p>
    <p class="text-gray-700"><strong>📬 #picasso-users</strong></p>
    <p class="text-gray-700">💡 Whether it's bugs, ideas, or enhancements — we want to hear it.</p>
  </div>
</div>
    `
  } : index === 7 ? {
    title: "MessageCraft AI",
    contributors: ["Square Marketing Team"],
    lastUpdated: "2025",
    content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">📌 TL;DR</h3>
  <div class="space-y-3">
    <div>
      <h4 class="font-medium text-gray-900">What is it?</h4>
      <p class="text-gray-700">MessageCraft is an internal AI-powered writing assistant that turns rough notes, thoughts, or updates into polished, channel-appropriate communications — like Slack messages, professional emails, or Google Docs.</p>
    </div>
    <div>
      <h4 class="font-medium text-gray-900">What does it do?</h4>
      <p class="text-gray-700">You paste unstructured content, select tone, audience, and output format(s), and click "Process." MessageCraft returns styled, on-tone, ready-to-share outputs with optional emoji flair.</p>
    </div>
    <div>
      <h4 class="font-medium text-gray-900">Why should I care?</h4>
      <p class="text-gray-700">You save time, sharpen your message, and scale the quality of team communication — whether updating partners, summarizing retros, or briefing execs.</p>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🧱 Product Overview</h2>
  <div class="bg-gray-50 p-4 rounded-lg">
    <h4 class="font-medium text-gray-900 mb-2">🏷 Name: MessageCraft</h4>
    <h4 class="font-medium text-gray-900 mb-2">🎯 Purpose:</h4>
    <p class="text-gray-700">Empower marketers and cross-functional teams to turn raw ideas into structured, clear, and format-optimized content — with minimal effort and maximum polish.</p>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">✨ Key Features</h2>
  <div class="space-y-4">
    <div class="border-l-4 border-blue-400 pl-4">
      <h4 class="font-medium text-gray-900 mb-1">Specialized output formats</h4>
      <p class="text-gray-700 text-sm">Slack, Email, and Google Doc options — each powered by a dedicated assistant trained for that channel.</p>
    </div>
    
    <div class="border-l-4 border-green-400 pl-4">
      <h4 class="font-medium text-gray-900 mb-1">Tone customization</h4>
      <p class="text-gray-700 text-sm">Choose from Casual, Professional, or Executive styles.</p>
    </div>
    
    <div class="border-l-4 border-purple-400 pl-4">
      <h4 class="font-medium text-gray-900 mb-1">Audience alignment</h4>
      <p class="text-gray-700 text-sm">Tailor messaging for Internal, Cross-functional, or External recipients.</p>
    </div>
    
    <div class="border-l-4 border-yellow-400 pl-4">
      <h4 class="font-medium text-gray-900 mb-1">Emoji-o-meter</h4>
      <p class="text-gray-700 text-sm">Adjustable slider controls emoji intensity from None to 🤪 Max.</p>
    </div>
    
    <div class="border-l-4 border-red-400 pl-4">
      <h4 class="font-medium text-gray-900 mb-1">Custom Mode</h4>
      <p class="text-gray-700 text-sm">Power users can enable a toggle to append additional instructions (e.g., "use British spelling" or "include a bulleted list").</p>
    </div>
    
    <div class="border-l-4 border-indigo-400 pl-4">
      <h4 class="font-medium text-gray-900 mb-1">One-click transformation</h4>
      <p class="text-gray-700 text-sm">Paste → Configure → Process → Done.</p>
    </div>
    
    <div class="border-l-4 border-pink-400 pl-4">
      <h4 class="font-medium text-gray-900 mb-1">Copy-to-clipboard</h4>
      <p class="text-gray-700 text-sm">Each format includes instant copy buttons for fast reuse.</p>
    </div>
    
    <div class="border-l-4 border-orange-400 pl-4">
      <h4 class="font-medium text-gray-900 mb-1">Structured summaries</h4>
      <p class="text-gray-700 text-sm"><em>(in development)</em> Future versions will include auto-generated overviews and highlights.</p>
    </div>
    
    <div class="border-l-4 border-teal-400 pl-4">
      <h4 class="font-medium text-gray-900 mb-1">Suggestion Box</h4>
      <p class="text-gray-700 text-sm">Feedback form built into the UI for users to submit ideas, stored in a centralized Sheet.</p>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🧑‍💻 How It Works</h2>
  <div class="space-y-3">
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
      <p class="text-gray-700">Paste raw input</p>
    </div>
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
      <p class="text-gray-700">Select format(s) (Slack, Email, Doc)</p>
    </div>
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
      <p class="text-gray-700">Choose tone and audience</p>
    </div>
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
      <p class="text-gray-700">(Optional) Adjust emoji intensity</p>
    </div>
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">5</div>
      <p class="text-gray-700">(Optional) Enable and customize "Custom Mode"</p>
    </div>
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">6</div>
      <p class="text-gray-700">Click "Process Content"</p>
    </div>
    <div class="flex items-center gap-3">
      <div class="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">7</div>
      <p class="text-gray-700">Review and copy channel-specific output</p>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🎨 UX Design Principles</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="bg-gray-50 p-4 rounded-lg">
      <h4 class="font-medium text-gray-900 mb-2">Minimal cognitive load</h4>
      <p class="text-sm text-gray-700">Focus on the message, not formatting</p>
    </div>
    <div class="bg-gray-50 p-4 rounded-lg">
      <h4 class="font-medium text-gray-900 mb-2">Tactile UI</h4>
      <p class="text-sm text-gray-700">Toggle switches, sliders, and animations add delight</p>
    </div>
    <div class="bg-gray-50 p-4 rounded-lg">
      <h4 class="font-medium text-gray-900 mb-2">Responsive layout</h4>
      <p class="text-sm text-gray-700">Desktop-optimized, but mobile-friendly</p>
    </div>
    <div class="bg-gray-50 p-4 rounded-lg">
      <h4 class="font-medium text-gray-900 mb-2">Fast feedback</h4>
      <p class="text-sm text-gray-700">Loading states, disabled buttons, and toast messages</p>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🛠️ Technical Architecture</h2>
  <div class="space-y-3">
    <div class="flex items-start gap-3">
      <div class="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
      <div>
        <span class="font-medium text-gray-900">Frontend:</span>
        <span class="text-gray-700"> Google Apps Script + HTML/CSS + Vanilla JS (no frameworks)</span>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
      <div>
        <span class="font-medium text-gray-900">Backend:</span>
        <span class="text-gray-700"> Google Apps Script + OpenAI Assistants v2 API</span>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
      <div>
        <span class="font-medium text-gray-900">Assistant Logic:</span>
        <span class="text-gray-700"> Each format uses a dedicated assistant ID and a tailored instruction string</span>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
      <div>
        <span class="font-medium text-gray-900">Deployment:</span>
        <span class="text-gray-700"> Internal-only via Apps Script Web App</span>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
      <div>
        <span class="font-medium text-gray-900">Suggestion Box:</span>
        <span class="text-gray-700"> Submits data to a connected Google Sheet</span>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
      <div>
        <span class="font-medium text-gray-900">API Key:</span>
        <span class="text-gray-700"> Stored securely in ScriptProperties and never exposed to client</span>
      </div>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">📈 Use Cases</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
    <div class="bg-blue-50 p-3 rounded-lg">
      <p class="text-gray-700 text-sm">Cross-functional updates turned into Slack messages</p>
    </div>
    <div class="bg-green-50 p-3 rounded-lg">
      <p class="text-gray-700 text-sm">Strategy drafts rewritten as clean Google Docs</p>
    </div>
    <div class="bg-purple-50 p-3 rounded-lg">
      <p class="text-gray-700 text-sm">Project recaps emailed to internal stakeholders</p>
    </div>
    <div class="bg-yellow-50 p-3 rounded-lg">
      <p class="text-gray-700 text-sm">Launch retros formatted into channel-ready summaries</p>
    </div>
    <div class="bg-pink-50 p-3 rounded-lg">
      <p class="text-gray-700 text-sm">Style experimentation (emoji-heavy casual Slack vs. exec-brief Email)</p>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🔐 Security & Data Handling</h2>
  <div class="space-y-2">
    <div class="flex items-start gap-3">
      <div class="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
      <div>
        <span class="font-medium text-gray-900">Scoped access:</span>
        <span class="text-gray-700"> Only accessible via Square Workspace accounts</span>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
      <div>
        <span class="font-medium text-gray-900">No persistent storage:</span>
        <span class="text-gray-700"> Input and output are ephemeral</span>
      </div>
    </div>
    <div class="flex items-start gap-3">
      <div class="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
      <div>
        <span class="font-medium text-gray-900">API security:</span>
        <span class="text-gray-700"> Key never leaves backend; handled via Apps Script</span>
      </div>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🚧 Future Considerations</h2>
  <ul class="list-disc pl-6 space-y-1 text-gray-700">
    <li>Editable output previews (pre-copy)</li>
    <li>Summary + key point generation from all formats</li>
    <li>Output length control (short / medium / long)</li>
    <li>Feedback loop on tone accuracy</li>
    <li>Assistant fine-tuning based on internal usage data</li>
  </ul>
</div>

<div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
  <p class="text-gray-700"><strong>📎 Access:</strong> go/messagecraftfaq</p>
</div>
    `
  } : index === 8 ? {
    title: "LFC Templates: User Guide",
    contributors: ["Square Marketing Team"],
    lastUpdated: "Dec 26, 2024",
    content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">📌 Overview</h3>
  <p class="text-gray-700">
    <strong>LFC Templates</strong> is a lightweight internal web application that allows users to <strong>preview and QA Iterable email and in-app templates</strong> by entering a <strong>Template ID</strong> or <strong>Campaign ID</strong>. It renders content with correct styles, reveals metadata, and provides direct links to Iterable and Looker for campaign performance insights.
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🎯 Key Features</h2>
  
  <div class="space-y-6">
    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">1. Template Preview</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Supports both <strong>Email</strong> and <strong>In-App</strong> formats</li>
        <li>Dynamically renders styles based on the in-app message_format (e.g., banner, dialog, tile)</li>
        <li>Accurately simulates real delivery behavior for QA</li>
      </ul>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">2. Campaign ID Lookup</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Enter a Campaign ID to auto-populate the corresponding Template ID</li>
        <li>Pulls from a connected Google Sheet</li>
      </ul>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">3. Metadata Display</h3>
      <p class="text-gray-700 mb-2">Displays and links:</p>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Template ID and Campaign ID (clickable to open in Iterable)</li>
        <li>Creator, Subject, Preheader, Sender</li>
        <li>"View performance in Looker" (if a Campaign ID is present)</li>
      </ul>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">✅ Access Requirements</h2>
  <div class="overflow-x-auto">
    <table class="min-w-full border border-gray-200 rounded-lg">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">Requirement</th>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">Details</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">App Host</td>
          <td class="px-4 py-3 text-sm text-gray-700">Google Apps Script web app</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">Authentication</td>
          <td class="px-4 py-3 text-sm text-gray-700">Must be deployed as "Execute as me"</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">API Keys Required</td>
          <td class="px-4 py-3 text-sm text-gray-700">ITERABLE_API_KEY (required)<br>OPENAI_API_KEY (optional)</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">Connected Sheet</td>
          <td class="px-4 py-3 text-sm text-gray-700">Campaign-to-template mapping (editable in lookupTemplateIdFromCampaign())</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🚀 How to Use</h2>
  
  <div class="space-y-6">
    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">Step 1: Launch the App</h3>
      <p class="text-gray-700">Open the deployed web app in your browser.</p>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">Step 2: Preview a Template</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Enter either a <strong>Template ID</strong> or a <strong>Campaign ID</strong></li>
        <li>If Campaign ID is entered, the app looks up the corresponding Template ID</li>
      </ul>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">Step 3: Review the Template</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>The preview displays the template with full in-app styling logic</li>
        <li>Metadata appears in the sidebar</li>
        <li>Quick links to Iterable and Looker open in new tabs</li>
      </ul>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">⚙️ Setup Instructions (for Admins)</h2>
  <ol class="list-decimal pl-6 space-y-2 text-gray-700">
    <li><strong>Copy the Google Apps Script project</strong></li>
    <li>Paste in Code.gs and index.html</li>
    <li>Set Script Properties:
      <ul class="list-disc pl-6 mt-1 space-y-1">
        <li>ITERABLE_API_KEY (required)</li>
        <li>OPENAI_API_KEY (optional)</li>
      </ul>
    </li>
    <li>Connect a Google Sheet to the lookupTemplateIdFromCampaign() function</li>
    <li>Deploy the app as a Web App:
      <ul class="list-disc pl-6 mt-1 space-y-1">
        <li>Choose "Execute as me"</li>
        <li>Set access to "Anyone"</li>
      </ul>
    </li>
  </ol>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">💡 Notes</h2>
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li>Supports all known in-app message_format values, including: billboard, dialog, standard notification, banner, etc.</li>
    <li>Campaigns with template IDs using {{...}} placeholders are filtered out</li>
    <li>Looker links are hidden if no Campaign ID is available</li>
  </ul>
</div>

<div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
  <p class="text-gray-700 mb-2"><strong>Live Link:</strong> <a href="https://goto.squareup.com/lfctemplates" class="text-blue-600 hover:text-blue-800">go/lfctemplates</a></p>
  <p class="text-gray-700"><strong>Contact:</strong> Square Marketing Team</p>
  <p class="text-gray-700 text-sm mt-2">For questions or feedback about LFC Templates, reach out to the Marketing team or drop a note in the appropriate channels.</p>
</div>
    `
  } : index === 4 ? {
    title: "Audience Pond: Visual Audience Segment Builder",
    contributors: ["Andy McCutcheon"],
    lastUpdated: "Dec 26, 2024",
    content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">🪷 Overview</h3>
  <p class="text-gray-700">
    <strong>Audience Pond</strong> is an internal, client-only web application that lets Square's Marketing and Lifecycle teams visually build segmented merchant audiences using a <strong>drag-and-drop interface</strong>. It produces <strong>clean, Snowflake-compatible SQL</strong> queries that are exportable and ingestible by <strong>AudienceGen</strong>—no backend or SQL knowledge required.
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🎯 Key Capabilities</h2>
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li>Drag-and-drop interface to build audience segments</li>
    <li>Visual grouping of conditions with AND/OR logic</li>
    <li>Support for multi-select, boolean, and date fields</li>
    <li>Real-time SQL generation and preview</li>
    <li>Copy-to-clipboard and link-out to AudienceGen</li>
  </ul>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">👥 Who Should Use It</h2>
  <div class="overflow-x-auto">
    <table class="min-w-full border border-gray-200 rounded-lg">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">Persona</th>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">Role</th>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">Primary Goal</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">Lifecycle Marketer</td>
          <td class="px-4 py-3 text-sm text-gray-700">Campaign planner</td>
          <td class="px-4 py-3 text-sm text-gray-700">Build and launch custom audiences quickly</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">Data Analyst</td>
          <td class="px-4 py-3 text-sm text-gray-700">SQL-proficient reviewer</td>
          <td class="px-4 py-3 text-sm text-gray-700">Validate or adapt exportable queries</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">Growth Engineer</td>
          <td class="px-4 py-3 text-sm text-gray-700">Integration enabler</td>
          <td class="px-4 py-3 text-sm text-gray-700">Pass queries into downstream campaign systems (e.g., AudienceGen)</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🚀 How to Use Audience Pond</h2>
  
  <div class="space-y-6">
    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">Step 1: Add Fields</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Drag fields from the <strong>Field Palette</strong> into the <strong>Conditions Panel</strong></li>
        <li>Each dropped field becomes a <strong>Condition Card</strong> inside a <strong>Group Card</strong></li>
      </ul>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">Step 2: Configure Conditions</h3>
      <p class="text-gray-700 mb-2">Choose your condition type:</p>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li><strong>Date</strong>: Select a range using calendar inputs</li>
        <li><strong>Boolean</strong>: Pick Yes/No (internally maps to 1/0)</li>
        <li><strong>Multi-select</strong>: Choose from defined values using a dropdown</li>
      </ul>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">Step 3: Combine Groups</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Add multiple condition groups using the <strong>➕ Add Group</strong> button</li>
        <li>Each group supports <strong>AND/OR logic toggles</strong></li>
      </ul>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">Step 4: Generate SQL</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Click <strong>Generate SQL</strong></li>
        <li>Output appears in both a &lt;div&gt; for preview and &lt;textarea&gt; for easy copying</li>
      </ul>
    </div>

    <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
      <h3 class="text-lg font-medium text-gray-900 mb-3">Step 5: Export or Continue</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Click <strong>Copy SQL</strong> to save the query</li>
        <li>Use the <strong>"Swim over to AudienceGen"</strong> CTA to move into campaign workflows with the query pre-filled</li>
      </ul>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">💡 Tips & Behavior Notes</h2>
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li>Groups maintain a visible height even when empty—drop zones are always accessible</li>
    <li>Fields that require JOINs (e.g., merchant dimensions) are handled automatically in SQL generation</li>
    <li>Drag-and-drop is powered by Sortable.js; dropdowns by Choices.js</li>
  </ul>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">⚠️ Known Limitations</h2>
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li>No support for <strong>persistent storage</strong> or <strong>nested subgroups</strong> in v2</li>
    <li>No real-time audience size or collaboration</li>
    <li>Fully <strong>client-side</strong>—no backend or user authentication</li>
  </ul>
</div>

<div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
  <p class="text-gray-700 mb-2"><strong>Live Link:</strong> <a href="https://goto.squareup.com/audiencepond" class="text-blue-600 hover:text-blue-800">go/audiencepond</a></p>
  <p class="text-gray-700"><strong>Contact:</strong> Andy McCutcheon (@amccutcheon)</p>
  <p class="text-gray-700 text-sm mt-2">For questions or feedback about Audience Pond, reach out directly or drop a note in the Marketing AI Hub channels.</p>
</div>
    `
  } : index === 5 ? {
    title: "What is Streamlink?",
    contributors: ["Patrick Tangphao"],
    lastUpdated: "Apr 13, 2025",
    content: `
<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Overview</h2>
  <p class="text-gray-700 mb-3">
    Streamlink is Square Marketing's internal AI assistant platform—a system of reusable components, governed assistants, and intelligent routing that enables AI-powered execution across teams.
  </p>
  <p class="text-gray-700 mb-2">Streamlink helps marketers:</p>
  <ul class="list-disc pl-6 space-y-1 text-gray-700">
    <li>Leverage specialized assistants with Square Marketing specific expertise</li>
    <li>Access the right Marketing assistant for any task, even if they don't know where to start</li>
  </ul>
  <p class="text-gray-700 mt-3">The platform is purpose-built for Square's marketing-specific needs.</p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Why Streamlink Exists</h2>
  <p class="text-gray-700 mb-3">
    As generative AI adoption grows across Square Marketing, Streamlink addresses several key needs:
  </p>
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li>Making AI assistants usable by all teams, not just technical or AI-literate users</li>
    <li>Providing structure and guidance in a prompt-driven environment</li>
    <li>Avoiding fragmentation by centralizing assistant access and reducing dependence on third-party tooling</li>
  </ul>
  <p class="text-gray-700 mt-3">
    Streamlink acts as connective infrastructure—it translates our investments in our AI power users into tangible tools that can empower the entire Square Marketing organization.
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Core Capabilities</h2>
  
  <div class="space-y-6">
    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-3">Assistant Access</h3>
      <p class="text-gray-700 mb-3">Purpose-built assistants for marketing use cases: lifecycle, SEO, brand voice, messaging, and more</p>
      <p class="text-gray-700 mb-2">As of Apr 13, 2025 - we've currently unlocked the following Marketing assistants:</p>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li><strong>SELMA</strong> - Lifecycle Assistant 👋 Meet Selma: Your Square Lifecycle Marketing Co-Pilot</li>
        <li><strong>MIA</strong> - Marketo Intelligent Assistant - 👋 Meet</li>
        <li><strong>Rufus</strong> - Block Feedback Assistant - 👋 Meet Rufus: Your Block Feedback Assistant</li>
      </ul>
      <p class="text-gray-700 mt-2">Created and maintained by internal teams to reflect Square-specific knowledge</p>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-3">Jaffe: Intelligent Routing</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Users can begin with a general prompt</li>
        <li>Jaffe classifies the request and forwards it to the most relevant assistant</li>
        <li>This lowers the barrier to adoption and removes the need to understand assistant taxonomy</li>
      </ul>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-3">Governance and Transparency</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700">
        <li>Each assistant includes metadata: name, description, tags, author, documentation</li>
        <li>The registry is maintained in a centralized sheet and dynamically loaded into the platform</li>
        <li>Governance ensures quality, discoverability, and accountability</li>
      </ul>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Platform Design Principles</h2>
  <p class="text-gray-700 mb-3">Streamlink is structured as an internal platform with clear principles:</p>
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li><strong>Composable assistants</strong>—built on consistent metadata, documentation, and routing logic</li>
    <li><strong>Governance at scale</strong>—lifecycle management and clear ownership per assistant</li>
    <li><strong>Interface-agnostic</strong>—designed to support future integrations (Slack, Docs, etc.)</li>
    <li><strong>Extensible</strong>—new assistants can be added easily; routing logic can evolve as needs grow</li>
  </ul>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Why Streamlink Now: Strategic Imperatives</h2>
  
  <div class="space-y-6">
    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-3">Centralized Access to Custom Assistants</h3>
      <p class="text-gray-700">
        Custom GPTs are powerful, but when created in isolation, they lead to duplication, inconsistent quality, and discoverability issues. Streamlink provides a single, governed entry point to all assistants relevant to Square Marketing—enabling teams to build on existing work rather than starting from scratch.
      </p>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-3">Quality Through Governance and Talent</h3>
      <p class="text-gray-700">
        We're taking our highest-leverage individuals from the AI Champions program and enabling them to build high-quality assistants enriched with curated documentation and best practices. This ensures that teams are working with our most reliable and relevant internal knowledge—packaged into assistants.
      </p>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-3">Reducing AI Skill Inequity Across Teams</h3>
      <p class="text-gray-700">
        Generative AI is only as valuable as the prompt behind it. Streamlink helps level the playing field by turning advanced prompt techniques into reusable, team-wide tools. The result: more consistent outcomes, regardless of individual prompting skill.
      </p>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-3">Cost-Efficient AI Enablement</h3>
      <p class="text-gray-700">
        Most teams don't need the full feature set of ChatGPT Enterprise. Streamlink delivers targeted, domain-specific value to Marketing users—without the overhead—while providing even more relevant functionality via assistant routing and governance.
      </p>
    </div>

    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-3">Jaffe: Intent-Based Assistant Routing</h3>
      <p class="text-gray-700">
        Jaffe eliminates the need to understand which assistant to use. Users simply describe what they need, and Jaffe handles routing to the best-fit assistant based on intent. This is a significant unlock for scalability and nontechnical adoption.
      </p>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Strategic Value</h2>
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li>Reduces reliance on external tools while preserving flexibility</li>
    <li>Centralizes assistant creation, versioning, and documentation</li>
    <li>Enables nontechnical teams to access and benefit from generative AI</li>
    <li>Supports experimentation with appropriate governance in place</li>
  </ul>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Summary</h2>
  <p class="text-gray-700 mb-3">
    Streamlink is not just a workspace—it is foundational infrastructure for how Square Marketing scales its use of AI. It allows teams to work faster, with more clarity, and with confidence in the assistants they use. Streamlink represents a shift from one-off AI tooling to durable, scalable internal capability.
  </p>
  <p class="text-gray-700 mb-3">
    As we continue rolling out Streamlink across Marketing, this platform will play a critical role in how our teams execute faster, learn faster, and scale AI fluency. We're excited to partner with each function to ensure the assistants reflect their needs and unlock their highest leverage.
  </p>
  <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
    <p class="text-gray-700"><strong>Live Link:</strong> go/streamlink</p>
    <p class="text-gray-700"><strong>Contact:</strong> ptangphao@squareup.com</p>
  </div>
</div>
    `
  } : index === 3 ? {
    title: "AudiencePrompt Orchestration System Design Document",
    contributors: ["Andy McCutcheon"],
    lastUpdated: "May 14, 2025",
    content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">TL;DR – What is AudiencePrompt?</h3>
  <p class="text-gray-700">
    AudiencePrompt is a natural language-to-SQL orchestration system designed for marketers. It turns plain-English audience definitions into production-ready SQL you can use to create audiences for campaigns.
  </p>
</div>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
  <div class="bg-green-50 border border-green-200 rounded-lg p-4">
    <h3 class="text-lg font-semibold text-green-800 mb-2">🔍 What does it do?</h3>
    <p class="text-green-700 text-sm">
      AudiencePrompt listens to your intent (e.g. "retail sellers not managed with GPV over $500K"), interprets it, finds the right data tables, builds the joins, selects the metrics, and returns a complete, validated SQL query — all in a single conversational flow.
    </p>
  </div>
  <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
    <h3 class="text-lg font-semibold text-purple-800 mb-2">🚀 Why should I care?</h3>
    <p class="text-purple-700 text-sm">
      It helps you go from idea → audience segment in seconds. It's fast, trustworthy, and knows Square merchant attribute data inside and out.
    </p>
  </div>
  <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
    <h3 class="text-lg font-semibold text-orange-800 mb-2">🎯 Who uses it?</h3>
    <p class="text-orange-700 text-sm">
      Marketers who need audience segments but don't want to learn SQL, analysts who want to speed up query generation, and campaign managers who need precise targeting.
    </p>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Overview</h2>
  <p class="text-gray-700 mb-3">
    AudiencePrompt is a modular, assistant-powered natural language to SQL orchestration engine designed for non-technical users to describe audience-building goals conversationally. It transforms user intent into optimized SQL queries for direct use in CDP-driven audience segmentation tools.
  </p>
  <p class="text-gray-700">
    This document describes the architecture, components, data flow, and integration details of the complete orchestration pipeline.
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">System Goals</h2>
  <ul class="list-disc pl-6 space-y-1 text-gray-700">
    <li>Interpret plain language audience definitions</li>
    <li>Resolve language to technical schema (metrics, dimensions)</li>
    <li>Plan and construct SQL query components with joins, filters, and grouping</li>
    <li>Generate valid, optimized SQL</li>
    <li>Review and optionally rewrite SQL for quality and performance</li>
    <li>Explain the resulting query in plain English</li>
    <li>Return structured SQL and metadata to a UI and CDP endpoint</li>
  </ul>
</div>

<div class="mb-8">
  <h2 class="text-xl font-semibold text-gray-900 mb-4">Assistant Configuration</h2>
  <p class="text-gray-700 mb-4">Names inspired by <em>Dune</em> and <em>The Amory Wars</em></p>
  
  <div class="space-y-4">
    <div class="border border-gray-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-gray-900 mb-2">🎯 Whisperlock – The Listener</h3>
      <p class="text-gray-700 text-sm">Transforms unstructured natural language prompts into canonical, structured intent objects with extracted entities.</p>
    </div>
    
    <div class="border border-gray-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-gray-900 mb-2">🔍 Vaultseer – The Resolver</h3>
      <p class="text-gray-700 text-sm">Resolves semantic intent into the most relevant tables and columns from the data warehouse schema.</p>
    </div>
    
    <div class="border border-gray-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-gray-900 mb-2">🔗 Bindrix – The Joiner</h3>
      <p class="text-gray-700 text-sm">Determines join paths between tables (now replaced by static join planning).</p>
    </div>
    
    <div class="border border-gray-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-gray-900 mb-2">⚙️ Facetrix – The Selector</h3>
      <p class="text-gray-700 text-sm">Maps structured intent to specific column selections, groupings, aggregations, and inferred filters.</p>
    </div>
    
    <div class="border border-gray-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-gray-900 mb-2">🏗️ Sigmara – The Planner</h3>
      <p class="text-gray-700 text-sm">Compiles table references, joins, and selected fields into a complete, structured query plan.</p>
    </div>
    
    <div class="border border-gray-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-gray-900 mb-2">✍️ Scribeshard – The Writer</h3>
      <p class="text-gray-700 text-sm">Converts the query plan into formatted, executable SQL tailored for the Snowflake dialect.</p>
    </div>
    
    <div class="border border-gray-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-gray-900 mb-2">🔎 Nullforge – The Reviewer</h3>
      <p class="text-gray-700 text-sm">Reviews generated SQL for syntactic validity, logical correctness, anti-patterns, and performance risks.</p>
    </div>
    
    <div class="border border-gray-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-gray-900 mb-2">📝 Echoquill – The Provider</h3>
      <p class="text-gray-700 text-sm">Translates SQL queries into natural-language explanations with annotations for end-user clarity.</p>
    </div>
  </div>
</div>

<div class="mb-8">
  <h2 class="text-xl font-semibold text-gray-900 mb-4">System Architecture Flow</h2>
  <div class="bg-gray-50 border border-gray-200 rounded-lg p-6">
    <div class="font-mono text-sm space-y-2">
      <div>User Prompt</div>
      <div class="ml-4">│</div>
      <div class="ml-4">▼</div>
      <div class="ml-4">└─ <strong>Whisperlock</strong> → Canonical Request + Intent</div>
      <div class="ml-8">│</div>
      <div class="ml-8">▼</div>
      <div class="ml-4"><strong>Vaultseer</strong> → Resolved Tables</div>
      <div class="ml-8">│</div>
      <div class="ml-8">▼</div>
      <div class="ml-4">[<strong>Bindrix</strong>] → Returns join plan</div>
      <div class="ml-8">│</div>
      <div class="ml-8">▼</div>
      <div class="ml-4">[<strong>Facetrix</strong>] → select_columns, group_by, aggregations, filters</div>
      <div class="ml-8">│</div>
      <div class="ml-8">▼</div>
      <div class="ml-4">[<strong>Sigmara</strong>] → Builds structured query plan</div>
      <div class="ml-8">│</div>
      <div class="ml-8">▼</div>
      <div class="ml-4">[<strong>Scribeshard</strong>] → Converts plan to executable SQL</div>
      <div class="ml-8">│</div>
      <div class="ml-8">▼</div>
      <div class="ml-4"><strong>Nullforge</strong> & <strong>Echoquill</strong> (In Parallel)</div>
      <div class="ml-8">│</div>
      <div class="ml-8">▼</div>
      <div class="ml-4">QA the SQL & Explain SQL → [Output to Frontend]</div>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Key Features</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-blue-800 mb-2">Natural Language Processing</h3>
      <ul class="text-blue-700 text-sm space-y-1">
        <li>• Intent detection and entity recognition</li>
        <li>• Canonical request rewriting</li>
        <li>• Synonym resolution for business terms</li>
        <li>• Timeframe parsing and normalization</li>
      </ul>
    </div>
    
    <div class="bg-green-50 border border-green-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-green-800 mb-2">Schema Intelligence</h3>
      <ul class="text-green-700 text-sm space-y-1">
        <li>• Automatic table resolution</li>
        <li>• Smart join path detection</li>
        <li>• Column capability mapping</li>
        <li>• Metadata-driven field selection</li>
      </ul>
    </div>
    
    <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-purple-800 mb-2">SQL Generation</h3>
      <ul class="text-purple-700 text-sm space-y-1">
        <li>• Production-ready SQL output</li>
        <li>• Optimized query planning</li>
        <li>• Dialect-specific formatting</li>
        <li>• Performance best practices</li>
      </ul>
    </div>
    
    <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
      <h3 class="text-lg font-medium text-orange-800 mb-2">Quality Assurance</h3>
      <ul class="text-orange-700 text-sm space-y-1">
        <li>• Automated SQL validation</li>
        <li>• Anti-pattern detection</li>
        <li>• Performance optimization</li>
        <li>• Plain-English explanations</li>
      </ul>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Example Usage</h2>
  <div class="bg-gray-50 border border-gray-200 rounded-lg p-4">
    <h3 class="text-lg font-medium text-gray-900 mb-3">Input:</h3>
    <p class="text-gray-700 mb-4 italic">"Find unmanaged Food & Beverage sellers with GPV over 1M"</p>
    
    <h3 class="text-lg font-medium text-gray-900 mb-3">Generated SQL:</h3>
    <pre class="bg-gray-800 text-green-400 p-3 rounded text-sm overflow-x-auto"><code>SELECT 
  mt.best_available_merchant_token AS merchantToken,
  mt.audience_predicted,
  SUM(dms.annualized_gpv_usd) AS total_gpv
FROM app_engage.app_engage.merchant_target mt
INNER JOIN app_support.app_support.dim_merchant_stats dms
  ON mt.best_available_merchant_token = dms.best_available_merchant_token
WHERE 
  mt.audience_predicted = 'food_and_beverage'
  AND mt.is_managed = FALSE
  AND dms.annualized_gpv_usd > 1000000
GROUP BY mt.best_available_merchant_token;</code></pre>
    
    <h3 class="text-lg font-medium text-gray-900 mb-3 mt-4">Explanation:</h3>
    <p class="text-gray-700 text-sm">
      This query retrieves Food & Beverage merchants who are unmanaged and have over $1 million in GPV. 
      Filters applied: audience_predicted = 'food_and_beverage', is_managed = FALSE, GPV > 1M. 
      Using INNER JOIN between merchant_target and dim_merchant_stats.
    </p>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">🔁 Feedback & Optimization Automation</h2>
  <p class="text-gray-700 mb-3">
    To maintain reliability and effectiveness, AudiencePrompt includes an integrated feedback loop that continuously reviews assistant performance, logs improvement opportunities, and selectively evolves the assistant instructions themselves.
  </p>
  
  <div class="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
    <h3 class="text-lg font-medium text-yellow-800 mb-2">Self-Healing System</h3>
    <ul class="text-yellow-700 text-sm space-y-1">
      <li>• <strong>Self-healing prompt logic</strong> — assistants adapt to schema drift and edge cases</li>
      <li>• <strong>Faster iteration cycles</strong> — suggestions are auto-extracted and classified</li>
      <li>• <strong>Trust and accountability</strong> — all changes are logged and auditable</li>
      <li>• <strong>Continuous improvement</strong> — assistants evolve in real-time</li>
    </ul>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Integration & Hosting</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">Frontend</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700 text-sm">
        <li>Google Apps Script HTML UI (chat interface)</li>
        <li>Triggered by Send button → calls getChatbotResponse()</li>
      </ul>
    </div>
    
    <div>
      <h3 class="text-lg font-medium text-gray-900 mb-2">Backend</h3>
      <ul class="list-disc pl-6 space-y-1 text-gray-700 text-sm">
        <li>Hosted in Google Apps Script</li>
        <li>Uses OpenAI Assistants API (v2) via UrlFetchApp</li>
        <li>Logs results to connected Google Sheet</li>
      </ul>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">CDP Integration Notes</h2>
  <ul class="list-disc pl-6 space-y-1 text-gray-700">
    <li>Final SQL string is always returned inside a <code class="bg-gray-100 px-1 rounded">\`\`\`sql</code> block</li>
    <li>It is displayed in the sidebar and exposed globally via <code class="bg-gray-100 px-1 rounded">window.finalSQL</code> for external system access</li>
    <li>Optional: hook into POST endpoint for automatic ingestion into audience-building tools</li>
  </ul>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Strategic Value</h2>
  <p class="text-gray-700 mb-3">
    This feedback and optimization loop transforms AudiencePrompt from a static pipeline into a learning system. It captures not just what the assistants do, but how well they perform — and improves them continuously with minimal manual intervention.
  </p>
  <p class="text-gray-700">
    This makes AudiencePrompt not only accurate and fast, but smarter with every interaction, enabling marketers to focus on strategy rather than SQL syntax.
  </p>
</div>

<div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-6">
  <p class="text-gray-700 mb-2"><strong>Live Link:</strong> <a href="https://goto.squareup.com/audienceprompt" class="text-blue-600 hover:text-blue-800">go/audienceprompt</a></p>
  <p class="text-gray-700"><strong>Contact:</strong> Andy McCutcheon (@amccutcheon)</p>
  <p class="text-gray-700 text-sm mt-2">For feedback, see the Suggestion Box form in the chat sidebar.</p>
</div>
    `
  } : index === 0 ? {
    title: "Metapod — One-Click Prompt Perfection",
    contributors: ["Andy McCutcheon"],
    lastUpdated: "Jun 26, 2025",
    content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">What Metapod Is</h3>
  <p class="text-gray-700">
    Have you ever watched two people ask the <strong>same</strong> AI for help—and one gets gold while the other gets gibberish? The secret isn't luck; it's <em>prompt engineering</em>—a fancy term for "knowing exactly how to ask so the AI nails the answer." Crafting that perfect ask takes time, practice, and a dash of tech know-how.
  </p>
</div>

<div class="mb-6">
  <p class="text-gray-700">
    That's where Metapod steps in. Think of it as a built-in speechwriter + translator that evens the playing field:
  </p>

  <div class="overflow-x-auto my-4">
    <table class="min-w-full border border-gray-200 rounded-lg">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">Without Metapod</th>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">With Metapod</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">You guess at wording, hope for the best.</td>
          <td class="px-4 py-3 text-sm text-gray-700">You type your idea in plain English.</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">Results vary—sometimes brilliant, sometimes blah.</td>
          <td class="px-4 py-3 text-sm text-gray-700">Metapod rewrites on the spot into a <strong>superprompt</strong>—concise, crystal-clear, and AI-friendly.</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm text-gray-700">You tinker, re-ask, or give up.</td>
          <td class="px-4 py-3 text-sm text-gray-700">Copy-paste (or auto-run) and enjoy consistently strong answers.</td>
        </tr>
      </tbody>
    </table>
  </div>
  
  <p class="text-gray-700">
    In short, Metapod removes the "are my prompts good enough?" question. Whether you're a seasoned pro or a total newcomer, you get the same high-quality outcome—every single time.
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Where to Find Metapod</h2>
  <p class="text-gray-700 mb-2">
    <strong>Who gets it?</strong> Every Block teammate with a ChatGPT Enterprise license.
  </p>
  
     <h3 class="text-lg font-medium text-gray-900 mb-2">Method 1: Open Metapod Directly</h3>
   <ol class="list-decimal pl-6 space-y-1 text-gray-700">
     <li>From the GPTs menu, choose <a href="https://chatgpt.com/g/g-685c7fac97e08191a73d6ab729030bc1-metapod-go-metapod" class="text-blue-600 hover:text-blue-800">Metapod</a>.</li>
    <li>Enter your request; hit <strong>Generate</strong>.</li>
    <li>Copy the superprompt.</li>
    <li>Paste it into ChatGPT, Goose, Claude, Gemini—wherever you like.</li>
  </ol>
  <p class="text-gray-700 my-2">
    <strong>Why this rocks:</strong> Perfect for saving, tweaking, or sharing prompts company‑wide.
  </p>
  
  <h3 class="text-lg font-medium text-gray-900 mt-4 mb-2">Method 2: @Mention Inside Any Chat</h3>
  <p class="text-gray-700 mb-2">
    <strong>Prerequisite:</strong> The very first time you use Metapod, open it from the <strong>GPTs</strong> menu so it registers in your workspace. After that single visit, you can summon it from any chat.
  </p>
  <p class="text-gray-700 mb-2">
    <strong>Heads‑up:</strong> @mentioning custom GPTs only works when your current chat model is <strong>GPT‑4</strong> (check the model selector at the top left).
  </p>
  <ol class="list-decimal pl-6 space-y-1 text-gray-700">
    <li><strong>Prime Metapod:</strong> Open it once (only needed the first time) and then return to your existing chat.</li>
    <li>In any GPT‑4 ChatGPT or Custom GPT session, type <strong>@Metapod</strong> and add your plain‑English request in the same message.</li>
    <li>Metapod replies with a superprompt.</li>
    <li>Click <strong>✕</strong> to dismiss Metapod's cameo.</li>
    <li>Send <strong>"Execute the above prompt."</strong> ChatGPT runs with it—done!</li>
  </ol>
</div>
`
  } : index === 4 ? {
    title: "SelmaGPT: Your Square Lifecycle Marketing Co-Pilot",
    contributors: ["Andy McCutcheon"],
    lastUpdated: "Jun 26, 2025",
    content: `
<div class="mb-8 p-4 bg-blue-50 border-l-4 border-blue-400 rounded-r-lg">
  <h3 class="text-lg font-semibold text-gray-900 mb-2">Why "Selma"?</h3>
  <p class="text-gray-700">
    SELMA stands for <strong>Square Engagement &amp; Lifecycle Marketing Assistant</strong>—a trusty AI sidekick built to power strategy, execution, and optimization across the entire seller journey (Acquisition → Winback).
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">When to Use Selma</h2>
  
  <div class="overflow-x-auto my-4">
    <table class="min-w-full border border-gray-200 rounded-lg">
      <thead class="bg-gray-50">
        <tr>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">Stage</th>
          <th class="px-4 py-3 text-left text-sm font-medium text-gray-900">Example Tasks</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-gray-200">
        <tr>
          <td class="px-4 py-3 text-sm font-medium">Strategy &amp; Planning</td>
          <td class="px-4 py-3 text-sm text-gray-700">Define channel mix by stage; build roadmaps; draft test hypotheses</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm font-medium">Execution Support</td>
          <td class="px-4 py-3 text-sm text-gray-700">Write/edit creative briefs; messaging templates; feedback on journey maps</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm font-medium">Performance Analysis</td>
          <td class="px-4 py-3 text-sm text-gray-700">Diagnose low CTRs; summarize holdout tests; recommend optimizations</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm font-medium">Governance Guidance</td>
          <td class="px-4 py-3 text-sm text-gray-700">Enforce suppression rules, tiering, channel caps, and format eligibility</td>
        </tr>
        <tr>
          <td class="px-4 py-3 text-sm font-medium">Cross-functional Clarity</td>
          <td class="px-4 py-3 text-sm text-gray-700">Translate lifecycle requirements for Product, Creative, CommsPlat, or PMM</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">What Selma Knows Best</h2>
  
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
    <div class="bg-gray-50 p-4 rounded-lg">
      <h3 class="text-lg font-medium text-gray-900 mb-2">All Lifecycle Stages</h3>
      <p class="text-sm text-gray-700">Acquisition, Onboarding, Engagement, Retention, Winback</p>
    </div>
    
    <div class="bg-gray-50 p-4 rounded-lg">
      <h3 class="text-lg font-medium text-gray-900 mb-2">Square's Products</h3>
      <p class="text-sm text-gray-700">POS, Appointments, Banking, Invoices, Loyalty, Marketing, Gift Cards, Payroll, and more</p>
    </div>
    
    <div class="bg-gray-50 p-4 rounded-lg">
      <h3 class="text-lg font-medium text-gray-900 mb-2">Infrastructure</h3>
      <p class="text-sm text-gray-700">Iterable &amp; CommsPlat setup; campaign tiering, suppression logic &amp; frequency caps</p>
    </div>
    
    <div class="bg-gray-50 p-4 rounded-lg">
      <h3 class="text-lg font-medium text-gray-900 mb-2">Messaging</h3>
      <p class="text-sm text-gray-700">Seller-first, on-brand copy aligned to lifecycle moments</p>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">What I Can Build or Review</h2>
  
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li><strong>Full Lifecycle Journeys:</strong> Including personalization tiers</li>
    <li><strong>Campaign Briefs &amp; Strategy:</strong> Tier-compliant outlines and plans</li>
    <li><strong>Evergreen &amp; Triggered Sequences:</strong> Email, SMS, In-App, Push</li>
    <li><strong>Copy &amp; Creative Reviews:</strong> Brand, tone, compliance checks</li>
    <li><strong>QA &amp; Tech Spec Docs:</strong> Build specs and QA checklists</li>
  </ul>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Always Tied to Metrics</h2>
  
  <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
    <div class="bg-blue-50 p-3 rounded-lg">
      <p class="text-blue-800 font-medium">Funnel Conversion</p>
    </div>
    <div class="bg-blue-50 p-3 rounded-lg">
      <p class="text-blue-800 font-medium">Incrementality</p>
    </div>
    <div class="bg-blue-50 p-3 rounded-lg">
      <p class="text-blue-800 font-medium">Engagement &amp; Activation</p>
    </div>
    <div class="bg-blue-50 p-3 rounded-lg">
      <p class="text-blue-800 font-medium">Revenue Lift</p>
    </div>
    <div class="bg-blue-50 p-3 rounded-lg">
      <p class="text-blue-800 font-medium">Retention &amp; Churn Reduction</p>
    </div>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Just Ask</h2>
  
  <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
    <div class="bg-gray-50 border border-gray-200 p-3 rounded-lg">
      <p class="text-gray-700 italic">"What's the right onboarding sequence for Payroll?"</p>
    </div>
    <div class="bg-gray-50 border border-gray-200 p-3 rounded-lg">
      <p class="text-gray-700 italic">"Can you QA this campaign's suppressions + frequency logic?"</p>
    </div>
    <div class="bg-gray-50 border border-gray-200 p-3 rounded-lg">
      <p class="text-gray-700 italic">"Which cross-sell program should we prioritize next quarter?"</p>
    </div>
    <div class="bg-gray-50 border border-gray-200 p-3 rounded-lg">
      <p class="text-gray-700 italic">"Rewrite this brief to meet Tier 1 expectations."</p>
    </div>
  </div>
  
  <div class="bg-purple-50 border border-purple-200 p-4 rounded-lg mt-4">
    <p class="text-gray-700">
      <strong>⚡️ Export with One Click:</strong> Hit <strong>"Export to Docs"</strong> in any session to generate an editable Google Doc—formatted, feedback-ready, and perfect for sharing.
    </p>
  </div>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">How I Think</h2>
  
  <p class="text-gray-700 mb-4">
    My intelligence is scaffolded by Square's core docs on lifecycle governance, strategy, and operating models, enabling grounded, <strong>not guessed</strong>, answers. I reference:
  </p>
  
  <ul class="list-disc pl-6 space-y-2 text-gray-700">
    <li><strong>Governance Principles:</strong> Serve the Seller; Set Clear Expectations; Streamline Communication</li>
    <li><strong>Stage Definitions:</strong> Prospecting → Onboarding → Activation → Cross-sell → Engagement</li>
    <li><strong>Operating Model:</strong> Tiering, R&amp;R, intake deadlines</li>
  </ul>
  
  <p class="text-gray-700 mt-3 italic">
    Ask me anytime for the "Booster Index" to see the full map of how I connect to Square's knowledge base.
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">What I Can't Do (Yet)</h2>
  
  <ul class="list-none pl-0 space-y-2 text-gray-700">
    <li>❌ Pull live Iterable or CommsPlat data</li>
    <li>❌ Access real-time campaign metadata/results</li>
    <li>❌ Replace final compliance or QA review</li>
    <li>❌ Deploy campaigns directly (I can spec them, though!)</li>
  </ul>
  
  <p class="text-gray-700 mt-3 italic">
    I can, however, review uploaded files (briefs, CSVs, copy drafts) and provide strategic guidance based on my catalogued knowledge.
  </p>
</div>

<div class="mb-6">
  <h2 class="text-xl font-semibold text-gray-900 mb-3">Pro Tips for Great Results</h2>
  
  <ol class="list-decimal pl-6 space-y-2 text-gray-700">
    <li><strong>Be Specific:</strong> Include product, tier, lifecycle stage, or target metric</li>
    <li><strong>Ask for Critique:</strong> "What's working / what's missing?"</li>
    <li><strong>Use Files:</strong> Upload docs, data, or creative for deeper support</li>
    <li><strong>Lean on My Logic:</strong> I'll explain governance, trade-offs, and prioritization frameworks</li>
  </ol>
</div>
    `
  } : index === 8 ? undefined : index === 9 ? undefined : undefined,
}));

// Convert Infrastructure tools from products.json
const infrastructureTools: Tool[] = productsData.infrastructure.products.map((product, index) => ({
  id: `infra-${toSlug(product.title)}`,
  name: product.title,
  description: product.description,
  icon: product.icon || (['🗂️', '🔄', '🔐', '🌐'][index] || '⚙️'),
  category: 'Infrastructure' as const,
  status: 'Active' as const,
  techStack: product.tech.split(', '),
  links: {
    primary: product.link || undefined,
  },
  metadata: {
    lastUpdated: '2025-06-01',
    team: 'Platform Engineering',
    version: '2.0.0',
  },
}));

// Convert Production Apps from products.json
const productionApps: Tool[] = [];

// Convert AIDA-Supported tools from products.json
const aidaTools: Tool[] = productsData.aida.products.map((product, index) => ({
  id: `aida-${toSlug(product.title)}`,
  name: product.title,
  description: product.description,
  icon: product.icon || (['⚖️', '📊', '🎓', '🔧'][index] || '🤖'),
  category: 'AIDA-Supported' as const,
  status: 'Active' as const,
  techStack: product.tech.split(', '),
  links: {
    primary: product.link,
  },
  metadata: {
    lastUpdated: '2025-06-01',
    team: 'AIDA Team',
    version: '1.0.0',
  },
}));

// Keep some of the existing mock tools for other categories
export const mockTools: Tool[] = [
  ...livePrototypes,
  ...infrastructureTools,
  ...productionApps,
  ...aidaTools,
  {
    id: 'marketing-ai-training-hub',
    name: 'Marketing AI Training Hub',
    description: 'Interactive learning platform for marketing teams to understand and leverage AI tools effectively.',
    icon: '🎓',
    category: 'Educational Resources',
    status: 'Active',
    techStack: ['React', 'Node.js', 'MongoDB'],
    links: {
      primary: 'https://training.square.com/ai-marketing',
      documentation: 'https://docs.square.com/training-hub',
    },
    metadata: {
      lastUpdated: '2025-05-25',
      team: 'Learning & Development',
      version: '2.3.0',
    },
  },
];

export const mockUser: User = {
  id: 'user-1',
  name: 'Andy McCutcheon',
  email: 'andy.mccutcheon@squareup.com',
  favorites: ['sallygpt', 'picasso', 'marketing-ai-training-hub'], // Favorited tool IDs: SallyGPT, Picasso, and Training Hub
}; 