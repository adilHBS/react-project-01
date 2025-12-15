import Logo from '../src/assets/react.svg'
function Header() {
    return (
        <header className="header flex justify-between p-4 bg-blue-500 text-white  text-center items-center">
           
            <img src={Logo} alt="" />
            <nav className="">
                <ul className="flex gap-4 ">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
            <button className="bg-amber-300 p-4 text-white w-lg text-3xl rounded-full"> login</button>
        </header>
    );
}
export default Header;