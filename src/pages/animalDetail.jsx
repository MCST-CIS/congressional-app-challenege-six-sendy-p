<<<<<<< Updated upstream
<<<<<<< Updated upstream
<<<<<<< Updated upstream
// this page can handle all animals instead of needing separate pages

import React from "react";
// using useParams() to grab the URL after /animals/
import { useParams, Link } from "react-router-dom";
import { animals } from "../data/animals";

export default function AnimalDetail() {
    const { id } = useParams();
    const animal = animals.find((a) => a.id === id);

    // if animal is not found in array a not found message is found
    if (!animal) {
        return (
            <div className="p-6">
                <h1 classNme="text-xl font-bold text-red-600">Animal not found</h1>
                <Link to="/animals" className="text-red-700 underline mt-4 block">
                    ← Back to Animals
                </Link>
            </div>
        );
    }

    return (
        <div className="p-6">
            <Link to="/animals" className="text-red-700 underline">
                ← Back 
            </Link>

            <div className="mt-4 bg-white p-6 rounded-2xl shadow text-center">
                <img
                    src={animal.image}
                    alt={animal.name}
                    className="w-32 h-32 mx-auto mb-4 object-contain"
                />
                <h1 className="text-2xl font-bold text-red-700">{animal.name}</h1>
                <p className="text-gray-600 mt-2">
                    This page can later show the animal's health records, feeding logs, etc.
                </p>
            </div>
        </div>
    );
}
=======
import { useParams } from "react-router-dom";

const { id } = useParams();
>>>>>>> Stashed changes
=======
import { useParams } from "react-router-dom";

const { id } = useParams();
>>>>>>> Stashed changes
=======
import { useParams } from "react-router-dom";

const { id } = useParams();
>>>>>>> Stashed changes
