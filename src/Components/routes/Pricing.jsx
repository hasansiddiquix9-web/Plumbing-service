import { FaPhone, FaRupeeSign, FaArrowRight, } from "react-icons/fa";

const priceData = [
    {
        service: "pipe Repair",
        desc: "fixing damaged pipes,leakage problems and replacement of old pipes",
        price: "999"
    },
    {
        service: "tank installation ",
        desc: "fixing damaged pipes,leakage problems and replacement of old pipes",
        price: "1500"
    },

    {
        service: " full washroom & bathroom renovation  ",
        desc: "professional installation & fixtures ",
        price: "15000"
    },

    {
        service: "Leak Detection & Repair",
        desc: " find and fix water leaks with precision ",
        price: "1000"
    },

    {
        service: "Drain Cleaning",
        desc: "clear clogged drain quickly and efficiently",
        price: "499"
    },

    {
        service: "sewer line repair ",
        desc: "Repair damaged and blocked sewer line ",
        price: "499"
    },




];


function Pricing() {



    return (

        <div className="bg-grey-100 min-h-screen py-14 px-6">

            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-blue-500">
                    Service Pricing
                </h1>
                <p className="text-grey-600 mt-3">
                    Affordable plumbing service with transparent pricing
                </p>

            </div>
            <div className="max-w-6xl mx-auto grid md:grid:cols-3
                gap-7">
                {priceData.map((item, index) => (


                    <div
                        key={index}
                        className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition "
                    >

                        <h2 className="text-xl font-bold text-gray-800 ">
                            {item.service}
                        </h2>
                        <p className=" text-gray-600  mt-3 text-sm">
                            {item.desc}
                        </p>
                        <div className="flex item-center gap-2 text-blue-600 text-3xl font-bold mt-5 ">


                            <FaRupeeSign />
                            {item.price}
                        </div>


                        <a

                            href="tel:+919557473284"
                            target="_blank"
                            className="mt-6 flex item-center gap-2 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">

                            <FaPhone className="mt-1" />
                            <p className="text-white "> Call Us</p>

                            <br />

                        </a>

                    </div>
                ))
                }

            </div>




        </div>




    )
}




export default Pricing;