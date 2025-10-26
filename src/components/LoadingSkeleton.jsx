const LoadingSkeleton = ({ count = 8 }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-md p-4 animate-pulse"
        >
          <div className="aspect-square w-full mb-4 bg-gray-300 rounded-xl relative overflow-hidden">
            <div className="shimmer absolute inset-0" />
          </div>

          <div className="space-y-3">
            <div className="h-3 bg-gray-300 rounded-full w-1/4 relative overflow-hidden">
              <div className="shimmer absolute inset-0" />
            </div>

            <div className="h-5 bg-gray-300 rounded-full w-3/4 relative overflow-hidden">
              <div className="shimmer absolute inset-0" />
            </div>

            <div className="space-y-2">
              <div className="h-3 bg-gray-300 rounded-full relative overflow-hidden">
                <div className="shimmer absolute inset-0" />
              </div>
              <div className="h-3 bg-gray-300 rounded-full w-5/6 relative overflow-hidden">
                <div className="shimmer absolute inset-0" />
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="h-6 bg-gray-300 rounded-full w-1/3 relative overflow-hidden">
                <div className="shimmer absolute inset-0" />
              </div>
              <div className="flex space-x-2">
                <div className="h-8 w-8 bg-gray-300 rounded-lg relative overflow-hidden">
                  <div className="shimmer absolute inset-0" />
                </div>
                <div className="h-8 w-8 bg-gray-300 rounded-lg relative overflow-hidden">
                  <div className="shimmer absolute inset-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
