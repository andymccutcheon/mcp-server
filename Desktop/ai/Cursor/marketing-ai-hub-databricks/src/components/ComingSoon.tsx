import Orb from './ui/Orb';

export default function ComingSoon() {
  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4">
      <div className="relative w-full max-w-6xl mx-auto" style={{ height: '1000px' }}>
        {/* Orb Background */}
        <div className="absolute inset-0">
          <Orb
            hoverIntensity={0.5}
            rotateOnHover={true}
            hue={0}
            forceHoverState={false}
          />
        </div>

        {/* Content positioned over the orb */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center max-w-3xl px-12">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 tracking-tight">
              Square Marketing AI Hub
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-white mb-8 leading-relaxed font-light">
              Your central destination for AI-powered marketing tools, resources, and insights.
            </p>

            {/* Coming Soon badge */}
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full font-semibold text-lg shadow-lg">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Coming Soon
            </div>

            {/* Subtle decorative elements */}
            <div className="mt-12 flex justify-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
              <div className="w-2 h-2 bg-blue-300 rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 