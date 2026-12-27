import { Link } from "react-router-dom"
import { ShoppingCart, Compass } from "lucide-react"

const LinkChemains = [
    {
        id: 1,
        link : "/",
        children : "Home"
    },

    {
        id:2,
        link : "/deals",
        children : "Deals"
    },

    {
        id:3,
        link : "/about",
        children : "About Us"
    }

]

function NavBar(){
    return (
        <>
            <div className=" w-full flex flex-row flex-wrap justify-between gap-y-2 items-center p-2 mx-auto">
                <div className=" flex flex-row  items-center gap-3 ">
                    <Link to="/" className=" flex flex-row " >
                        <Compass size={ 30 } className=" text-blue-600 " />
                        <h1 className=" text-2xl  font-medium "> BeninTravel </h1>
                    </Link>
                </div>
                <div className=" order-last w-full md:order-none md:w-auto ">
                    <nav className="flex justify-center gap-6 lg:gap-15 ">
                        { LinkChemains.map((elts) =>
                            <Link to={elts.link} key={ elts.id } className=" text-lg font-medium hover:text-blue-800 "> {elts.children} </Link>
                        ) }
                    </nav>
                </div>
                <div className=" border border-gray-100 bg-gray-100 rounded-full p-2 items-center hover:cursor-pointer  ">
                     <Link to="/shop" aria-label="Mon panier">
                        <ShoppingCart size={ 30 } className=" text-black   " />
                    </Link>
                </div>
            </div>
        </>
    )
}

export default NavBar
