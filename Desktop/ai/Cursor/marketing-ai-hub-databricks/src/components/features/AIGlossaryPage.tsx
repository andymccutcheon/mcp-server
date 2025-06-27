import { useState } from 'react';

interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
  relatedTerms?: string[];
}

const glossaryData: GlossaryTerm[] = [
  {
    term: "Artificial Intelligence (AI)",
    definition: "Computer systems that can perform tasks typically requiring human intelligence, such as visual perception, speech recognition, decision-making, and language translation.",
    category: "Core Concepts",
    relatedTerms: ["Machine Learning", "Deep Learning", "Neural Networks"]
  },
  {
    term: "Machine Learning (ML)",
    definition: "A subset of AI that enables computers to learn and improve from experience without being explicitly programmed for every task.",
    category: "Core Concepts",
    relatedTerms: ["Artificial Intelligence", "Supervised Learning", "Unsupervised Learning"]
  },
  {
    term: "Deep Learning",
    definition: "A subset of machine learning that uses neural networks with multiple layers to analyze and learn from large amounts of data.",
    category: "Core Concepts",
    relatedTerms: ["Neural Networks", "Machine Learning", "Convolutional Neural Networks"]
  },
  {
    term: "Natural Language Processing (NLP)",
    definition: "AI technology that helps computers understand, interpret, and generate human language in a valuable way.",
    category: "Technologies",
    relatedTerms: ["Large Language Models", "Sentiment Analysis", "Text Generation"]
  },
  {
    term: "Large Language Models (LLMs)",
    definition: "AI models trained on vast amounts of text data to understand and generate human-like text, such as GPT, Claude, and Gemini.",
    category: "Technologies",
    relatedTerms: ["Natural Language Processing", "Text Generation", "Prompt Engineering"]
  },
  {
    term: "Prompt Engineering",
    definition: "The practice of designing and optimizing input prompts to get desired outputs from AI language models.",
    category: "Techniques",
    relatedTerms: ["Large Language Models", "AI Optimization", "Text Generation"]
  },
  {
    term: "Computer Vision",
    definition: "AI technology that enables computers to interpret and understand visual information from images and videos.",
    category: "Technologies",
    relatedTerms: ["Image Recognition", "Object Detection", "Visual Analytics"]
  },
  {
    term: "Personalization",
    definition: "Using AI to tailor content, recommendations, and experiences to individual users based on their behavior, preferences, and characteristics.",
    category: "Marketing Applications",
    relatedTerms: ["Recommendation Systems", "Customer Segmentation", "Behavioral Analytics"]
  },
  {
    term: "Predictive Analytics",
    definition: "Using AI and statistical algorithms to analyze historical data and make predictions about future events or behaviors.",
    category: "Marketing Applications",
    relatedTerms: ["Customer Lifetime Value", "Churn Prediction", "Demand Forecasting"]
  },
  {
    term: "Customer Segmentation",
    definition: "Using AI to automatically group customers based on shared characteristics, behaviors, or preferences for targeted marketing.",
    category: "Marketing Applications",
    relatedTerms: ["Personalization", "Clustering", "Behavioral Analytics"]
  },
  {
    term: "A/B Testing",
    definition: "Comparing two versions of marketing content or campaigns to determine which performs better, often enhanced with AI for optimization.",
    category: "Marketing Applications",
    relatedTerms: ["Conversion Optimization", "Statistical Significance", "Multivariate Testing"]
  },
  {
    term: "Sentiment Analysis",
    definition: "AI technique that analyzes text to determine the emotional tone or opinion expressed, useful for brand monitoring and customer feedback.",
    category: "Marketing Applications",
    relatedTerms: ["Natural Language Processing", "Brand Monitoring", "Social Listening"]
  },
  {
    term: "Attribution Modeling",
    definition: "Using AI to determine which marketing touchpoints contribute most to conversions across the customer journey.",
    category: "Marketing Applications",
    relatedTerms: ["Customer Journey", "Marketing Mix Modeling", "Multi-touch Attribution"]
  },
  {
    term: "Recommendation Systems",
    definition: "AI algorithms that suggest products, content, or actions to users based on their past behavior and similar users' preferences.",
    category: "Marketing Applications",
    relatedTerms: ["Collaborative Filtering", "Content-based Filtering", "Personalization"]
  },
  {
    term: "Chatbots",
    definition: "AI-powered conversational interfaces that can interact with customers, answer questions, and provide support automatically.",
    category: "Marketing Applications",
    relatedTerms: ["Natural Language Processing", "Customer Service", "Conversational AI"]
  },
  {
    term: "Dynamic Pricing",
    definition: "Using AI to automatically adjust prices based on demand, competition, inventory levels, and other market factors.",
    category: "Marketing Applications",
    relatedTerms: ["Price Optimization", "Demand Forecasting", "Competitive Intelligence"]
  },
  {
    term: "Content Generation",
    definition: "Using AI to automatically create written content, images, videos, or other marketing materials.",
    category: "Marketing Applications",
    relatedTerms: ["Large Language Models", "Creative AI", "Automated Content"]
  },
  {
    term: "Lookalike Audiences",
    definition: "AI-identified groups of potential customers who share characteristics with existing high-value customers.",
    category: "Marketing Applications",
    relatedTerms: ["Customer Segmentation", "Audience Targeting", "Similarity Modeling"]
  },
  {
    term: "Real-time Bidding (RTB)",
    definition: "AI-powered automated auction system for buying and selling digital advertising inventory in real-time.",
    category: "Marketing Applications",
    relatedTerms: ["Programmatic Advertising", "Ad Optimization", "Demand-Side Platform"]
  },
  {
    term: "Customer Lifetime Value (CLV)",
    definition: "AI-calculated prediction of the total value a customer will bring to a business over their entire relationship.",
    category: "Marketing Metrics",
    relatedTerms: ["Predictive Analytics", "Customer Retention", "Revenue Forecasting"]
  },
  {
    term: "Churn Prediction",
    definition: "Using AI to identify customers who are likely to stop using a product or service, enabling proactive retention efforts.",
    category: "Marketing Metrics",
    relatedTerms: ["Customer Retention", "Predictive Analytics", "Customer Lifetime Value"]
  },
  {
    term: "Lead Scoring",
    definition: "AI-powered system that ranks prospects based on their likelihood to convert, helping prioritize sales efforts.",
    category: "Marketing Metrics",
    relatedTerms: ["Sales Automation", "Conversion Prediction", "Customer Scoring"]
  },
  {
    term: "Training Data",
    definition: "The dataset used to teach AI models how to make predictions or decisions, crucial for model accuracy and performance.",
    category: "Technical Terms",
    relatedTerms: ["Data Quality", "Model Training", "Supervised Learning"]
  },
  {
    term: "Algorithm",
    definition: "A set of rules or instructions that AI systems follow to solve problems or make decisions.",
    category: "Technical Terms",
    relatedTerms: ["Machine Learning", "Model", "Artificial Intelligence"]
  },
  {
    term: "API (Application Programming Interface)",
    definition: "A set of protocols that allows different software applications to communicate, often used to integrate AI services.",
    category: "Technical Terms",
    relatedTerms: ["Integration", "Software Development", "Data Exchange"]
  },
  {
    term: "Bias",
    definition: "Systematic errors or unfair preferences in AI models, often reflecting biases present in training data or algorithms.",
    category: "Ethics & Governance",
    relatedTerms: ["Fairness", "Ethics", "Data Quality"]
  },
  {
    term: "Explainable AI (XAI)",
    definition: "AI systems designed to provide clear explanations for their decisions and predictions, important for trust and compliance.",
    category: "Ethics & Governance",
    relatedTerms: ["Transparency", "Trust", "Model Interpretability"]
  },
  {
    term: "Data Privacy",
    definition: "Protection of personal information used in AI systems, ensuring compliance with regulations like GDPR and CCPA.",
    category: "Ethics & Governance",
    relatedTerms: ["GDPR", "Compliance", "Data Security"]
  }
];

