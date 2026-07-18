
import { Link } from "react-router-dom"
import { useState } from "react";
import { HiMenu } from "react-icons/hi";

const mainImage = {

    imgUrl: "logo.jpg",
    alt: "logo image",

}

const Navbar = () => {

    const [open, setOpen] = useState(false);
    return (
        <>

            <nav className="bg-[#00509d] shadow-md py-5">
                <div className=" max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex item-center justify-between h-16">
                        {/* logo */}






                        <div className="flex item-center gap-3 ">
                            <img
                                src={mainImage.imgUrl}
                                alt={mainImage.alt}
                                className="w-12 h-12 rounded-full object-cover " />
                            <h1 className="text-2xl font-bold  "> Shad Plumber <span className=" mt-4 text-white "> Service</span> </h1>

                        </div>

                        {/* desktop menu  */}
                        <div className="  mt-4 text-white hidden md:flex item-center gap-8 font-medium ">

                            <Link to="/"> HOME </Link>
                            <Link to="/Services"> SERVICE </Link>
                            <Link to="/About "> ABOUT</Link>
                            <Link to="/Pricing "> PRICING </Link>
                            <Link to="/Contact2"> CONTACT</Link>



                        </div>
                        {/* 
mobile Button */}
                        <button className="md:hidden text-3xl " onClick={() => setOpen(!open)}>
                            <HiMenu />

                        </button>




                    </div>
                    {/* Mobile menu */}
                    {open && (
                        <div className=" text-white md:hidden flex flex-col item-center gap-4 py-4 ">
                            <Link to="/" onClick={() => setOpen(false)}>Home </Link>
                            <Link to="/Services" onClick={() => setOpen(false)}>services </Link>

                            <Link to="/About" onClick={() => setOpen(false)}>About </Link>

                            <Link to="/Pricing" onClick={() => setOpen(false)}>pricing </Link>

                            <Link to="/Contact2" onClick={() => setOpen(false)}>Contact </Link>



                        </div>



                    )}

                </div>

            </nav>




        </>







    );



};



export default Navbar;