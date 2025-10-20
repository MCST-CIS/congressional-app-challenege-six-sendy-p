// Link is like <a> tag but switches views instantly
// useLocation gives current URL path
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
    const location = useLocation();

    // array with all navigation items
    const tabs = [
        { name: "Home", path: "/home" },
        { name: "Animals", path: "/animals" },
        { name: "Emergency", path: "/emergencies" },
    ];

    // using Tailwind
    return (
        <nav className="bg-red-700 text-white px-6 py-3 shadow-md">
            <div className="text-xl font-bold mr-8">MCST Animal Science Academy</div>
            <ul className="flex space-x-6"> 
                {tabs.map((tab) => (
                    <li key={tab.path}>
                        <Link
                            to={tab.path}
                            className={`${
                                location.pathname === tab.path
                                    ? "border-b-2 border-white font-semibold"
                                    : "opacity-80 hover:opactiy-100"
                            }`}
                        >
                            {tab.name}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}