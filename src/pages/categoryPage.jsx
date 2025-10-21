import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";

export default function CategoryPage() {
  const { categoryId } = useParams();
  const [animalList, setAnimalList] = useState([]);

  useEffect(() => {
    async function fetchAnimals() {
      const q = query(collection(db, "animals"), where("category", "==", categoryId));
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setAnimalList(list);
    }
    fetchAnimals();
  }, [categoryId]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-red-700">{categoryId.replace("-", " ")}</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 mt-4">
        {animalList.map((animal) => (
          <Link
            key={animal.id}
            to={`/animal/${animal.id}`}
            className="bg-white shadow rounded-2xl p-4 flex flex-col items-center hover:shadow-lg transition"
          >
            <span className="font-semibold text-gray-700">{animal.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
