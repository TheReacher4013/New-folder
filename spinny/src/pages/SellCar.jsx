const SellCar = () => {
    return (
        <section className="px-6 mt-6">
            <h1 className="text-2xl font-bold mb-4">Sell Your Car</h1>

            <p className="text-gray-600 mb-6">
                Enter your car details to sell
            </p>

            <form className="max-w-md space-y-4">
                <input
                    type="text"
                    placeholder="Car Name"
                    className="border px-4 py-2 w-full rounded"
                />
                <input
                    type="number"
                    placeholder="Expected Price"
                    className="border px-4 py-2 w-full rounded"
                />
                <button className="bg-pink-600 text-white px-4 py-2 rounded">
                    Submit
                </button>
            </form>
        </section>
    );
};

export default SellCar;