const categories = ["All", "Core Concepts", "Technologies", "Techniques", "Marketing Applications", "Marketing Metrics", "Technical Terms", "Ethics & Governance"];

export default function AIGlossaryPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredTerms = glossaryData.filter(term => {
    const matchesCategory = selectedCategory === "All" || term.category === selectedCategory;
    const matchesSearch = term.term.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         term.definition.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      "Core Concepts": "bg-blue-100 text-blue-800",
      "Technologies": "bg-green-100 text-green-800",
      "Techniques": "bg-purple-100 text-purple-800",
      "Marketing Applications": "bg-red-100 text-red-800",
      "Marketing Metrics": "bg-yellow-100 text-yellow-800",
      "Technical Terms": "bg-gray-100 text-gray-800",
      "Ethics & Governance": "bg-indigo-100 text-indigo-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">AI Glossary</h1>
        <p className="text-lg text-gray-600">
          Comprehensive definitions of AI and machine learning terms relevant to marketing professionals.
        </p>
      </div>

      {/* Search and Filter Controls */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              Search Terms
            </label>
            <input
              type="text"
              id="search"
              placeholder="Search for AI terms..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Category Filter */}
          <div className="lg:w-64">
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
            <span>Total Terms: {glossaryData.length}</span>
            <span>Showing: {filteredTerms.length}</span>
            <span>Categories: {categories.length - 1}</span>
          </div>
        </div>
      </div>

      {/* Results Count */}
      {searchTerm && (
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            {filteredTerms.length} term{filteredTerms.length !== 1 ? 's' : ''} found for "{searchTerm}"
          </p>
        </div>
      )}

      {/* Glossary Terms */}
      <div className="space-y-6">
        {filteredTerms.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No terms found</h3>
            <p className="text-gray-600">Try adjusting your search or category filter.</p>
          </div>
        ) : (
          filteredTerms.map((term, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
              {/* Term Header */}
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{term.term}</h3>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(term.category)}`}>
                    {term.category}
                  </span>
                </div>
              </div>

              {/* Definition */}
              <p className="text-gray-700 leading-relaxed mb-4">
                {term.definition}
              </p>

              {/* Related Terms */}
              {term.relatedTerms && term.relatedTerms.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Related Terms:</h4>
                  <div className="flex flex-wrap gap-2">
                    {term.relatedTerms.map((relatedTerm, relatedIndex) => (
                      <button
                        key={relatedIndex}
                        onClick={() => setSearchTerm(relatedTerm)}
                        className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100 transition-colors cursor-pointer"
                      >
                        {relatedTerm}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-12 p-6 bg-blue-50 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Need More Information?</h3>
        <p className="text-gray-700 mb-4">
          This glossary is continuously updated with new AI and marketing technology terms. If you don't find a term you're looking for, or if you'd like to suggest additions, please reach out to our team.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Suggest a Term
          </button>
          <button className="bg-white text-blue-600 border border-blue-600 px-4 py-2 rounded-md hover:bg-blue-50 transition-colors">
            Request Training
          </button>
        </div>
      </div>
    </div>
  );
} 