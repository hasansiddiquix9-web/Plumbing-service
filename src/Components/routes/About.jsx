
const mainImage = {

    imgUrl: "About.jpg",
    alt: "main image",

}


function About() {

    return (
        <>
            <div className="min-h-screen bg-grey-100 p-5">
                <div className="max-w-6xl mx-auto bg-white rounded-xl overflow-hidden shadow">
                    {/* Title */
                        <h3 className="text-center bg-grey-200 text-[] font-bold text-sm py-2">Main Worker</h3>}
                    {/* Navbar */}
                    <nav className="bg-[] h-16 flex item-center justify-between px-6">
                        <div className="font-bold text-white">
                            PLUMBER

                            Services




                        </div>
                        <div className="hidden md:flex gap-8 text-white text-sm">
                            <a>Home</a>

                            <a className="border-b-2 border-blue-400 pb-5"> Main Worker </a>
                            <a>Pricing</a>
                            <a>Contact</a>
                        </div>
                        <div className="flex gap-2">
                            <img


                                className="w-9 h-9 rounded-full border-2 border-white"

                            />

                        </div>
                    </nav>

                    <section className="flex flex-col md:flex-row gap-10 p-8">
                        {/* Image */}
                        <div className="md:w-1/2">
                            <img
                                src={mainImage.imgUrl}
                                alt={mainImage.alt}

                                className="w-full h-[700px] object-cover rounded-lg"

                            />

                        </div>

                        {/* Content */}
                        <div className="md:w-1/2 flex flex-col justify-center">
                            <h1 className="text-3xl font-bold text-[]">
                                ABOUT US

                            </h1>
                            <div className="w-12 h-1 bg-blue-600 my-4"></div>
                            <p className="text-grey-600 text-sm leading-6">

                                We are a team of professional and experienced plumbers
                                committed to providing top quality plumbing Services
                                to our customers
                            </p>
                            <ul className="mt-5 space-y-4 text-grey-700 text-sm">


                                <li>Proffessional and skilled plumbers</li>
                                <li> 24x7 Emergency support</li>
                                <li>Affordable Price</li>
                                <li> Customer Satisfaction is our first priority</li>
                            </ul>

                        </div>
                    </section>
                    {/* Footer */}
                    <footer className="bg-[] text-white flex-col md:flex-row justify p-6 text-sm">


                        <div>
                            <h3 className="font-bold">
                                100% safe and secure

                            </h3>
                            <p> your data and privacy is private
                                <br />
                                we insure the safety and best experience
                            </p>
                        </div>
                        <div className="text-grey-300 mt-5 md:mt-0 text-right">

                            2026 plumber Service.
                            <br />
                            privacy policy | terms & condition
                        </div>

                    </footer>

                </div>


            </div>

        </>





    )


}
export default About;