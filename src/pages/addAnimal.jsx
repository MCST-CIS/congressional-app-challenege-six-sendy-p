import React from "react";
import { Link } from "react-router-dom";

export default function AddAnimal() {
    return (
        <div className="p-6">
            <Link to="/animals" className="text-red-700 underline">
                ← Back
            </Link>
            <h1 className="text-2xl font-bold text-red-700 mt-4">Add New Animal</h1>
            <p className="text-gray-600 mt-2">
                Here you'll have a form to add new animals to the database.
            </p>
        </div>
    );
}