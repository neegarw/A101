import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const stories = [
  { id: 1, name: "Cep Telefonu", img: "https://cdn.stories.personaclick.com/131f6128-bba1-41d0-84ce-075949e05f64.jpg" },
  { id: 31, name: "Beyaz Eşya", img: "https://cdn.stories.personaclick.com/6d4a7923-d552-4cd4-a30e-8bd699d933a4.jpg" },
  { id: 44, name: "Bilgisayar & Tablet", img: "https://cdn.stories.personaclick.com/e7b458be-327f-4711-aba7-50a3bcf7e886.jpg" },
  { id: 13, name: "Oyun Konsolu", img: "https://cdn.stories.personaclick.com/52b11a1b-3929-481b-80cf-0b1f3708d95d.jpg" },
  { id: 56, name: "Ayakkabı", img: "https://cdn.stories.personaclick.com/b232779d-abec-4727-af7c-dc83affa55e5.jpg" },
  { id: 23, name: "Klima", img: "https://cdn.stories.personaclick.com/940e48b0-e946-429e-9e15-ae047dc38805.jpg" },
  { id: 88, name: "Parfüm", img: "https://cdn.stories.personaclick.com/4b53f1ed-45ec-4dbe-97cc-8443327114b2.jpg" },
  { id: 66, name: "Çanta", img: "https://cdn.stories.personaclick.com/bffaefe5-28db-4186-86eb-997fe0993325.jpg" },
  { id: 19, name: "Saat", img: "https://cdn.stories.personaclick.com/bbd8efe4-aacf-4dd7-8082-52cf55553e4e.jpg" },
  { id: 29, name: "Termos", img: "https://cdn.stories.personaclick.com/34492c3c-f15f-462d-ac17-a9f14af7256d.jpg" },
  { id: 110, name: "Tencere & Tava", img: "https://cdn.stories.personaclick.com/004e3ed2-4a08-4162-b7fa-5557482457cb.jpg" },
  { id: 81, name: "Mobilya", img: "https://cdn.stories.personaclick.com/1dbc18c7-2b65-40f5-a1a7-8860ff748961.jpg" },
  { id: 70, name: "Bebek Araç & Gereçleri", img: "https://cdn.stories.personaclick.com/d8114167-2bb4-473e-bc97-5481e1244c54.jpg" },
  { id: 49, name: "Terlik", img: "https://cdn.stories.personaclick.com/671b1566-50fd-4448-aa43-51f4bbb27c57.jpg" },
  { id: 61, name: "Bisiklet", img: "https://cdn.stories.personaclick.com/32e32ea6-89cd-43c3-897b-e802e8bfce12.jpg" },
];

const StorySlider = () => {
  const [currentStory, setCurrentStory] = useState(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (currentStory !== null) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            goToNextStory();
            return 0;
          }
          return prev + 2;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [currentStory]);

  const openStory = (index) => {
    setCurrentStory(index);
    setProgress(0);
  };

  const closeStory = () => {
    setCurrentStory(null);
    setProgress(0);
  };

  const goToNextStory = () => {
    if (currentStory < stories.length - 1) {
      setCurrentStory(currentStory + 1);
      setProgress(0);
    } else {
      closeStory();
    }
  };

  const goToPrevStory = () => {
    if (currentStory > 0) {
      setCurrentStory(currentStory - 1);
      setProgress(0);
    }
  };

  if (currentStory === null) {
    return (
      <div className="container py-4 px-2 mx-auto overflow-x-auto scrollbar-hide">
        <div className="flex gap-3 sm:gap-7.5 w-max">
          {stories.map((story, index) => (
            <div
              key={story.id}
              onClick={() => openStory(index)}
              className="cursor-pointer flex flex-col items-center"
            >
              <div className="border-4 rounded-full border-[#0076D3]">
                <img
                  src={story.img}
                  alt="Story preview"
                  className="w-20 h-20 rounded-full p-1 object-cover object-[0%_80%]"
                />
              </div>
              <span className="text-[12px] w-[80px] text-center">{story.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div
      className="fixed inset-0 z-[100000] h-[100vh] flex flex-col items-center justify-center"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.8)" }}
      onClick={closeStory}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex items-center gap-4">
        {currentStory > 0 ? (
          <img
            src={stories[currentStory - 1].img}
            alt="Previous story"
            onClick={goToPrevStory}
            className="w-[190px] h-[325px] rounded-lg cursor-pointer object-cover border-2 brightness-75 transition hidden md:block"
            title="Əvvəlki Story"
          />
        ) : (
          <div className="w-[190px] h-[325px] rounded-lg opacity-0 hidden md:block" />
        )}
        <div className="relative w-[375px] h-[670px] rounded-xl shadow-2xl overflow-hidden">
          <div className="absolute top-[20px] left-0 w-full flex justify-center z-10">
            <div className="h-1 w-[95%] bg-gray-700 rounded-[5px]">
              <div
                className="h-full bg-white transition-all duration-100 rounded-[5px]"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className="absolute inset-0 flex md:hidden">
            <div onClick={goToPrevStory} className="w-1/2 h-full" />
            <div onClick={goToNextStory} className="w-1/2 h-full" />
          </div>
          <img
            src={stories[currentStory].img}
            alt="Current story"
            className="w-full h-full object-cover"
          />
          <Link
            to={`/filterPage/${stories[currentStory].id}`}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-[#3C82F6] text-white font-semibold py-2 w-[95%] rounded-[25px] z-10 text-center hover:bg-blue-700 active:scale-95 transition">
            ÜRÜNLERİ KEŞFET
          </Link>
        </div>
        {currentStory < stories.length - 1 ? (
          <img
            src={stories[currentStory + 1].img}
            alt="Next story"
            onClick={(e) => {
              e.stopPropagation()
              openStory(currentStory + 1)
            }
            }
            className="w-[190px] h-[325px] rounded-lg cursor-pointer object-cover brightness-75 transition hidden md:block"
            title="Sonrakı Story"
          />
        ) : (
          <div className="w-[190px] h-[325px] rounded-lg opacity-0 hidden md:block" />
        )}
        <button
          onClick={closeStory}
          className="absolute top-4 right-4 text-white text-3xl font-bold z-[99999999]"
          title="Bağla"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default StorySlider;
