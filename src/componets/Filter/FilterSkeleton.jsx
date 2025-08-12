const Skeletons = () => {
  return (
    <div className="animate-pulse flex flex-col items-center bg-white rounded-2xl shadow-md p-2 w-full max-w-[220px] my-[60px]">
      <div className="bg-gray-200 rounded-xl h-40 w-full mb-4"></div>
      <div className="bg-gray-200 h-4 w-3/4 mb-2 rounded"></div>
      <div className="bg-gray-200 h-6 w-1/2 mb-4 rounded"></div>
      <div className="flex items-center justify-between w-full mb-4">
        <div className="bg-gray-200 h-6 w-10 rounded"></div>
        <div className="bg-gray-200 h-6 w-10 rounded"></div>
      </div>
      <div className="bg-gray-200 h-10 w-full rounded-xl"></div>
    </div>
  );
};

const FilterSkeleton = () => {
  return (
    <div className="container mx-auto py-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pl-[260px]">
        {[...Array(4)].map((_, i) => (
          <Skeletons key={i} />
        ))}
      </div>
    </div>
  );
};
export default FilterSkeleton; 