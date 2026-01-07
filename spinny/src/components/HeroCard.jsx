const HeroCard = ({ image, title, buttonText }) => {
    return (
        <section className="relative">
            <img
                src={image}
                alt="hero"
                className="w-full h-300px md:h-450px object-cover"
            />

            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center px-6 md:px-12 text-white">
                <h2 className="text-2xl md:text-4xl font-bold mb-4">
                    {title}
                </h2>

                <button className="bg-pink-600 px-6 py-3 w-fit rounded font-semibold">
                    {buttonText}
                </button>
            </div>
        </section>
    );
};

export default HeroCard;
