import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Tool } from '../../types';
import Button from '../common/Button';

interface ProductPageProps {
  tools: Tool[];
}

export default function ProductPage({ tools }: ProductPageProps) {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<string>('all');
  
  const tool = tools.find(t => t.id === productId);

  // Scroll to top when component mounts or productId changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [productId]);

  // Check if this is Picasso (prototype-2 based on the mockData structure)
  const isPicasso = tool?.id === 'prototype-2';

  const scrollToSection = (sectionId: string) => {
    if (sectionId === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('all');
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  const documentationSections = [
    { id: 'all', label: 'Overview', icon: '📋' },
    { id: 'getting-started', label: 'Getting Started', icon: '🏁' },
    { id: 'best-practices', label: 'Best Practices', icon: '📝' },
    { id: 'prompt-guide', label: 'Prompt Guide', icon: '🖼️' },
    { id: 'faq', label: 'FAQ', icon: '❓' }
  ];

  if (!tool) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist or may have been removed.</p>
          <Button onClick={() => navigate('/')} variant="primary">
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  const handlePrimaryAction = () => {
    if (tool.links.primary) {
      window.open(tool.links.primary, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-8">
        <div className="space-y-6">
          {/* Product Icon */}
          <div>
            {tool.icon.startsWith('http') ? (
              <img 
                src={tool.icon} 
                alt={`${tool.name} icon`}
                className="w-[150px] h-[150px] rounded-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling?.classList.remove('hidden');
                }}
              />
            ) : (
              <div className="w-[150px] h-[150px] rounded-full bg-gray-100 flex items-center justify-center">
                <span className="text-6xl" role="img" aria-label="Tool icon">
                  {tool.icon}
                </span>
              </div>
            )}
            {tool.icon.startsWith('http') && (
              <div className="hidden w-[150px] h-[150px] rounded-full bg-gray-100 flex items-center justify-center">
                <span className="text-6xl" role="img" aria-label="Tool icon fallback">
                  🔧
                </span>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-3">{tool.name}</h1>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-sm font-medium">
                  {tool.category}
                </span>
                <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-sm font-medium">
                  {tool.status}
                </span>
              </div>
            </div>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              {tool.description}
            </p>

            {/* When to Use This Tool Section */}
            {tool.jobsToBeDone && (
              <div className="bg-blue-50 border border-blue-100 rounded-lg p-6 space-y-4">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm">🎯</span>
                  </div>
                  <h2 className="text-lg font-semibold text-gray-900">When to Use This Tool</h2>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-red-600 text-sm">📍</span>
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-gray-900 mb-1">You're in this situation:</h3>
                      <p className="text-sm text-gray-700">{tool.jobsToBeDone.situation}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-yellow-600 text-sm">💡</span>
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-gray-900 mb-1">You need to:</h3>
                      <p className="text-sm text-gray-700">{tool.jobsToBeDone.motivation}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-green-600 text-sm">🎯</span>
                    </div>
                    <div>
                      <h3 className="text-base font-medium text-gray-900 mb-1">So you can:</h3>
                      <p className="text-sm text-gray-700">{tool.jobsToBeDone.outcome}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              {tool.links.primary && (
                <Button 
                  variant="primary" 
                  onClick={handlePrimaryAction}
                  className="whitespace-nowrap"
                >
                  Use it now →
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* App Documentation Section */}
      <div className="bg-white border border-gray-200 rounded-lg p-8">
        {tool.documentation ? (
          <div className="prose prose-gray max-w-none">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {tool.documentation.title || `${tool.name} Documentation`}
              </h1>
              {tool.documentation.contributors && tool.documentation.lastUpdated && (
                <p className="text-sm text-gray-600">
                  Contributors: {tool.documentation.contributors.join(', ')} | 
                  Last updated: {tool.documentation.lastUpdated}
                </p>
              )}
            </div>

            {/* Filterable Pills - Only for Picasso */}
            {isPicasso && (
              <div className="mb-8 not-prose">
                <div className="flex flex-wrap gap-2">
                  {documentationSections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => scrollToSection(section.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                        activeSection === section.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <span>{section.icon}</span>
                      {section.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            <div 
              dangerouslySetInnerHTML={{ __html: tool.documentation.content }}
              className="prose prose-gray max-w-none"
            />
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-semibold text-gray-900 mb-6">Documentation</h2>
            <div className="prose max-w-none">
              <p className="text-gray-600 leading-relaxed mb-6">
                Comprehensive documentation and guides for using {tool.name}. This section contains detailed information 
                about features, implementation guides, API references, and best practices.
              </p>
              
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 text-center">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Documentation Coming Soon</h3>
                <p className="text-gray-600 mb-4">
                  We're working on comprehensive documentation for this tool. In the meantime, 
                  you can start using the application directly.
                </p>
                {tool.links.primary && (
                  <Button 
                    variant="primary" 
                    onClick={handlePrimaryAction}
                    className="whitespace-nowrap"
                  >
                    Launch {tool.name} →
                  </Button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
} 