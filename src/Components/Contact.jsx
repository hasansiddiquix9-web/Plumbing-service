import { FaWhatsapp, FaPhone, FaTelegram, FaChevronRight } from "react-icons/fa";



const Contact = () => {


    return (



        <>
            <section className="max-w-5xl mx-auto px-4 sm-px-6 lg:px-8 py-12 gap-3">
                <div className=" bg-white border rounded-2xl shadow-lg p-6 md:p-10 ">
                    <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">CONTACT US </h2>

                    <a
                        href="https://wa.me/+919557473284"
                        target="_blank"
                        rel="norferrer "

                        className=" mt-10 gap-8 flex items-center justify-between border rounded-xl p-5 hover:bg-green-50 hover:shadow-md transition md-5 ">
                        <div className=" mt-3 flex item-center gap-5 ">

                            <FaWhatsapp className="text-5xl text-green-500" />
                            <br />
                            <div>

                                <h3 className="text-xl font-bold ">
                                    Whatsapp
                                </h3>
                                <p className="text-grey-600"> Chat with us <br /> on Whatsapp</p>
                            </div>
                        </div>
                        <FaChevronRight className="text-grey-400" />
                    </a>

                    <a

                        href="tel:+919557473284"

                        className=" mt-10 gap-8 flex items-center justify-between border rounded-xl p-5 hover:bg-green-50 hover:shadow-md transition md-5 " >
                        <div className="flex item-center gap-5">
                            <FaPhone className=" text-5xl text-green-500" />
                            <div>

                                <h3 className="text-xl font-bold">
                                    Call us
                                </h3>
                                <p className="text-grey-600">  tap to call</p>
                            </div>
                        </div>
                        <br />
                        <FaChevronRight className="text-grey-400" />
                    </a>



                    <a
                        href="https://t.me/username"
                        target="_blank"
                        rel="noreferrer"
                        className=" mt-10 gap-8 flex items-center justify-between border rounded-xl p-5 hover:bg-green-50 hover:shadow-md transition md-5">
                        <div className="flex item-center gap-5">
                            <FaTelegram className=" text-5xl text-green-500" />
                            <div>
                                <h3 className="text-2xl md:text-2xl font-bold">Telegram</h3>
                                <p className="text-sm">message us <br /> on Telegram</p>
                            </div>
                        </div>

                        <FaChevronRight className="text-grey-400" />
                    </a >



                </div >





            </section>




        </>












        // <>
        //     <section className=" w-full  mx-auto px-4 sm-px-6 lg:px-8 py-12 gap-3">
        //         <div className=" bg-white border rounded-2xl shadow-lg p-6 md:p-10 ">
        //             <h2 className="text-3xl font-bold text-center text-blue-900 mb-10">CONTACT US </h2>

        //             <a
        //                 href="https://wa.me/+919557473284"
        //                 target="_blank"
        //                 rel="norferrer "

        //                 className=" mt-10 gap-8 flex items-center justify-between border rounded-xl p-5 hover:bg-green-50 hover:shadow-md transition md-5 ">
        //                 <div className=" mt-3 flex item-center gap-5 ">

        //                     <FaWhatsapp className="text-5xl text-green-500" />
        //                     <br />
        //                     <div>

        //                         <h3 className="text-xl font-bold ">
        //                             Whatsapp
        //                         </h3>
        //                         <p className="text-grey-600"> Chat with us <br /> on Whatsapp</p>
        //                     </div>
        //                 </div>
        //                 <FaChevronRight className="text-grey-400" />
        //             </a>

        //             <a

        //                 href="tel:+919557473284"
        //                 target="_blank"

        //                 className=" mt-10 gap-8 flex items-center justify-between border rounded-xl p-5 hover:bg-green-50 hover:shadow-md transition md-5 " >
        //                 <div className="flex item-center gap-5">
        //                     <FaPhone className=" text-5xl text-green-500" />
        //                     <div>

        //                         <h3 className="text-xl font-bold">
        //                             Call us
        //                         </h3>
        //                         <p className="text-grey-600">  tap to call</p>
        //                     </div>
        //                 </div>
        //                 <br />
        //                 <FaChevronRight className="text-grey-400" />
        //             </a>



        //             <a
        //                 href="https://t.me/username"

        //                 className=" mt-10 gap-8 flex items-center justify-between border rounded-xl p-5 hover:bg-green-50 hover:shadow-md transition md-5">
        //                 <div className="flex item-center gap-5">
        //                     <FaTelegram className=" text-5xl text-green-500" />
        //                     <div>
        //                         <h3 className="text-2xl md:text-2xl font-bold">Telegram</h3>
        //                         <p className="text-sm">message us <br /> on Telegram</p>
        //                     </div>
        //                 </div>

        //                 <FaChevronRight className="text-grey-400" />
        //             </a >



        //         </div >





        //     </section>




        // </>





    )





}
export default Contact;