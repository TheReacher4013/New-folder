const CarCard = ({ car }) => {
    return (
        <div className="border rounded-lg shadow hover:shadow-lg transition bg-white">
            <img
                src={car.image}
                alt={car.name}
                className="w-full h-40 object-cover rounded-t-lg"
            />

            <div className="p-4 space-y-1">
                <h3 className="font-semibold text-lg">{car.name}</h3>
                <p className="text-gray-600 text-sm">{car.fuel} • {car.seats} Seats</p>
                <p className="text-pink-600 font-bold">₹ {car.price}</p>

                <button className="mt-2 w-full bg-pink-600 text-white py-2 rounded">
                    View Details
                </button>
            </div>
        </div>
    );
};

export default CarCard;
