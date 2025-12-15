import Mobile from "../src/assets/mobile.avif";
import Mobile2 from "../src/assets/mobile-2.jfif";

function Main() {
  return (
    <main className="main-content text-center p-8 bg-blue-400 text-white flex flex-col items-center h-full">
      <h1 className="text-7xl p-6 m-3"> Welcome to My Website</h1>
      <div className="image-section flex justify-center hover:scale-105 transition-transform duration-300  mb-10 ">
        <img src={Mobile2} alt="" />
      </div>
      <p>This is where the main content goes.</p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. <br />
       Voluptas nihil illum hic adipisci architecto atque quidem distinctio? <br />
        Officiis, voluptate minus blanditiis ut deserunt ab animi vitae, voluptates assumenda dignissimos accusantium?</p>
        <div className="image-container flex justify-center space-x-4 mt-10 hover:scale-105 transition-transform duration-300 " >
          <img src={Mobile} alt="mobile image" className="w-96  mt-10 rounded-4xl "/>
          <img src={Mobile} alt="mobile image" className="w-96  mt-10 rounded-4xl "/>
          <img src={Mobile} alt="mobile image" className="w-96  mt-10 rounded-4xl "/>
        </div>
       <div className="button-group flex  p-4 m-4  pt-10 ">
        <button className="bg-gray-600 p-4 m-4 text-white w-lg rounded-3xl text-3xl" > Get Started</button>
        <button className="bg-gray-600 p-4 m-4 text-white w-lg rounded-3xl text-3xl"> Learn More</button>
        
       </div>
         
    </main>
  )
}
export default Main;