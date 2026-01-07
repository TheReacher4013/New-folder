import CarCard from "./CarCard";

const CarList = () => {
    const cars = [
        { id: 1, name: "Honda City", price: "11,00,000", fuel: "Petrol", seats: 5, image: car1 },
        { id: 2, name: "Hyundai Creta", price: "15,00,000", fuel: "Diesel", seats: 5, image: car2 },
        { id: 3, name: "Maruti Swift", price: "7,50,000", fuel: "Petrol", seats: 5, image: car1 },
        { id: 4, name: "Tata Nexon", price: "13,00,000", fuel: "Electric", seats: 5, image: car2 },
        { id: 5, name: "Toyota Fortuner", price: "35,00,000", fuel: "Diesel", seats: 7, image: car1 },
        { id: 6, name: "Mahindra Thar", price: "18,00,000", fuel: "Petrol", seats: 4, image: car2 },
        { id: 7, name: "Skoda Slavia", price: "17,00,000", fuel: "Petrol", seats: 5, image: car1 },
        { id: 8, name: "VW Virtus", price: "16,50,000", fuel: "Petrol", seats: 5, image: car2 },
        { id: 9, name: "Tata Punch", price: "7,00,000", fuel: "Petrol", seats: 5, image: car1 },
        { id: 10, name: "Toyota Innova", price: "22,00,000", fuel: "Diesel", seats: 7, image: car2 }
    ];

    return (
        <section className="px-4 md:px-10 py-8 bg-gray-50">
            <h2 className="text-2xl font-bold mb-6">Available Cars</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cars.map((car) => (
                    <CarCard key={car.id} car={car} />
                ))}
            </div>
        </section>
    );
};

export default CarList;
