import { useEffect, useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router-dom";
import { getAllProdbyCategories } from "../../../services/api";

function CategoryDetail({ id }) {
    const [category, setCategory] = useState(null);
    
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const res = await getAllProdbyCategories(id);
                setCategory(res.data)
            } catch (err) {
                console.error(err);
            }
        };

        fetchCategory();
    }, [id]);

    if (!category) return <div className="container mx-auto bg-white shadow-md border border-gray-100 rounded-[23px] p-4"></div>;

    return (
        <div className="container relative mx-auto bg-white shadow-md border border-gray-100 rounded-[23px] p-4">
            <div className="flex justify-between">
                <div className="w-[25%] pr-4">
                    {category.subcategory.map((sub, index) => (
                        <div
                            key={index}
                            className={`cursor-pointer flex justify-between items-center my-2 px-2 py-1 rounded transition`}
                        >
                            <Link to={`/subfilter/${sub.id}`} className="text-sm hover:text-blue-600">{sub.name}</Link>
                            <IoIosArrowForward />
                        </div>
                    ))}
                </div>
                <div className="w-[1px] bg-gray-300 mx-4"></div>
                <div className="w-[20%] flex flex-col items-start">
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {category.img.slice(0, 4).map((url, index) => (
                        <div className="" key={index}>
                            <img
                                src={url}
                                alt={`sekil ${index + 1}`}
                                className="w-[300px] rounded-[20px] h-[150px] object-cover"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default CategoryDetail;
