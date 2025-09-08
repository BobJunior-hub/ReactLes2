import Logo from "./assets/img/logo.png";

const Navbar = () =>{
    return <nav className ="flex items-center justify-between bg-grey-100 p-4">
         <img src={Logo} alt="" className="h-8" />

        <div className="flex space-x-4">
          <a href="#">Услуги</a>
          <a href="#">Преимущества</a>
          <a href="#">Отзывы</a>
          <a href="#">Войти</a>
        </div>

        <button className="bg-blue-500 text-white gap-10 px-4 py-2 rounder-hover:bg-blue-600 transition">Быстрый заказ</button>
      </nav>
};

export default Navbar