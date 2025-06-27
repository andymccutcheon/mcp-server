import { useState } from 'react';
import { Tool } from '../../types';

interface HomePageAltProps {
  tools: Tool[];
  favorites: string[];
  onFavoriteToggle: (toolId: string) => void;
  onToolSelect: (tool: Tool) => void;
  onCategorySelect: (category: string) => void;
  onSearch: (query: string) => void;
}

export default function HomePageAlt({
  tools,
  favorites,
  onFavoriteToggle,
  onToolSelect,
  onCategorySelect,
  onSearch
}: HomePageAltProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  // Get recent tools and stats for dashboard
  const recentTools = tools.slice(0, 6);
  const categories = [
    { name: 'Live Prototypes', count: tools.filter(t => t.category === 'Live Prototypes').length, icon: '🧪' },
    { name: 'Production Apps', count: tools.filter(t => t.category === 'Production Apps').length, icon: '🚀' },
    { name: 'Internal Infrastructure', count: tools.filter(t => t.category === 'Internal Infrastructure').length, icon: '⚙️' },
    { name: 'AIDA-Supported Apps', count: tools.filter(t => t.category === 'AIDA-Supported Apps').length, icon: '🌐' }
  ];

  const currentTime = new Date().toLocaleTimeString('en-US', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: true 
  });

  return (
    <div className="h-screen bg-gray-50 relative overflow-hidden">
      {/* Fixed Vertical Line Accent */}
      <div className="fixed left-18 top-0 bottom-0 w-[0.75px] bg-gray-300" />

      <main className="pl-12">
        <div className="mx-auto w-full">
          {/* Full Height Snap Sections */}
          <section className="relative h-screen overflow-y-auto snap-y snap-mandatory">
            
            {/* Main Dashboard Section */}
            <div className="relative min-h-screen flex flex-col snap-start">
              <div className="flex-1 ml-6 pl-9 pb-24 mb-4">
                <div className="space-y-4 w-full">
                  <div className="flex flex-col min-h-screen w-full relative pt-12">
                    <div className="relative w-full h-full">
                      <div className="w-full">
                        <div className="flex flex-col min-h-screen overflow-y-auto">
                          
                          {/* Header */}
                          <div className="flex items-center justify-between sticky top-0 bg-gray-50 z-10">
                            <div>
                              <h1 className="text-gray-900 text-6xl font-light mb-14">
                                Good morning, let's innovate.
                              </h1>
                            </div>
                          </div>

                          {/* Stats Cards Row */}
                          <div className="flex-grow">
                            <section className="flex flex-col gap-10">
                              <div className="flex gap-8 pr-10 snap-start">
                                
                                {/* Time Card */}
                                <div className="w-1/3">
                                  <div className="rounded-lg h-[128px] relative overflow-hidden bg-black/50">
                                    <div className="absolute inset-0 z-0">
                                      <div className="w-full h-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
                                    </div>
                                    <div className="absolute inset-0 z-10">
                                      <div className="h-full w-1/2 bg-gradient-to-l from-transparent to-black/50"></div>
                                    </div>
                                    <div className="relative z-20 h-full flex flex-col items-start justify-center p-6">
                                      <span className="text-white font-mono text-5xl font-light">{currentTime}</span>
                                    </div>
                                  </div>
                                </div>

                                {/* Active Tools Card */}
                                <div className="w-1/3">
                                  <div className="relative group">
                                    <div className="p-6 pt-4 h-[128px] flex flex-row items-center justify-center gap-8 rounded-lg bg-gray-900 transition-colors relative overflow-hidden group">
                                      <div className="flex flex-col items-start flex-1">
                                        <div className="flex items-center gap-3">
                                          <svg className="w-10 h-10 mb-3.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                          </svg>
                                          <div className="flex flex-col items-start">
                                            <span className="text-5xl font-mono text-white">{tools.length}</span>
                                            <span className="text-base text-gray-300">Active tools</span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>

                                {/* Categories Card */}
                                <div className="w-1/3">
                                  <div className="relative group">
                                    <div className="p-6 pt-4 h-[128px] flex flex-row items-center justify-center gap-8 border rounded-lg border-gray-300 hover:border-gray-500 transition-colors hover:cursor-pointer relative overflow-hidden group">
                                      <div className="flex flex-col items-start flex-1">
                                        <div className="flex items-center gap-3">
                                          <svg className="w-10 h-10 mb-3.5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                          </svg>
                                          <div className="flex flex-col items-start">
                                            <span className="text-5xl font-mono font-light text-gray-900">{categories.length}</span>
                                            <span className="text-base text-gray-600">Categories</span>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="flex flex-col items-start flex-1">
                                        <div className="flex items-center gap-3">
                                          <svg className="w-10 h-10 mb-3.5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                          </svg>
                                          <div className="flex flex-col items-start">
                                            <span className="text-5xl font-mono font-light text-gray-900">{favorites.length}</span>
                                            <span className="text-base text-gray-600">Favorites</span>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Recent Tools Section */}
                              <div className="snap-start">
                                <div className="mb-4 flex items-center">
                                  <h2 className="text-2xl mb-1 text-gray-900">Recent tools</h2>
                                </div>
                                <div className="flex gap-8 overflow-x-auto pb-4 pr-16">
                                  <div className="flex gap-6">
                                    {recentTools.slice(0, 2).map((tool) => (
                                      <div key={tool.id} className="flex-shrink-0">
                                        <div className="group p-0 pb-6 hover:cursor-pointer relative border border-gray-300 hover:border-gray-500 rounded-lg w-[600px] h-auto transition-colors duration-300 overflow-hidden" onClick={() => onToolSelect(tool)}>
                                          <div className="relative w-full h-96 mb-6">
                                            <div className="w-full h-full bg-gradient-to-br from-blue-100 via-purple-50 to-pink-100 flex items-center justify-center">
                                              <div className="text-center">
                                                <div className="text-6xl mb-4">{tool.category === 'Live Prototypes' ? '🧪' : tool.category === 'Production Apps' ? '🚀' : '⚙️'}</div>
                                                <h3 className="text-2xl font-semibold text-gray-900">{tool.name}</h3>
                                              </div>
                                            </div>
                                          </div>
                                          <div className="relative flex justify-between items-start mb-4 px-6">
                                            <div>
                                              <h3 className="text-gray-900 text-xl">{tool.name}</h3>
                                              <p className="text-gray-600 text-sm mt-2">{tool.description}</p>
                                            </div>
                                          </div>
                                          <div className="flex items-center justify-between text-sm text-gray-600 px-6">
                                            <div className="flex items-center gap-4">
                                              <div className="flex items-center gap-1.5">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-1a.5.5 0 01.5.5v.5a.5.5 0 01-.5.5h-.5a.5.5 0 01-.5-.5v-.5a.5.5 0 01.5-.5h.5z" />
                                                </svg>
                                                <span>{Math.floor(Math.random() * 20) + 5}</span>
                                              </div>
                                              <div className="flex items-center gap-1.5">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                                </svg>
                                                <span>{Math.floor(Math.random() * 10) + 1}</span>
                                              </div>
                                              <div className="flex items-center gap-1.5">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                </svg>
                                                <span>{Math.floor(Math.random() * 15) + 2}</span>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                  
                                  <div className="flex flex-col gap-6">
                                    {recentTools.slice(2, 4).map((tool) => (
                                      <div key={tool.id} className="h-min">
                                        <div className="group p-0 pb-6 hover:cursor-pointer relative border border-gray-300 hover:border-gray-500 rounded-lg w-[260px] h-auto transition-colors duration-300 overflow-hidden" onClick={() => onToolSelect(tool)}>
                                          <div className="relative w-full h-34 mb-3">
                                            <div className="w-full h-full bg-gradient-to-br from-green-100 via-blue-50 to-purple-100 flex items-center justify-center">
                                              <div className="text-4xl">{tool.category === 'Live Prototypes' ? '🧪' : tool.category === 'Production Apps' ? '🚀' : '⚙️'}</div>
                                            </div>
                                          </div>
                                          <div className="relative flex justify-between items-start mb-4 px-4">
                                            <div>
                                              <h3 className="text-gray-900 text-lg">{tool.name}</h3>
                                            </div>
                                          </div>
                                          <div className="flex items-center justify-between text-sm text-gray-600 px-4">
                                            <div className="flex items-center gap-4">
                                              <div className="flex items-center gap-1.5">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-1a.5.5 0 01.5.5v.5a.5.5 0 01-.5.5h-.5a.5.5 0 01-.5-.5v-.5a.5.5 0 01.5-.5h.5z" />
                                                </svg>
                                                <span>{Math.floor(Math.random() * 15) + 3}</span>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              </div>

                              {/* Categories Section */}
                              <div className="snap-start">
                                <div className="mb-4 flex items-center">
                                  <h2 className="text-2xl mb-1 text-gray-900">Browse by category</h2>
                                </div>
                                <div className="flex gap-6 overflow-x-auto pb-4">
                                  {categories.map((category) => (
                                    <div key={category.name} className="w-[400px] flex-shrink-0">
                                      <div 
                                        className="flex gap-4 border border-gray-300 rounded-lg px-4 py-3 h-full hover:cursor-pointer hover:border-gray-500 transition-colors duration-300"
                                        onClick={() => onCategorySelect(category.name)}
                                      >
                                        <div className="flex-1">
                                          <div className="mb-1">
                                            <div className="gap-2">
                                              <h3 className="text-gray-900 text-lg mb-1 flex items-center gap-2">
                                                <span className="text-2xl">{category.icon}</span>
                                                {category.name}
                                              </h3>
                                              <p className="text-gray-600 text-sm mb-4 max-w-[40ch]">
                                                {category.count} tools available in this category
                                              </p>
                                            </div>
                                          </div>
                                          <div className="space-x-2 flex">
                                            <button className="px-4 py-2 h-[40px] rounded-full text-sm border border-gray-300 hover:border-gray-500 text-gray-700 transition-colors hover:cursor-pointer whitespace-nowrap inline-flex items-center justify-center">
                                              Explore tools
                                            </button>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </section>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Search & Discovery Section */}
            <div className="relative min-h-screen flex flex-col snap-start">
              <div className="flex-1 ml-6 pl-9 pb-24 mb-4">
                <div className="space-y-4 pt-12 pr-8">
                  <div className="mb-14">
                    <h1 className="text-gray-900 text-6xl font-light">Search & Discover</h1>
                    <p className="text-gray-600 text-2xl font-light mt-3">Find the perfect tool for your needs</p>
                  </div>
                  
                  {/* Search Interface */}
                  <div className="mb-8">
                    <div className="relative max-w-2xl">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={handleSearch}
                        placeholder="Search tools, categories, or features..."
                        className="w-full px-6 py-4 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <svg className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                  </div>

                  {/* All Tools Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {tools.map((tool) => (
                      <div key={tool.id} className="border border-gray-300 rounded-lg p-6 hover:border-gray-500 transition-colors duration-300 hover:cursor-pointer" onClick={() => onToolSelect(tool)}>
                        <div className="flex items-start gap-3 mb-4">
                          <div className="text-3xl">
                            {tool.category === 'Live Prototypes' ? '🧪' : 
                             tool.category === 'Production Apps' ? '🚀' : 
                             tool.category === 'Internal Infrastructure' ? '⚙️' : 
                             tool.category === 'AIDA-Supported Apps' ? '🌐' : '📚'}
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">{tool.name}</h3>
                            <p className="text-gray-600 text-sm mb-2">{tool.description}</p>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <span className="px-2 py-1 bg-gray-100 rounded-sm">{tool.category}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onFavoriteToggle(tool.id);
                                }}
                                className={`p-1 rounded ${favorites.includes(tool.id) ? 'text-red-500' : 'text-gray-400'} hover:text-red-500 transition-colors`}
                              >
                                <svg className="w-4 h-4" fill={favorites.includes(tool.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
} 