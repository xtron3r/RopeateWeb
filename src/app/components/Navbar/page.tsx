import { FaCartShopping } from "react-icons/fa6";
import { FaUserAlt } from "react-icons/fa";
import Link from 'next/link'

export default function Navbar() {
    return (
        <nav className="flex justify-between items-center bg-black py-3 px-4">
            <img src="logo.webp" alt="LOGO WEB" className=" w-24" />
            <ul className="flex gap-4 text-center">
                <li>
                    <Link href="">
                        Home
                    </Link>
                </li>
                <li>
                    <Link href="">
                        Catalogo
                    </Link>
                </li>
                <li>
                    <Link href="/contacto">
                        Contacto
                    </Link>
                </li>
                <li>
                    <Link href="">
                        Nosotros
                    </Link>
                </li>
            </ul>
            <ul className="flex gap-5">
                <FaCartShopping className="size-6" />
                <FaUserAlt className="size-6 mr-4" />
            </ul>
        </nav>
    );
}