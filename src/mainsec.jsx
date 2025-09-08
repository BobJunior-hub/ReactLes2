import Main_pic from "./assets/img/Main_pic.png";


const Mainsec = () =>{
    return <div className="flex items-center h-screen px-8">
        <div className="w-1/2 space-y-6">
            <h3  className="text-3xl font-semibold">Продвижение во всех соцсетях за пару кликов</h3>
            <p className="text-black">Получайте подписчиков, лайки, репосты, просмотры,
             прослушивания и любую другую активность на свои профили
             в социальных сетях по самым низким ценами на рынке и в самые
              быстрые сроки!</p>
              <button className="bg-blue-500 text-white gap-10 px-4 py-2 rounder-hover:bg-blue-600 transition">Начать продвижение</button>
        </div>
        <div className="w-1/2 flex justify-center">
            <img src={Main_pic} alt="" className="max-h-full object-contain" />
        </div>
    </div>
    
};

export default Mainsec;