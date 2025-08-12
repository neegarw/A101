
export default function DetailSkeleton() {
    return (
        <div className=" container mx-auto">
            <div className="flex flex-col md:flex-row gap-3 animate-pulse p-4">
                <div className="w-full md:w-1/2 flex justify-center">
                    <div className="w-full h-[400px] bg-gray-200 rounded-xl"></div>
                </div>

                <div className="w-full md:w-1/2 space-y-4">
                    <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="h-6 bg-gray-300 rounded w-1/3"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/5"></div>

                    <div className="flex gap-4 mt-6">
                        <div className="w-[150px] h-10 bg-gray-300 rounded-full"></div>
                        <div className="w-[130px] h-10 bg-gray-200 rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
