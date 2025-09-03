import { Link } from "@inertiajs/react";
import { useState } from "react";

const Navbar = ({ user }) => {
    const [showMenu, setShowMenu] = useState(false);

    return (
        <div>
            <div className="shadow-md bg-slate-50 p-2 border">
                <div className="flex flex-row justify-between items-center">
                    <a href="/" className="text-xl">
                        <button className="rounded-md py-1 px-4 hover:bg-[#e8e4e4] active:bg-[#f0ecec]">
                            News
                        </button>
                    </a>
                    <div className="flex flex-row gap-3">
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-36 border-gray-300 rounded-md"
                        />
                        <button onClick={() => setShowMenu(!showMenu)}>
                            <img
                                className="w-10 rounded-full"
                                alt="Tailwind CSS Navbar component"
                                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                            />
                        </button>
                    </div>
                </div>
            </div>
            {showMenu && (
                <div className="w-44 p-2 absolute right-0 z-50 shadow-md bg-slate-50 rounded-md mr-2 text-sm">
                    <ul className="flex flex-col">
                        {!user ? (
                            <>
                                <li className="hover:bg-[#e8e4e4] active:bg-[#f0ecec] px-2 py-1 rounded-md w-full items-start">
                                    <Link href={route("login")} as="button">
                                        Login
                                    </Link>
                                </li>
                                <li className="hover:bg-[#e8e4e4] active:bg-[#f0ecec] px-2 py-1 rounded-md w-full items-start">
                                    <Link href={route("register")} as="button">
                                        Register
                                    </Link>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="hover:bg-[#e8e4e4] active:bg-[#f0ecec] px-2 py-1 rounded-md w-full items-start">
                                    <Link href={route("dashboard")} as="button">
                                        Dahsboard
                                    </Link>
                                </li>
                                <li className="hover:bg-[#e8e4e4] active:bg-[#f0ecec] px-2 py-1 rounded-md w-full items-start">
                                    <Link>Setting</Link>
                                </li>
                                <li className="hover:bg-[#e8e4e4] active:bg-[#f0ecec] px-2 py-1 rounded-md w-full items-start">
                                    <Link
                                        href={route("logout")}
                                        method="post"
                                        as="button"
                                    >
                                        Logout
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
};

export default Navbar;
