import { FaPhone, FaTint, FaShower, FaToilet, FaSink, FaTools, FaWrench, FaBath, } from "react-icons/fa";


const priceData = [
    {
        icon: FaTint,
        title: " Leak Repair",
        desc: "fixing damaged pipes,leakage problems and replacement of old pipes",
        price: "999"

    },
    {
        icon: FaToilet,
        title: "Pipe Repair",
        desc: "fixing damaged pipes,leakage problems and replacement of old pipes",
        price: "999"
    },
    {
        icon: FaSink,
        title: " Kitchen Full installation  ",
        desc: "professional installation & fixtures ",
        price: "15000"
    },

    {
        icon: FaShower,
        title: " Full washroom & bathroom renovation  ",
        desc: "professional installation & fixtures ",
        price: "15000"
    },
    {
        icon: FaToilet,
        title: " Full washroom & bathroom renovation  ",
        desc: "professional installation & fixtures ",
        price: "15000"
    },
    {
        icon: FaBath,
        title: " Toilet Blockage removal   ",
        desc: "Quick unclogging of blocked toilets and draining  ",
        price: "15000"
    },

    {
        icon: FaSink,
        title: " Full washroom & bathroom renovation  ",
        desc: "professional installation & fixtures ",
        price: "15000"
    },
    {
        icon: FaSink,
        title: "Sink installation  ",
        desc: "kitchen and bathroom sink fitting and repair  ",
        price: "15000"
    },
    {
        icon: FaTools,

        title: " Water moter repair   ",
        desc: "Water pump installation , maintanence , and repair service",
        price: "15000"
    },




    {
        icon: FaWrench,
        title: "Sewer line repair ",
        desc: "Repair damaged and blocked sewer line ",
        price: "499"
    },

    {
        icon: FaTools,
        title: "Tank installation ",
        desc: "fixing damaged pipes,leakage problems and replacement of old pipes",
        price: "1500"
    },
    {
        icon: FaTools,
        title: "RO Water purifier Installation ",
        desc: "Ro installation servicing, and maintanence.",
        price: "999"
    },
    {
        icon: FaTint,
        title: " Water pressure Solutions",
        desc: "Fixing low or high water pressure issues",
        price: "999"

    },
    {
        icon: FaTools,
        title: " Drain cleaning ",
        desc: "Pipe and sewer cleaning ",
        price: "999"

    },


];


function Pricing() {



    return (
        <>
            <section className="bg-gray-50 py-20">

                <div className="max-w-7xl mx-auto px-6 ">
                    <div className="text-center mb-14">

                        <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full font-medium text-sm">
                            Our Services
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold mt-4 text-gray-900">Complete Plumbing Solution </h2>
                        <p className="mt-6 text-gray-600 max-w-2xl  text-xl  font-bold mx-auto"> We provide professional plumbing service for homes,apartment and building with quality and affordable price </p>
                    </div>

                    <div className=" grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
                        {priceData.map((item, index) => {

                            const Icon = item.icon;



                            return (
                                <div
                                    key={index}
                                    className=" group bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                                >
                                    <div className=" w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center group-hover:bg-blue-600 transition duration-300">
                                        <Icon className=" text-3xl text-blue-600 " />
                                    </div>

                                    <h3 className="mt-6 text-xl font-bold text-gray-800">

                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-gray-600 text-sm leading-6 ">
                                        {item.desc}
                                    </p>
                                    <button className="mt-6 text-blue-600 font-semibold flex item-center gap-2 group-hover:gap-3 transition-all">
                                        <a

                                            href="tel:+919557473284"
                                            target="_blank"
                                            className="mt-6 flex item-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">

                                            <FaPhone className="mt-1" />
                                            <p className="text-white "> Call Us</p>

                                            <br />

                                        </a>


                                    </button>

                                </div>
                            );
                        }
                        )}
                    </div>
                </div>
            </section >






        </>


    );
};




export default Pricing;