import Insta from "./assets/img/insta.png"
import Wk from "./assets/img/wk.png"
import Tiktok from "./assets/img/tiktok.png"
import Tele from "./assets/img/tel.png"
import You from "./assets/img/you.png"
import Fac from "./assets/img/face.png"
import Twitter from "./assets/img/twitter.png"
import Boy from "./assets/img/boy.png"
import Like from "./assets/img/like.png"
import Eyes from "./assets/img/eyes.png"
import Comment from "./assets/img/comment.png"
import Camera from "./assets/img/camera.png"
import Girl from "./assets/img/girl.png"
import Score from "./assets/img/natija.png"
import Cadr from "./assets/img/kadir.png"
import Fire from "./assets/img/olov.png"




const Zakas = ()=>{

    return <div className="bg-blue">
        <h2 className="text-white mb-10">Быстрый заказ</h2>
      <div className=" bg-white text-black mb-10 h-16 flex items-center justify-between">
        <img src={Insta} alt="" className="h-8" /><h4>Instagram</h4>
        <img src={Wk} alt="" className="h-8" /> <h4>Wk</h4>
        <img src={Tiktok} alt="" className="h-8" /> <h4>Tik Tok</h4>
        <img src={Tele} alt="" className="h-8" /> <h4>Telegram</h4>
        <img src={You} alt="" className="h-8" /> <h4>You tobe</h4>
        <img src={Fac} alt="" className="h-8" /> <h4>Facebook</h4>
        <img src={Twitter} alt="" className="h-8" /> <h4>Twitter</h4>
      </div>


      <div className="bg-white text-black grid grid-cols-5 gap-5 p-4">
        <div className="flex flex-col intems-center">
            <img src={Boy} alt="" className="h-12 mb-2"/>
            <span>Подписчики</span>
        </div>
        <div className="flex flex-col intems-center">
            <img src={Like} alt="" className="h-12 mb-2"/>
            <span>Лайки</span>
        </div>
        <div className="flex flex-col intems-center">
            <img src={Eyes} alt="" className="h-12 mb-2"/>
            <span>Просмотры</span>
        </div>
        <div className="flex flex-col intems-center">
            <img src={Comment} alt=""className="h-12 mb-2"/>
            <span>Комментарии</span>
        </div>
        <div className="flex flex-col intems-center">
            <img src={Camera} alt="" className="h-12 mb-2"/>
            <span>Просмотры </span>
        </div>
        <div className="flex flex-col intems-center">
            <img src={Girl} alt="" className="h-12 mb-2"/>
            <span>Зрители в прямойэфир</span>
        </div>
        <div className="flex flex-col intems-center">
            <img src={Score} alt="" className="h-12 mb-2"/>
            <span>Статистика</span>
        </div>
        <div className="flex flex-col intems-center">
            <img src={Cadr} alt="" className="h-12 mb-2"/>
            <span>IGTV</span>
        </div>
        <div className="flex flex-col intems-center">
            <img src={Fire} alt="" className="h-12 mb-2"/>
            <span>Reels</span>
        </div>

      </div>
    </div>
};

export default Zakas;