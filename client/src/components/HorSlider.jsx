import React from "react";
import { Link } from "react-router-dom";
import { useWishList } from "../context/WishListContext";

const HorSlider = ({ product, home }) => {
    // Destructure the product properties
    const { img, title, sellPrice, mrp, discount, brand, category, rating } =
        product;

    // Destructure wishlist context methods and state
    const { toggleItemWishList, list } = useWishList();

    return (
        <div>
            <div className="xs:m-1 xs:text-xs md:text-sm xs:w-[180px] xs:h-[260px] md:w-[250px] md:h-[320px] flex justify-between flex-col bg-white rounded-xl border border-gray-100 hover:border-gray-300 p-3 relative card-hover group">
                {/* Wishlist button and Best Seller badge */}
                <div>
                    {/* Button to toggle wishlist status */}
                    <button
                        onClick={() => {
                            toggleItemWishList(product._id);
                        }}
                        className="z-10 w-7 h-7 absolute left-2 top-2 flex items-center justify-center rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:scale-110 transition-transform duration-200"
                    >
                        {
                            list.includes(product._id) ? "❤️" : "🤍"
                        }
                    </button>
                    {/* Best Seller Badge */}
                    {rating > 3.9 && !home && (
                        <span className="badge-bestseller absolute top-2 right-2">
                            Best Seller
                        </span>
                    )}
                </div>

                {/* Product image */}
                <div className="xs:h-2/3 sm:h-1/2 md:h-2/3 md:w-5/6 mx-auto xs:text-sm md:text-base flex items-center">
                    <Link to={`/product-details/${product._id}`}>
                        <img src={img} alt={title} className="group-hover:scale-105 transition-transform duration-500" />
                    </Link>
                </div>

                {/* Product title */}
                <p className="font-medium text-gray-800 truncate">{title}</p>

                {/* Product category and brand */}
                <div className="flex items-center justify-between text-gray-400 xs:text-xs">
                    <p>
                        {category === "child"
                            ? `Kids`
                            : category === "men"
                                ? `Men's`
                                : category === "women"
                                    ? `Women's`
                                    : "Unisex"}{" "}
                        Shoes
                    </p>
                    <p className="font-medium text-gray-500">{brand}</p>
                </div>

                {/* Product price, MRP, and discount */}
                <div className="h-1/6 flex justify-start items-center xs:gap-1 md:gap-2 pb-1 xs:text-xs">
                    <p className="font-bold text-gray-900 xs:text-base md:text-lg">
                        {`\u20B9 ${new Intl.NumberFormat("en-IN").format(sellPrice)}`}
                    </p>
                    <p className="line-through text-gray-300 md:text-xs">{mrp}</p>
                    <p className="text-emerald-500 font-semibold md:text-xs">{discount}% off</p>
                </div>
            </div>
        </div>
    );
};

export default HorSlider;
