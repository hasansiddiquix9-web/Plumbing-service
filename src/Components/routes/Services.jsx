import { FaPhone, } from "react-icons/fa";
import { FaTools, FaWrench, FaWater, FaBath } from "react-icons/fa";


const service = [

    {
        tite: "bathroom fittig",
        image: "Bathroom.jpg",
        icons: FaBath,



    },
    {
        tite: "Pipe Fitting",
        image: "pipefitting.jpg",
        icons: FaTools,



    },
    {
        tite: "chamber  fittig",
        image: "Chamber.jpg",
        icons: FaTools,



    },
    {
        tite: "Water Tank installation ",
        image: "WaterTank2.jpg",
        icons: FaWrench,



    },
    {
        tite: "Seat fitting and Installation  ",
        image: "service.jpg",
        icons: FaTools,



    },
    {

        image: "WaterTank3.jpg",
        tite: " Full Water Tab Installation",


    },
    {


        image: "Bathroom2.jpg",
        tite: "Full  Bathroom Installation  ",


    },
    {


        image: "kitchen2.jpg",
        tite: "  Full Kitchen Installation",


    },
    {

        image: "sewer.jpg",
        tite: "Sewer installation & repair",

    },
    {

        image: "Leakage2.jpg",
        tite: "Leakage fixing",


    }




];
const icons = [FaTools, FaWrench, FaWater, FaBath];

function Services() {

    return (
        <>


            <div className="min-h-screen bg-blue-100 py-12 px-6">
                {/* Heading */}
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-bold text-blue-700">
                        Our Plumbing Services
                    </h1>
                    <p className="text-grey-600 mt-10">
                        Professional plumbing solution For home and commercial needs
                    </p>
                </div>

                {/* Services */}
                <div

                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto  ">

                    {service.map((service, index) => {
                        const Icon = service.icons;
                        return (

                            <div
                                key={index}
                                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 hover:translate-y-2"

                            >


                                <img
                                    src={service.image}
                                    alt={service.tite}
                                    className="w-full h-100 border-2  object-cover rounded-lg"
                                />
                                <div className="p-5 ">


                                    <div className="text-blue-600 text-2xl mb-4 ">

                                        <icon />
                                    </div>
                                    <h2 className="text-2xl font-bold text-grey-800">
                                        {service.tite}
                                    </h2>
                                    <p className="text-grey-600 mt-3 ">
                                        fast & reliable{service.tite.toLowerCase()} by good plumber
                                    </p>




















                                    <a

                                        href="tel:+919557473284"
                                        target="_blank"

                                        className="inline-flex items-center gap-2 mt-5 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition  " >

                                        <FaPhone />


                                        Book Now
                                    </a>









                                </div>
                            </div>

                        );
                    })}
                </div>



            </div >



        </>





    )





}
export default Services;