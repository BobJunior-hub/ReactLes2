import Client_pic from "./assets/img/client.png";

const Client =()=>{

    return <div>
  
          <h3 className="text-center">Отзывы клиентов</h3>

       <div className="max-w-6xl mx-auto  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 p-8 bg-gray-50">
        <div className="bg-white p-6 rounded-md shadow-md">
            <div className="flex items-start space-x-4">
                <img src={Client_pic} alt="" className="w-16 h-16 rounded-full object-cover"/>
            </div>
            <div>
                <h3 className="font-semibold text-lg">Александр</h3>
                 <p className="mt-2 text-gray-700 max -w-xs">SMMFLOW помог мне продвинуть канал на YouTube. Заказывал подписчиков и лайки, все прошло быстро и качественно, всем рекомендую!</p>
          </div>
          </div>
       <div className="bg-white p-6 rounded-md shadow-md">
            <div className="flex items-start space-x-4">
                <img src={Client_pic} alt="" className="w-16 h-16 rounded-full object-cover"/>
            </div>
            <div>
                <h3 className="font-semibold text-lg">Александр</h3>
                 <p className="mt-2 text-gray-700 max -w-xs">SMMFLOW помог мне продвинуть канал на YouTube. Заказывал подписчиков и лайки, все прошло быстро и качественно, всем рекомендую!</p>
          </div>
          </div>
       <div className="bg-white p-6 rounded-md shadow-md">
            <div className="flex items-start space-x-4">
                <img src={Client_pic} alt="" className="w-16 h-16 rounded-full object-cover"/>
            </div>
            <div>
                <h3 className="font-semibold text-lg">Александр</h3>
                 <p className="mt-2 text-gray-700 max -w-xs">SMMFLOW помог мне продвинуть канал на YouTube. Заказывал подписчиков и лайки, все прошло быстро и качественно, всем рекомендую!</p>
          </div>
        </div>
     </div>

 </div>
}

export default Client;