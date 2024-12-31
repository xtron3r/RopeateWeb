"use client";

import { useState } from "react";
import { FaCartShopping } from "react-icons/fa6";
import { RiCloseCircleFill } from "react-icons/ri";
import { FaRegTrashAlt } from "react-icons/fa";
import Image from "next/image";


export default function Carri(){
    const [isCarritoOpen, setIsCarritoOpen] = useState(false);

    const handleCartToggle = () => {
        setIsCarritoOpen(!isCarritoOpen); 
    };

    const Carrito = [
    {
            id: 1,
            name: 'Mochila',
            href: '#',
            price: '$20.000',
            quantity: 1,
            imageSrc: 'https://tailwindui.com/plus/img/ecommerce-images/shopping-cart-page-04-product-01.jpg',
            imageAlt: 'Mochila',
            talla: "L"
        },
        {
            id: 2,
            name: 'Estuche',
            href: '#',
            price: '$32.000',
            quantity: 1,
            imageSrc: 'https://tailwindui.com/plus/img/ecommerce-images/shopping-cart-page-04-product-02.jpg',
            imageAlt:'Estuche'
        },
        {
            id: 3,
            name: 'PRUEBA',
            href: '#',
            price: '$32.00',
            quantity: 1,
            imageSrc: 'https://tailwindui.com/plus/img/ecommerce-images/shopping-cart-page-04-product-02.jpg',
            imageAlt:'PRUEBA',
            talla: "L"
        },
        {
            id: 4,
            name: 'PRUEBA',
            href: '#',
            price: '$32.00',
            quantity: 1,
            imageSrc: 'https://tailwindui.com/plus/img/ecommerce-images/shopping-cart-page-04-product-02.jpg',
            imageAlt:'PRUEBA',
            talla: "L"
        },
        {
            id: 5,
            name: 'PRUEBA',
            href: '#',
            price: '$32.00',
            quantity: 1,
            imageSrc: 'https://tailwindui.com/plus/img/ecommerce-images/shopping-cart-page-04-product-02.jpg',
            imageAlt:'PRUEBA',
            talla: "L"
        },
        {
            id: 6,
            name: 'PRUEBA',
            href: '#',
            price: '$32.00',
            quantity: 1,
            imageSrc: 'https://tailwindui.com/plus/img/ecommerce-images/shopping-cart-page-04-product-02.jpg',
            imageAlt:'PRUEBA',
            talla: "L"
        },
    ]


    return (
        <div>
            <div>
                <button type="button" onClick={handleCartToggle} className="relative flex max-w-xs items-center rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800" id="user-btn" aria-expanded={isCarritoOpen} aria-haspopup="true">
                    <FaCartShopping className="text-xl" />
                </button>
            </div>
            <span className="absolute top-2.5 px-1 ml-4 text-xs font-semibold bg-white rounded-full text-black">
                {0}
            </span>
            <div className={`fixed inset-0 z-40 flex transition-transform duration-300 ${
                isCarritoOpen ? "translate-x-0" : "translate-x-full"}`}>
                {/* Fondo oscuro (overlay) */}
                {isCarritoOpen && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity duration-300" onClick={handleCartToggle} aria-hidden="true"></div>
                )}
                {/* Sidebar */}
                <div className={`fixed top-0 right-0 h-full bg-white shadow-lg text-center transition-transform duration-300 lg:w-[50%] md:w-[50%] sm:w-[50%] w-[90%]  ${
                    isCarritoOpen ? "translate-x-0" : "translate-x-full"}`}
                    >
                    <div className="flex justify-end">
                        <button className="p-5 text-black" onClick={handleCartToggle}>
                            <RiCloseCircleFill className="size-8" />
                        </button>
                    </div>

                    <div className="absolute top-2 left-2 p-2 bg-black rounded-xl">
                        <Image src={"/logo.webp"} width={500} height={500} alt="FotoLogo" className="w-20"/>
                    </div>
                    <div className="p-4 overflow-y-auto max-h-screen pb-20">
                    {Carrito.map((item) => (
                        <div key={item.id} className="text-black ">
                            <div className="flex justify-between ">
                                <Image src={"vercel.svg"} width={100} height={100} alt={item.imageAlt} className="bg-black p-3" />
                                <div>
                                    <p className="lg:text-lg md:text-lg sm:text-lg text-sm text-left">{item.name}</p>
                                    <p className="lg:text-lg md:text-lg sm:text-lg text-sm text-left text-gray-500">Talla {item.talla}</p>
                                    <p className="lg:text-lg md:text-lg sm:text-lg text-sm font-bold text-left">{item.price}</p>
                                </div>
                                <div className="flex flex-col">
                                    <FaRegTrashAlt className="m-2" />
                                    <p className="text-md m-2">{item.quantity}</p>
                                </div>              
                            </div>
                            <hr className="border-b-1 border-gray-200 my-2" />
                        </div>          
                    ))}
                    </div>
                </div>
            </div>
        </div> 
    )
}