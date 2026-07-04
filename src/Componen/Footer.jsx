import React from 'react'
import { FaGithub, FaLinkedin, FaHeart } from "react-icons/fa";

function Footer() {
    return (
        <footer className="bg-slate-900 text-white mt-20">
            <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">

                {/* Logo */}
                <div className="text-3xl font-bold">
                    <span className="text-green-500">&lt;</span>
                    Pass
                    <span className="text-green-500">OP/&gt;</span>
                </div>

                {/* Navigation */}
                <ul className="flex gap-8 my-5 md:my-0">
                    {/* <li>
                        <a href="#" className="hover:text-green-400 transition">
                            Home
                        </a>
                    </li>
                    <li>
                        <a href="#" className="hover:text-green-400 transition">
                            About
                        </a>
                    </li>
                    <li>
                        <a href="#" className="hover:text-green-400 transition">
                            Contact
                        </a>
                    </li> */}
                </ul>

                {/* Social Icons */}
                <div className="flex gap-5 text-2xl">
                    <a href="https://github.com/Khushal333" target="_blank" rel="noreferrer">
                        <FaGithub className="hover:text-green-400 transition" />
                    </a>

                    <a href="https://linkedin.com/in/kalathiy-khushal-b333472a9" target="_blank" rel="noreferrer">
                        <FaLinkedin className="hover:text-green-400 transition" />
                    </a>
                </div>
            </div>

            <p className="text-center text-sm text-gray-400 py-4">
                © {new Date().getFullYear()} PassOP • Securely manage your passwords with confidence.
            </p>
        </footer>
    )
}

export default Footer