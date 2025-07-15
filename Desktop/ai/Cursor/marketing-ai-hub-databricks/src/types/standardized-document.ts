// TypeScript interfaces for the standardized JSON schema

export interface DocumentMetadata {
  author: string | null;
  date: string | null;
  lastUpdated: string | null;
  contributors: string | null;
  links: MetadataLink[];
}

export interface MetadataLink {
  label: string;
  url: string;
}

export interface ContentItem {
  title: string;
  description: string | null;
  details: string | string[] | null;
  metadata: Record<string, any>;
}

export interface SectionContent {
  text: string | null;
  items: ContentItem[];
  subsections: Section[];
}

export interface Section {
  id: string;
  title: string;
  type: 'overview' | 'features' | 'steps' | 'faq' | 'metadata' | 'contact';
  content: SectionContent;
}

export interface StandardizedDocument {
  title: string;
  metadata: DocumentMetadata;
  sections: Section[];
}

// Example usage in React component:
/*
interface DocumentRendererProps {
  document: StandardizedDocument;
}

const DocumentRenderer: React.FC<DocumentRendererProps> = ({ document }) => {
  return (
    <div className="document">
      <header>
        <h1>{document.title}</h1>
        {document.metadata.author && (
          <p>By: {document.metadata.author}</p>
        )}
        {document.metadata.links.length > 0 && (
          <div className="links">
            {document.metadata.links.map((link, index) => (
              <a key={index} href={link.url}>{link.label}</a>
            ))}
          </div>
        )}
      </header>
      
      <main>
        {document.sections.map((section) => (
          <SectionRenderer key={section.id} section={section} />
        ))}
      </main>
    </div>
  );
};

const SectionRenderer: React.FC<{ section: Section }> = ({ section }) => {
  const renderContent = () => {
    switch (section.type) {
      case 'features':
        return <FeaturesList items={section.content.items} />;
      case 'steps':
        return <StepsComponent items={section.content.items} />;
      case 'faq':
        return <FAQComponent items={section.content.items} />;
      case 'overview':
      default:
        return <OverviewContent content={section.content} />;
    }
  };

  return (
    <section id={section.id} className={`section section--${section.type}`}>
      <h2>{section.title}</h2>
      {section.content.text && <p>{section.content.text}</p>}
      {renderContent()}
      {section.content.subsections.map((subsection, index) => (
        <SectionRenderer key={index} section={subsection} />
      ))}
    </section>
  );
};
*/