import React, {useState, useEffect} from "react";
import SearchBar from "../components/SearchBar";
import { fetchAllCars } from "../service/CarService";

const BuyCar = () => {
    const [cars, setCars] = useState([]);

    useEffect(()=>{
    fetchAllCars()
    .then(res => setCars(res.data))
    .catch(err => console.log(err));
},[]);
    return (
        <section className="px-6 mt-6">
            <h1 className="text-2xl font-bold mb-4">Buy Cars</h1>

            <p className="text-gray-600 mb-6">
                Available cars for purchase
            </p>
            <SearchBar onSearchResult={setCars}/>

            {/*  content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                {cars.map((car) => (
                    <div key={car._id} className="border p-4 rounded shadow">
                        <h2 className="text-lg font-semibold">{car.name}</h2>
                        <p className="text-gray-600">{car.brand}</p>
                        <p className="text-gray-600">{car.fueltype}</p>
                        <p className="text-pink-600 font-bold mt-2">
                            ₹ {car.price}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default BuyCar;
