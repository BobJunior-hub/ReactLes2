import Discount_pic from "./assets/img/discount_pic.png"

const Discount = () =>{
    return <div className=" bg-blue rounded-md flex items-center h-screen px-8">
        <div className="w-1/2 space-y-6">
            <h3  className="text-3xl font-semibold">Скидки до 50% в нашем телеграм-канале</h3>
            <p className="text-black">Раздаем промокоды в Telegram каждую неделю</p>
              <button className="bg-blue-500 text-white gap-10 px-4 py-2 rounder-hover:bg-blue-600 transition">Получить промокод</button>
        </div>
        <div className="w-1/2 flex justify-center">
            <img src={Discount_pic} alt="" className="max-h-full object-contain" />
        </div>
    </div>
    
};

export default Discount;