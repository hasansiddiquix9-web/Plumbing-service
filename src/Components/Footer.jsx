
import { FaWhatsapp, FaPhone, FaTelegram } from "react-icons/fa";

const Secure = {
    image: "secure.jpg",
    Name: " secure image ",
    imagesize: "90"




};

function Footer() {
    return (

        <>
            <footer>
                <div className="  flex max-w-7xl mx-auto bg-[#00509d] text-white shadow-lg px-5 py-6 flex flex-col md:flex-row items-center justify-between gap-6 ">
                    <div className="flex item-center gap-4">
                        <img
                            src={Secure.image}
                            alt={Secure.Name}
                            className="w-16 h-16 rounded-full object-cover"
                        />
                    </div>
                    <h2 className="text-xl font-bold ">
                        100% SAFE & SECURE
                    </h2>
                    <p className="text-sm text-grey-200 mt-2 leading-5">
                        Your data and privacy is our first  priority<br />
                        we insure a  100%  safe and secure experience
                    </p>



                    {/* <div className="flex-gap-5"></div>
                    <a
                        href="https://wa.me/+919557473284"
                        target="_blank"

                        className=" item-center gap-4 mb-">

                        <FaWhatsapp className="text-4xl  text-green-500 " />



                    </a>

                    <a

                        href="tel:+919557473284"
                        target="_blank"
                        className="hover:scale-110 transition " >

                        <FaPhone className="text-4xl text-blue-400" />

                        <br />

                    </a>



                    <a
                        href="https://t.me/username"
                        target="_blanks"
                        className="hover:scale-110 transition ">

                        <FaTelegram className="text-4xl text-sky-400" />



                    </a>



 */}


                </div>



            </footer>












        </>





    )






}


export default Footer; 5