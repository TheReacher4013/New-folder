import { NavLink } from "react-router-dom";

const Navbar = () => {
    return (
        <header className="shadow">
            <nav className="flex flex-col md:flex-row items-center justify-between px-4 md:px-10 py-4 gap-4">

                <h1 className="text-2xl font-bold text-pink-600">
                    Spinny
                </h1>

                <div className="flex gap-6 font-medium">
                    <NavLink to="/" className="hover:text-pink-600">
                        Home
                    </NavLink>
                    <NavLink to="/buy" className="hover:text-pink-600">
                        Buy Car
                    </NavLink>
                    <NavLink to="/sell" className="hover:text-pink-600">
                        Sell Car
                    </NavLink>
                </div>

            </nav>
        </header>
    );
};

export default Navbar;
