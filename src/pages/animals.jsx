import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// importing Firestore functions
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export default function Animas() {
    const [animals, setAnimals] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnimals = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "animals")); // run once page loads; gads all documents from Firestore animals collection
                const animalList = querySnapshot.docs.map((doc) => ({  // maps the documents, gives an array of animal obejcts + their data
                    id: doc.id,
                    ...doc.data(),
                }));
                console.log("Animals from Firestore:", animalList);
                setAnimals(animalList);    // stores in React state
            } catch (error) {
                console.error("Error fetching animals: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAnimals();
    }, []);

    if (loading) {
        return <p className="text-center mt-10 text-gray-600">Loading animals...</p>;
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-red-700 mb-6">Animals</h1>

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