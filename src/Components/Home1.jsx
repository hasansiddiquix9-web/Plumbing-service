import { FaMapMarkedAlt, FaPhone, } from "react-icons/fa";
// const watertab = {

//     name: "water Tab",
//     imageUrl: "watertab.jpg",
//     imagesize: "300",

// };
const WorkStyle = {

    name: "Work Style",
    imageUrl: "WorkStyle.jpg",
    imagesize: "400",
    imagelength: "400"
};



function Home1() {


    return (





        <div className="  mt-10 grid grid-cols-1 sm:grid-cols-10 lg:grid-cols-3 gap-1 ">
            {/* this is wright div */}
            <div className="  bg-white rounded-xl shadow-md overflow-hidden hover:xl transition duration-300">
                <img
                    src={WorkStyle.imageUrl}

                    // width={WorkStyle.imagesize}
                    // height={WorkStyle.imagelength}
                    alt="work style "
                    className=" md:w-1/2 w-full h-full object-cover  block scale-y-120 origin-top  scale-x-150 origin- flex flex-col md:flex-row "
                />




            </div >

            <div
                className="flex item-center gap-2 text-blue-900 text-2xl">
                <FaMapMarkedAlt className="text-red-700 text-4xl" />
                <span> Location :- Bhramanwala niranjanpur dehradun </span>


            </div>

            {/* this is middle div  */}
            <div className=" grid grid-cols-1 sm:grid-cols-10 lg:grid-cols-3 gap-10  " >
                <span className=" text-center font-bold text-blue-600  mb-6 text-6xl  " >PLUMBER SERVICES </span>

                <span className="  text-center font-bold text-blue-900 mb-6 ">  </span>


                <span className="  text-center text-6xl font-bold  text-blue-600   mb-6     ">24x7 <br /></span>



            </div  >

            <a

                href="tel:+919557473284"
                target="_blank"
                className=" flex item-center gap-4 bg-blue-600 rounded-xl p-5 hover-bg-blue-600 transition-all w-full " >

                <FaPhone className="  text-4xl md:text-5xl text-white flex-shrink-0" />
                <div>

                    <h3 className=" text-xl md:text-2xl font-bold text-white">
                        Call us
                    </h3>
                    <p className="text-sm md:text-base text-white ">  tap to call</p>
                </div>
                <br />

            </a>












        </div >






    )
}
export default Home1;