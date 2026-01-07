const Home = () => {
    const cars = [
        { id: 1, name: "Honda City", price: "₹11,00,000", fuel: "Petrol" },
        { id: 2, name: "Maruti Swift", price: "₹7,50,000", fuel: "Petrol" },
        { id: 3, name: "Hyundai Creta", price: "₹15,00,000", fuel: "Diesel" },
        { id: 4, name: "Tata Nexon", price: "₹13,00,000", fuel: "Electric" },
        { id: 5, name: "Toyota Innova", price: "₹22,00,000", fuel: "Diesel" },
        { id: 6, name: "Mahindra Thar", price: "₹18,00,000", fuel: "Petrol" },
        { id: 7, name: "Skoda Slavia", price: "₹17,00,000", fuel: "Petrol" },
        { id: 8, name: "VW Virtus", price: "₹16,50,000", fuel: "Petrol" },
        { id: 9, name: "Tata Punch", price: "₹7,00,000", fuel: "Petrol" },
        { id: 10, name: "Hyundai Venue", price: "₹12,00,000", fuel: "Petrol" }
    ];

    return (
        <section className="px-4 md:px-10 mt-6">
            {/* Search Section */}
            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search by car name"
                    className="w-full md:w-1/2 border px-4 py-2 rounded"
                />
            </div>

            {/* Cars List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {cars.map((car) => (
                    <div
                        key={car.id}
                        className="border rounded-lg p-4 shadow hover:shadow-lg transition"
                    >
                        <h2 className="text-lg font-semibold">{car.name}</h2>
                        <p className="text-gray-600">{car.fuel}</p>
                        <p className="text-pink-600 font-bold mt-2">{car.price}</p>

                        <button className="mt-4 bg-pink-600 text-white px-4 py-2 rounded">
                            View Details
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Home;
