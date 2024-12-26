"use client";

import { FaCartShopping } from "react-icons/fa6";
import { FaUserAlt } from "react-icons/fa";
import { TiThMenu } from "react-icons/ti";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa";
import { RiCloseCircleFill } from "react-icons/ri";
import { FaChevronDown } from "react-icons/fa";
import Link from 'next/link'
import { useState, useRef, useEffect } from "react";
import dayjs from "dayjs";
import {Popover, PopoverButton, PopoverPanel} from '@headlessui/react'
import Image from "next/image";

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isNavOpen, setIsNavOpen] = useState(false);
    const [isCarritoOpen, setIsCarritoOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const date = new Date;
    const FormatoFecha = dayjs(date).format('YYYY');

    const redes = [
        { name: 'Instagram', description: 'Siguenos en nuestra cuenta de instagram', href: '#', icon: FaInstagram },
        { name: 'Whatsapp', description: 'Hablanos a nuestro whatsapp', href: '#', icon: FaWhatsapp },
        { name: 'X (Ex Twitter)', description: 'Siguenos en twitter', href: '#', icon: FaXTwitter },
    ]

    /* const Carrito = [
        {
            id: 1,
            name: 'Throwback Hip Bag',
            href: '#',
            color: 'Salmon',
            price: '$90.00',
            quantity: 1,
            imageSrc: 'https://tailwindui.com/plus/img/ecommerce-images/shopping-cart-page-04-product-01.jpg',
            imageAlt: 'Salmon orange fabric pouch with match zipper, gray zipper pull, and adjustable hip belt.',
        },
        {
            id: 2,
            name: 'Medium Stuff Satchel',
            href: '#',
            color: 'Blue',
            price: '$32.00',
            quantity: 1,
            imageSrc: 'https://tailwindui.com/plus/img/ecommerce-images/shopping-cart-page-04-product-02.jpg',
            imageAlt:'Front of satchel with blue canvas body, black straps and handle, drawstring top, and front zipper pouch.',
        },
    ] */

    const handleMenuToggle = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const handleNavToggle = () => {
        setIsNavOpen(!isNavOpen);
    };
    const handleCartToggle = () => {
        setIsCarritoOpen(!isCarritoOpen); 
    };


    const handleClickOutside = (event: MouseEvent) => {
        if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
            setIsMenuOpen(false);
        }
    };

    useEffect(() => {
        if (isMenuOpen) {
            document.addEventListener("click", handleClickOutside);
        } else {
            document.removeEventListener("click", handleClickOutside);
        }

        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, [isMenuOpen]);


    return (
        <nav className="flex items-center justify-between bg-black py-3 px-6">
            <div>
                <Image src={"/logo.webp"} width={500} height={500} alt="FotoLogo" className="w-24"/>
            </div>
            <ul className="lg:flex md:flex sm:flex hidden gap-8 text-white text-lg">
                <li>
                    <Link href="/">Home</Link>
                </li>
                <li>
                    <Link href="/productos">Catálogo</Link>
                </li>
                <li>
                    <Link href="/nosotros">Nosotros</Link>
                </li>
                <li>
                    <Popover className="relative">
                        <PopoverButton className="flex items-center gap-x-1">
                            Redes <FaChevronDown aria-hidden="true" className="size-5 flex-none text-white" />
                        </PopoverButton>
                        <PopoverPanel
                            transition
                            className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-md overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5 transition data-[closed]:translate-y-1 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150 data-[enter]:ease-out data-[leave]:ease-in"
                            >
                            <div className="p-4">
                                {redes.map((item) => (
                                <div
                                    key={item.name}
                                    className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50"
                                >
                                    <div className="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                                    <item.icon aria-hidden="true" className="size-6 text-gray-600 group-hover:text-indigo-600" />
                                    </div>
                                    <div className="flex-auto">
                                    <a href={item.href} className="block font-semibold text-gray-900">
                                        {item.name}
                                        <span className="absolute inset-0" />
                                    </a>
                                    <p className="mt-1 text-gray-600">{item.description}</p>
                                    </div>
                                </div>
                                ))}
                            </div>
                        </PopoverPanel>
                    </Popover>
                </li>
            </ul>
            <div className="lg:flex md:flex sm:flex hidden items-center gap-4 text-white">
                <div>
                    <FaCartShopping onClick={handleCartToggle} className="text-xl" />
                    <span className="absolute top-2 px-1 ml-3 text-xs font-semibold bg-white rounded-full text-black">
                        {0}
                    </span>
                    <div
                        className={`fixed inset-0 z-40 flex transition-transform duration-300 ${
                            isCarritoOpen ? "translate-x-0" : "translate-x-full"
                        }`}
                    >
                        {/* Fondo oscuro (overlay) */}
                        {isCarritoOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300" onClick={handleCartToggle} aria-hidden="true"></div>
                        )}

                        {/* Sidebar */}
                        <div className={`fixed top-0 right-0 h-full bg-white shadow-lg text-center transition-transform duration-300 ${
                            isCarritoOpen ? "translate-x-0" : "translate-x-full"}`}
                            style={{ width: "80%" }}
                        >
                            <div className="flex justify-end">
                                <button className="p-4 text-black" onClick={handleCartToggle}>
                                    <RiCloseCircleFill className="size-8" />
                                </button>
                            </div>
                            <div className="absolute top-2 left-2 p-2 bg-black rounded-xl">
                                <Image src={"/logo.webp"} width={500} height={500} alt="FotoLogo" className="w-20"/>
                            </div>
                            <p className="text-black text-xl">Carrito</p>
                        </div>
                    </div>
                </div>
                <div className="relative ml-3" ref={menuRef}>
                    <div>
                        <button type="button" onClick={handleMenuToggle} className="relative flex max-w-xs items-center rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800" id="user-btn" aria-expanded={isMenuOpen} aria-haspopup="true">
                            <span className="absolute -inset-1.5"></span>
                            <span className="sr-only">Abrir menu usuario</span>
                            <FaUserAlt className="text-xl" />
                        </button>
                    </div>
                    <div className={`absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 focus:outline-none transition-all duration-300 ease-out ${
                        isMenuOpen
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-95 pointer-events-none"
                        }`} role="menu" aria-orientation="vertical" aria-labelledby="user-btn">
                            <a href="#" className="block px-4 py-2 text-sm text-gray-700" role="menuitem" id="user-menu-item-0">Mi Perfil</a>
                            <a href="#" className="block px-4 py-2 text-sm text-gray-700" role="menuitem" id="user-menu-item-1">Editar Perfil</a>
                            <a href="#" className="block px-4 py-2 text-sm text-gray-700" role="menuitem" id="user-menu-item-2">Cerrar Sesion</a>
                    </div>
                </div>
            </div>
            {/* MOBILE MENU */}
            <div className="lg:hidden md:hidden sm:hidden flex items-center gap-4">
                <div>
                    <FaCartShopping onClick={handleCartToggle} className="text-xl" />
                    <span className="absolute top-2 px-1 ml-3 text-xs font-semibold bg-white rounded-full text-black">
                        {0}
                    </span>
                    <div
                    className={`fixed inset-0 z-40 flex transition-transform duration-300 ${
                        isCarritoOpen ? "translate-x-0" : "translate-x-full"
                    }`}
                    >
                        {/* Fondo oscuro (overlay) */}
                        {isCarritoOpen && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300" onClick={handleCartToggle} aria-hidden="true"></div>
                        )}
                        {/* Sidebar */}
                        <div
                            className={`fixed top-0 right-0 h-full bg-white shadow-lg text-center transition-transform duration-300 ${
                            isCarritoOpen ? "translate-x-0" : "translate-x-full"
                            }`}
                            style={{ width: "80%" }}
                        >
                            <div className="flex justify-end">
                                <button className="p-4 text-black" onClick={handleCartToggle}>
                                    <RiCloseCircleFill className="size-8" />
                                </button>
                            </div>
                            <div className="absolute top-2 left-2 p-2 bg-black rounded-xl">
                            <Image src={"/logo.webp"} width={500} height={500} alt="FotoLogo" className="w-20"/>
                            </div>
                            <p className="text-black text-xl">Carrito</p>
                        </div>
                    </div>
                </div>
                <div className="relative ml-2" ref={menuRef}>
                    <div>
                        <button type="button" onClick={handleMenuToggle} className="relative flex max-w-xs items-center rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800" id="user-btn" aria-expanded={isMenuOpen} aria-haspopup="true">
                            <span className="absolute -inset-1.5"></span>
                            <span className="sr-only">Abrir menu usuario</span>
                            <FaUserAlt className="text-xl" />
                        </button>
                    </div>
                    <div className={`absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black/5 focus:outline-none transition-all duration-300 ease-out ${
                        isMenuOpen
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-95 pointer-events-none"
                        }`} role="menu" aria-orientation="vertical" aria-labelledby="user-btn">
                            <a href="#" className="block px-4 py-2 text-sm text-gray-700" role="menuitem" id="user-menu-item-0">Mi Perfil</a>
                            <a href="#" className="block px-4 py-2 text-sm text-gray-700" role="menuitem" id="user-menu-item-1">Editar Perfil</a>
                            <a href="#" className="block px-4 py-2 text-sm text-gray-700" role="menuitem" id="user-menu-item-2">Cerrar Sesion</a>
                    </div>
                </div>
                <button type="button" onClick={handleNavToggle} className="flex items-center justify-center h-8 w-8 rounded-full focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2">
                    <span className="sr-only">Abrir menu móvil</span>
                    <TiThMenu className="text-2xl" />
                </button>

                <div className={`fixed inset-0 z-40 flex transition-transform duration-300 ${
                        isNavOpen ? "translate-x-0" : "translate-x-full"}`}
                >
                    {/* Fondo oscuro (overlay) */}
                    {isNavOpen && (
                        <div className="fixed inset-0 bg-black bg-opacity-50" onClick={handleNavToggle} aria-hidden="true"></div>
                    )}

                    {/* Sidebar */}
                    <div className="fixed top-0 right-0 h-full w-64 bg-white shadow-lg  text-center">
                        <div className="flex justify-end">
                            <button className="p-4 text-black" onClick={handleNavToggle}>
                            <RiCloseCircleFill className="size-8" />
                            </button>
                        </div>
                        <div className="absolute top-2 left-2 p-2 bg-black rounded-xl">
                            <Image src={"/logo.webp"} width={500} height={500}  alt="FotoLogo" className="w-20"/>
                        </div>
                        
                        <ul className="flex flex-col gap-4 text-black text-lg p-4 mt-20">
                            <li className="bg-black rounded-2xl text-white p-2">
                                <Link href="/">Home</Link>
                            </li>
                            <li className="bg-black rounded-2xl text-white p-2">
                                <Link href="/productos">Catálogo</Link>
                            </li>
                            <li className="bg-black rounded-2xl text-white p-2">
                                <Link href="/contacto">Contacto</Link>
                            </li>
                            <li className="bg-black rounded-2xl text-white p-2">
                                <Link href="/nosotros">Nosotros</Link>
                            </li>
                        </ul>
                        <ul className="flex flex-col items-center gap-4 text-black text-lg p-4 mt-8">
                            <li className="bg-black rounded-2xl text-white p-2 w-full">
                                <p>Redes Sociales</p>
                            </li>
                            <li className="rounded-2xl flex justify-evenly text-white p-2 w-full">
                            <Link href=""><FaInstagram className="size-10 p-2 rounded-2xl bg-black" /></Link>
                            <Link href=""><FaXTwitter className="size-10 p-2 rounded-2xl bg-black" /></Link>
                            <Link href=""><FaWhatsapp className="size-10 p-2 rounded-2xl bg-black" /></Link>
                            
                            </li>
                        </ul>

                        <footer className="absolute bottom-0 w-full p-4">
                            <p className="text-gray-500">{`${FormatoFecha}`} - ©Copyright Ropeate</p>
                            <p className="text-gray-500">Desarrollado por | <Link href="https://github.com/xtron3r" className="text-white py-1 px-2 text-nowrap rounded-full bg-black" target="_blank">Xtroner</Link> </p>
                        </footer>
                    </div>
                </div>
            </div>
        </nav>
    );
}