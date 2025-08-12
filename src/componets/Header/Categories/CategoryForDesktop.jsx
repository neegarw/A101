import { useState } from 'react';
import { Link } from 'react-router-dom';
import CategoryDetail from './CategoryDetail';

function CategoryForDesktop() {
    const [hoveredId, setHoveredId] = useState(null);
    const categories = [
        { id: '2', ad: 'Elektronik' },
        { id: '15', ad: 'Ev & Yaşam' },
        { id: '21', ad: 'Giyim & Aksesuar' },
        { id: '36', ad: 'Oto & Bahçe & Yapı' },
        { id: '41', ad: 'Anne & Bebek & Oyuncak' },
        { id: '60', ad: 'Kozmetik & Kişisel Bakım' },
        { id: '75', ad: 'Kitap & Kırtasiye' },
        { id: '80', ad: 'Market' }
    ];

    const handleMouseEnter = (id) => setHoveredId(id);
    const handleMouseLeave = () => setHoveredId(null);

    return (
        <div className="relative hidden lg:block bg-white z-[990]">
            <div
                className="border-t border-b border-gray-200 relative "
                onMouseLeave={handleMouseLeave}
            >
                <div className="container mx-auto flex justify-center items-center text-[14px] px-[20px]">
                    {categories.map((category, index) => (
                        <div
                            key={index}
                            className="flex items-center relative"
                            onMouseEnter={() => handleMouseEnter(category.id)}
                        >
                            <Link
                                to={`/filter/${category.id}`}
                                className={`
                                        px-[17px] py-2 text-[14px]
                                        text-gray-800 border-t border-l border-r 
                                        transition relative z-[99]
                                        after:absolute after:content-[''] after:left-0 after:bottom-[-5px]
                                        hover:after:w-full hover:after:h-[5px] hover:after:bg-white hover:after:rounded-b-[15px]
                                        ${hoveredId === category.id
                                        ? 'text-blue-700 border-gray-300 rounded-t-[15px] bg-white after:w-full after:h-[5px] after:bg-white after:rounded-b-[15px]'
                                        : 'border-transparent hover:border-gray-300 hover:rounded-t-[15px] hover:bg-white'
                                    }
                     `}
                            >
                                {category.ad}
                            </Link>

                            {index !== categories.length - 1 && (
                                <div className="h-6 w-[1px] bg-gray-300 mx-[-5px] relative z-10"></div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
            {hoveredId && (
                <div
                    className="absolute top-full left-0 w-full z-20" 
                    onMouseEnter={() => handleMouseEnter(hoveredId)}
                    onMouseLeave={handleMouseLeave}
                    style={{ top: '100%' }} 
                >
                    <CategoryDetail id={hoveredId} />
                </div>
            )}

        </div>
    );
}

export default CategoryForDesktop;
