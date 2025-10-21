<<<<<<< Updated upstream
<<<<<<< Updated upstream
<<<<<<< Updated upstream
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
=======
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
// src/pages/AddAnimal.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

export default function AddAnimal() {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [gender, setGender] = useState("");
  const [weight, setWeight] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "animals"), { name, category, gender, weight });
    navigate(`/animals/${category}`); // go back to the category page
  };

  return (
    <form className="p-6 flex flex-col gap-4 max-w-md mx-auto" onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
      <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} required />
      <input placeholder="Gender" value={gender} onChange={e => setGender(e.target.value)} />
      <input placeholder="Weight" value={weight} onChange={e => setWeight(e.target.value)} />
      <button type="submit">Add Animal</button>
    </form>
  );
}
<<<<<<< Updated upstream
<<<<<<< Updated upstream
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
=======
>>>>>>> Stashed changes
