import React from "react";
import { Link } from "react-router-dom";
import { animals } from "../data/animals";

export default function Animals() {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-red-700">Animals</h1>

            {/* Grid of animal buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {animals.map((animal) => (
                    <Link
                        key={animal.id}
                        to={`/animals/${animal.id}`}
                        className="bg-white shadow rounded-2xl p-4 flex flex-col items-center hover:shadow-lg transition"
                    >
                        <img
                            src={animal.image}
                            alt={animal.name}
                            className="w-20 h-20 object-contain mb-3"
                        />
                        <span className="font-semibold text-gray-700">{animal.name}</span>
                        </Link>
                ))}
            </div>

            {/* Add animal button */}
            <div className="mt-8 flex justify-center">
                <Link
                    to="/animals/add"
                    className="bg-red-700 text-white px-6 py-2 rounded-xl font-semibold hover:bg-red-800 transition"
                >
                    + Add Animal
                </Link>
            </div>
        </div>
    );
}

export const animals = [
    {
        id: "bearded-dragons",
        name: "Bearded Dragons",
        image: "https://cdn-icons-png.flaticon.com/512/616/616408.png",
    },
    {
        id: "chinchillas",
        name: "Chinchillas",
        image: "https://cdn-icons-png.flaticon.com/512/616/616430.png",
    },
];