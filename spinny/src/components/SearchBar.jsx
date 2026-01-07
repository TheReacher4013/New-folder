import React, { useState } from 'react';
import { searchCar } from "../service/CarService";

const SearchBar = ({ onSearchResult }) => {
    const [searchTerm, setSearchTerm] = useState("");

    const handleSearch = async () => {
        if (!searchTerm.trim()) return;

        try {
            const res = await searchCar(searchTerm);
            onSearchResult(res.data);
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <section className="px-4 md:px-10 py-6 bg-white">
            <div className="max-w-5xl mx-auto">

                <div className="flex flex-col md:flex-row gap-4 items-center border rounded-lg p-4 shadow">

                    <input
                        type="text"
                        placeholder="Search by car name, brand"
                        className="w-full md:flex-1 border px-4 py-2 rounded"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select className="w-full md:w-40 border px-3 py-2 rounded">
                        <option>Fuel</option>
                        <option>Petrol</option>
                        <option>Diesel</option>
                        <option>Electric</option>
                    </select>

                    <select className="w-full md:w-40 border px-3 py-2 rounded">
                        <option>Budget</option>
                        <option>Under 5L</option>
                        <option>5L - 10L</option>
                        <option>10L+</option>
                    </select>

                    <button
                        onClick={handleSearch}
                        className="bg-pink-600 text-white px-6 py-2 rounded w-full md:w-auto"
                    >
                        Search
                    </button>

                </div>

            </div>
        </section>
    );
};

export default SearchBar;
