import React, { useEffect } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Home() {
    useEffect(() => {
        const fetchData = async () => {
            try {
                const snapshot = await getDocs(collection(db, "students"));
                snapshot.forEach((doc) => {
                    console.log(doc.id, "=>", doc.data());
                });
            } catch (error) {
                console.error("Error fetching data: ", error);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold text-green-700">Home</h1>
            <p className="text-gray-600 mt-2">
                this is the home page.
            </p>
        </div>
    );
}