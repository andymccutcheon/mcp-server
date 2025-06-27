export default function AIRequestsIntakePage() {
  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Submit New Request</h1>
        <p className="text-lg text-gray-600">
          Submit requests for new AI tools, report issues, or propose improvements to existing features.
        </p>
      </div>

      {/* Request Form */}
      <div className="bg-white p-8 rounded-lg border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Request Type</label>
            <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>New Tool Request</option>
              <option>Feature Enhancement</option>
              <option>Bug Report</option>
              <option>Integration Request</option>
              <option>Performance Issue</option>
              <option>Feedback</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">Priority Level</label>
            <select className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </select>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-900 mb-2">Request Title</label>
          <input 
            type="text" 
            placeholder="Brief description of your request"
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-900 mb-2">Detailed Description</label>
          <textarea 
            rows={5}
            placeholder="Provide detailed information about your request, including use cases, expected outcomes, and any specific requirements..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          ></textarea>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-900 mb-2">Business Impact</label>
          <textarea 
            rows={3}
            placeholder="Describe how this request would impact your work or team productivity..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          ></textarea>
        </div>

        <div className="flex items-center gap-4">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
            Submit Request
          </button>
          <button className="text-gray-600 hover:text-gray-900 font-medium">
            Save as Draft
          </button>
        </div>
      </div>
    </div>
  );
} 