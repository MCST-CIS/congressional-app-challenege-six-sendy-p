import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

export default function AnimalDetail({ animal }) {
  const { id } = useParams(); // 🧠 grab unique animal ID from URL
  const animalName = animal?.name || id || "Unknown_Animal";

  // ✅ Use a unique key per animal
  const storageKey = `animalOrganizer_${animalName.replace(/\s+/g, "_")}`;

  const [sections, setSections] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return (
      JSON.parse(saved) || [
        {
          name: "Feeding Schedule",
          rows: [
            ["Animal", "Food Type", "Time"],
            [animalName, "Type of Food", "Time"],
          ],
        },
        {
          name: "Health Checkups",
          rows: [
            ["Animal", "Last Checkup", "Next Checkup"],
            [animalName, "Date", "Date"],
          ],
        },
      ]
    );
  });

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(sections));
  }, [sections, storageKey]);

  const handleEdit = (sectionIndex, rowIndex, colIndex, value) => {
    const updated = [...sections];
    updated[sectionIndex].rows[rowIndex][colIndex] = value;
    setSections(updated);
  };

  const addRow = (sectionIndex) => {
    const updated = [...sections];
    const cols = updated[sectionIndex].rows[0].length;
    updated[sectionIndex].rows.push(new Array(cols).fill(""));
    setSections(updated);
  };

  const addSection = () => {
    setSections([
      ...sections,
      { name: `Section ${sections.length + 1}`, rows: [["New", "Data"]] },
    ]);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-4">
        {animalName.replace("_", " ")} Details
      </h1>

      {/* Example animal info */}
      <div className="bg-white rounded-lg shadow p-4 mb-8">
        <p><strong>Species:</strong> {animal?.species || "Unknown"}</p>
        <p><strong>Description:</strong> {animal?.description || "No description available."}</p>
      </div>

      <h2 className="text-2xl font-semibold mb-4 text-center">
        {animalName.replace("_", " ")} Organizer
      </h2>

      <div className="flex flex-col gap-8">
        {sections.map((section, sIdx) => (
          <div key={sIdx} className="bg-white shadow-lg rounded-xl p-6">
            <h3 className="text-xl font-semibold mb-4">{section.name}</h3>
            <table className="w-full border-collapse border border-gray-300 text-sm">
              <tbody>
                {section.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="border border-gray-300 p-2">
                        <input
                          value={cell}
                          onChange={(e) =>
                            handleEdit(sIdx, rIdx, cIdx, e.target.value)
                          }
                          className="w-full outline-none"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              onClick={() => addRow(sIdx)}
              className="mt-4 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              + Add Row
            </button>
          </div>
        ))}
        <button
          onClick={addSection}
          className="self-center mt-6 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          + Add Section
        </button>
      </div>
    </div>
  );
}
