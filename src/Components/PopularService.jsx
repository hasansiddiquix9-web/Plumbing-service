
import { FaPhone, } from "react-icons/fa";

const services = [
    {
        id: 1,
        image: "WaterTank3.jpg",
        service: "Water Tab Installation",

        discription: "We can install the water tab very quick (within half an hour)",
        charges: " 1000 RS",
    },
    {
        id: 2,

        image: "Bathroom2.jpg",
        service: "Full  Bathroom Installation  ",

        discription: "full bathroom fittings with best finishing ",
        charges: " 12000 RS",
    },
    {

        id: 3,
        image: "kitchen2.jpg",
        service: " Kitchen Installation",

        discription: "full kitchen fitting with best service & affordable price  ",
        charges: " 1000 RS",
    },
    {
        id: 4,
        image: "sewer.jpg",
        service: "Sewer installation & repair",

        discription: "fixing and repairing leakage of sewer line",
        charges: " 1000 RS",
    },
    {
        id: 5,
        image: "Leakage2.jpg",
        service: "Leakage fixing",

        discription: "Leakage fixing and repair ",
        charges: " 1000 RS",
    }










]


function PopularService() {

    return (
        <>

            <section className="bg-grey-100 py-12">
                <div className="  max-w-7xl mx-auto px-4 py-8  sm:px-6 lg:px-8">



                    {/* heading  */}
                    <div className="text-center mb-10">

                        <h2 className=" text-5xl ">
                            OUR POPULAR SERVICES



                        </h2>
                        <p className="text-grey-600 mt-2"> Quality plumbing service at affordable price </p>

                    </div>


                    {/* columns */}













                    {/* service column */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 ">

                        {services.map((services) => (
                            <div
                                key={services.id}

                                className="bg-white rounded-xl shadow-md overflow-hidden hover:xl transition duration-300">
                                <img
                                    src={services.image}

                                    className=" w-full h-52 object-cover "
                                />
                                <div className="p-5">
                                    <h3 className="text-xl-font-semibold text-bold">{services.service}</h3>
                                    <p className="text-grey-600 text-sm mt-2">{services.discription}</p>
                                    <div className="flex justify-between item-center mt-5 "><span className="text-blue-600 font-bold text-lg"> {services.charges} </span>
                                        <button className="bg-blue-600 text-white px-4 py-2 rounded lg hover:bg-blue-700 transition ">

                                            <a

                                                href="tel:+919557473284"
                                                target="_blank"


                                            >

                                                <FaPhone />



                                            </a>


                                            Book Now</button>





                                    </div>

                                </div>


                            </div>



                        ))}
                    </div>
                </div >
            </section>




























        </>








    );







}
export default PopularService;