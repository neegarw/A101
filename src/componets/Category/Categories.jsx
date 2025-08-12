import { useState } from "react";
import { getAllProdbyCategories } from "../../services/api";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { Link } from "react-router-dom";

function Categories() {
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

    const [activeCategory, setActiveCategory] = useState(null);
    const [data, setData] = useState({});
    const [loading, setLoading] = useState(false);

    const handleCategoryClick = (id) => {
        if (activeCategory === id) {
            setActiveCategory(null);
        } else {
            setActiveCategory(id);

            if (!data[id]) {
                setLoading(true);
                getAllProdbyCategories(id)
                    .then(res => {
                        setData(prevData => ({
                            ...prevData,
                            [id]: res.data
                        }));
                    })
                    .finally(() => setLoading(false));
            }
        }
    };

    return (
        <div className="relative hidden lg:inline-block py-2 max-w-[230px] w-full px-2">
            <div className="text-[18px] mb-7 mt-2"> Kategoriler</div>
            {categories.map(item => (
                <div key={item.id} className="">
                    <Link
                        to={`/filter/${item.id}`}
                        onClick={() => handleCategoryClick(item.id)}
                        className="cursor-pointer text-[14px] my-2 flex justify-between items-center"
                    >
                        {item.ad}
                        <span>{activeCategory === item.id ? <MdKeyboardArrowUp /> : <MdKeyboardArrowDown />}</span>
                    </Link>

                    {activeCategory === item.id && (
                        <div className="mt-2 space-y-1">
                            {data[item.id]?.subcategory?.length > 0 && (
                                data[item.id].subcategory.map(sub => (
                                    <Link
                                        to={`/subfilter/${sub.id}`} // Burada başına / əlavə et
                                        key={sub.id} className="pl-4 text-[14px] my-1 block">
                                        {sub.name}
                                    </Link>
                                ))
                            )}
                        </div>
                    )}
                </div>
            ))}

            {loading && (
                <div
                    className="fixed inset-0 flex items-center justify-center z-20000"
                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.6)' }}
                >
                    <div className="bg-white p-4 rounded-lg flex items-center space-x-2">
                        <div id="wifi-loader">
                            <svg className="circle-outer" viewBox="0 0 86 86">
                                <circle className="back" cx="43" cy="43" r="40"></circle>
                                <circle className="front" cx="43" cy="43" r="40"></circle>
                                <circle className="new" cx="43" cy="43" r="40"></circle>
                            </svg>
                            <svg className="circle-middle" viewBox="0 0 60 60">
                                <circle className="back" cx="30" cy="30" r="27"></circle>
                                <circle className="front" cx="30" cy="30" r="27"></circle>
                            </svg>
                            <svg className="circle-inner" viewBox="0 0 34 34">
                                <circle className="back" cx="17" cy="17" r="14"></circle>
                                <circle className="front" cx="17" cy="17" r="14"></circle>
                            </svg>
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default Categories;
