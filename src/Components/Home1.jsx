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





        <section className="  max-w-7xl  mx-auto px-6 py-12">
            {/* this is wright div */}
            <div className="  bg-white rounded-xl shadow-md overflow-hidden hover:xl transition duration-300">
                <img
                    src={WorkStyle.imageUrl}

                    // width={WorkStyle.imagesize}
                    // height={WorkStyle.imagelength}
                    alt="work style "
                    className=" w-full rounded-2xl shadow-lg object-cover h-[350px]"
                />




            </div >
            <div className="space-y-6">
                <div

                    className="flex items-center gap-3  bg-white shadow-lg rounded-xl p-5 mt-6 ">

                    <FaMapMarkedAlt className="text-red-600 text-3xl" />
                    <div>
                        <p className="font-bold text-lg">Our service Area </p>
                        <p className="text-gray-600"> Dehradun</p>
                    </div>



                </div>

                {/* this is middle div  */}
                <h1 className="text-5xl md:text-6xl font-extrabold text-blue-700"> PLUMBER </h1>
                <h1 className="text-5xl md:text-6xl font-extrabold text-blue-700"> SERVICE  </h1>
                <p className="text-lg  text-gray-600 font-extrabold text-blue-700"> FAST RELIABLE AND  AFFORDABLE </p>
                <div className="space-y-6"></div>
                <div className=" bg-blue-600 text-white rounded-2xl p-6 text-center shadow-xl mt-8 ">


                    <h2 className=" text-5xl font-bold">
                        24x7


                    </h2>
                    <p className="text-lg mt-2">Emergency service</p>

                </div>



                <a




                    href="tel:+919557473284"
                    target="_blank"
                    className="flex item-center justify-center gap-4 bg-green-600 hover:bg-green-700 text-white rounded-xl py-4 px-6 transition duration-300 shadow-lg " >

                    <FaPhone className=" text-3xl " />
                    <div>

                        <h3 className=" font-bold">
                            Call us
                        </h3>
                        <p className="text-sm ">  Tap to call instantly </p>
                    </div>
                    <br />

                </a>










            </div >

        </section>






    )
}
export default Home1;