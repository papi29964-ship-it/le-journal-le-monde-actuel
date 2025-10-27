import React from "react";
import { Link } from "wouter";
import { Button } from "./ui/button";
import MainMenu from "./MainMenu";

export default function Header() {
    return (
        <header>
            <div className="bg-gray-100 border-b">
                <div className="container mx-auto px-4 py-2">
                    <div className="flex justify-between items-center text-sm">
                        <div className="flex items-center space-x-4">
                            <Link href="/archives">
                                <a className="text-gray-600 hover:text-gray-900">Archives</a>
                            </Link>
                            <Link href="/contact">
                                <a className="text-gray-600 hover:text-gray-900">Contact</a>
                            </Link>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link href="/connexion">
                                <a className="text-gray-600 hover:text-gray-900">Se connecter</a>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <MainMenu />
        </header>
    );
}