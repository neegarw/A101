import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';
import { Link } from "react-router-dom";
import { getAllProdbyCategories } from "../../../services/api";
import { IoIosArrowForward } from "react-icons/io";

function CategoryForMobile() {
  const categoryImages = [
    { id: '2', img: "https://api.a101kapida.com/dbmk89vnr/CALL/Image/get/j-4GhgugfQ_1024x1024.png", name: 'Elektronik' },
    { id: '15', img: "https://api.a101kapida.com/dbmk89vnr/CALL/Image/get/oZ4CLG763L_1024x1024.png", name: 'Ev & Yaşam' },
    { id: '21', img: "https://api.a101kapida.com/dbmk89vnr/CALL/Image/get/K7Dojvagto_1024x1024.png", name: 'Giyim & Aksesuar' },
    { id: '36', img: "https://api.a101kapida.com/dbmk89vnr/CALL/Image/get/NY0jC-lxUV_1024x1024.png", name: 'Oto & Bahçe & Yapı' },
    { id: '41', img: "https://api.a101kapida.com/dbmk89vnr/CALL/Image/get/HypCfDo2sq_1024x1024.png", name: 'Anne & Bebek & Oyuncak' },
    { id: '60', img: "https://api.a101kapida.com/dbmk89vnr/CALL/Image/get/lgXbpkYp1d_1024x1024.png", name: 'Kozmetik & Kişisel bakım' },
    { id: '75', img: "https://api.a101kapida.com/dbmk89vnr/CALL/Image/get/aLjegjIe3Q_1024x1024.png", name: 'Kitap & Kırtasiye' },
    { id: '81', img: "https://api.a101kapida.com/dbmk89vnr/CALL/Image/get/BRNpLVW214_1024x1024.png", name: 'Market' }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef(null);
  const itemRefs = useRef([]);
  const [data, setData] = useState([]);
  const [response, setResponse] = useState([]);

  const handleClick = (index, categoryId) => {
    setActiveIndex(index);
    loadCategoryData(categoryId);

    if (scrollContainerRef.current && itemRefs.current[index]) {
      const containerTop = scrollContainerRef.current.getBoundingClientRect().top;
      const itemTop = itemRefs.current[index].getBoundingClientRect().top;
      const currentScroll = scrollContainerRef.current.scrollTop;
      const newScrollTop = currentScroll + (itemTop - containerTop);

      scrollContainerRef.current.scrollTo({
        top: newScrollTop,
        behavior: "smooth",
      });
    }
  };

  const loadCategoryData = async (categoryId) => {
    try {
      const res = await getAllProdbyCategories(categoryId);
      setData(res.data.img || []);
      setResponse(res.data.subcategory || []);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadCategoryData(categoryImages[0].id);
  }, []);

  return (
    <div className="flex w-full lg:hidden border-t border-1 border-gray-200">
      <div
        className="min-w-[100px] w-[20%] h-[80vh] p-1 pb-6 my-1 flex flex-col overflow-y-scroll"
        ref={scrollContainerRef}
      >
        {categoryImages.map((item, index) => (
          <div
            key={item.id}
            className="cursor-pointer"
            onClick={() => handleClick(index, item.id)}
            ref={(el) => (itemRefs.current[index] = el)}
          >
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
              <img
                className="w-full h-full object-cover"
                src={item.img}
                alt={`Category ${item.name}`}
              />
              {activeIndex !== index && (
                <div
                  className="absolute inset-0 bg-white rounded-2xl transition-opacity"
                  style={{ opacity: 0.5 }}
                ></div>
              )}
            </div>
            <p className="text-center text-sm mt-2">{item.name}</p>
          </div>
        ))}
      </div>
      <div className="p-4 w-[75%] h-[80vh] overflow-x-hidden overflow-y-scroll">
        <Swiper pagination={true} modules={[Pagination]} className="myCategory w-full h-[10vh] sm:h-[30vh] md:h-[50vh] rounded-2xl">
          {
            data?.map((item, idx) => (
              <SwiperSlide key={idx}>
                <div className="w-full h-full flex items-center justify-center rounded-2xl">
                  <img className="h-full w-full object-cover rounded-2xl" src={item} alt={`Product ${idx + 1}`} />
                </div>
              </SwiperSlide>
            ))
          }
        </Swiper>
        <div className="flex flex-col text-[13px] sm:text-[16px]">
          <Link to={`/filter/${categoryImages[activeIndex].id}`} className="border-b-1 border-gray-200 py-5 flex items-center justify-between">
            <span>Tümünü gör</span>
            <span><IoIosArrowForward /></span>
          </Link>

          <div className="flex flex-col text-[13px] sm:text-[16px]">
            {
              response?.map((item, i) => (
                <Link key={i} to={`/subfilter/${item.id}`} className="border-b-1 border-gray-200 py-5 flex items-center justify-between">
                  <span>{item?.name || item.name}</span>
                  <span><IoIosArrowForward /></span>
                </Link>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}

export default CategoryForMobile;
