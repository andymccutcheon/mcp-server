import React from 'react';
import { mockTools } from '../../data/mockData';
import { migrateContentFromMockData, downloadDocumentationAsMarkdown, downloadAppContentFile } from '../../utils/contentMigration';

const MigrationTool: React.FC = () => {
  const handleMigration = () => {
    // Migrate the content
    const appContent = migrateContentFromMockData(mockTools);
    
    // Download the appContent.ts file
    downloadAppContentFile(appContent);
  };

  const handleDownloadMarkdownFiles = () => {
    // Download documentation as markdown files
    downloadDocumentationAsMarkdown(mockTools);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Content Migration Tool</h1>
      
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
        <h2 className="text-lg font-medium text-gray-900 mb-2">About This Tool</h2>
        <p className="text-gray-700 mb-2">
          This tool helps migrate content from the old <code>mockData.ts</code> structure to the new <code>appContent.ts</code> structure.
          This new structure organizes app data by slug rather than by index, making it more maintainable and reliable.
        </p>
        <p className="text-gray-700">
          Use the buttons below to generate the necessary files for migration.
        </p>
      </div>
      
      <div className="space-y-6">
        <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm">
          <h3 className="text-lg font-medium text-gray-900 mb-3">Generate appContent.ts File</h3>
          <p className="text-gray-600 mb-4">
            This will create a new <code>appContent.ts</code> file with all content from the current <code>mockData.ts</code> organized by slug.
            The file will be downloaded to your computer.
          </p>
          <button 
            onClick={handleMigration}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Generate & Download appContent.ts
          </button>
        </div>
        
        <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm">
          <h3 className="text-lg font-medium text-gray-900 mb-3">Extract Documentation to Markdown Files</h3>
          <p className="text-gray-600 mb-4">
            This will extract all documentation content from <code>mockData.ts</code> and save it as individual markdown files.
            Each file will be named according to the app's slug and downloaded to your computer.
          </p>
          <button 
            onClick={handleDownloadMarkdownFiles}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
          >
            Download Markdown Files
          </button>
        </div>
        
        <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm">
          <h3 className="text-lg font-medium text-gray-900 mb-3">Next Steps</h3>
          <ol className="list-decimal list-inside space-y-2 text-gray-700">
            <li>Download the generated <code>appContent.ts</code> file.</li>
            <li>Download individual markdown documentation files.</li>
            <li>Replace the existing <code>src/data/appContent.ts</code> with the downloaded file.</li>
            <li>Place the markdown files in the <code>src/data/content/</code> directory.</li>
            <li>Update component imports to use the new structure.</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default MigrationTool; 