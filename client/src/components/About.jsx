import React from "react";

const About = () => {
    return (
        <div className="max-w-3xl mx-auto mt-12 mb-16 px-6 animate-fade-in-up">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold text-gray-900 mb-3">About Us</h1>
                <div className="w-16 h-1 bg-gradient-to-r from-gray-900 to-gray-400 mx-auto rounded-full"></div>
            </div>

            <div className="space-y-6">
                <p className="text-gray-600 leading-relaxed">
                    Welcome to <span className="font-semibold text-gray-900">ShoeVista</span>, your ultimate online destination for an extensive
                    range of high-quality footwear tailored to meet the needs of the entire
                    family. Located in the vibrant city of Gurgaon, Haryana, we are proud to
                    offer a curated selection of shoes from some of the most renowned brands
                    in the industry, including Adidas, Puma, and Skechers. Our store is
                    designed to provide a seamless shopping experience with a diverse array
                    of options for men, women, and kids.
                </p>
                <p className="text-gray-600 leading-relaxed">
                    At ShoeVista, we understand that comfort and style go hand in hand.
                    That's why our collection features everything from high-performance
                    running shoes to versatile walking sneakers. Whether you're gearing up
                    for a marathon, enjoying a casual stroll, or simply seeking everyday
                    comfort, our range includes something for every occasion and preference.
                    Our assortment of men's shoes combines rugged durability with modern
                    design, while our women's collection offers both elegance and
                    practicality. For the little ones, we have a variety of fun and
                    functional options that ensure they step out in style.
                </p>
                <p className="text-gray-600 leading-relaxed">
                    Shopping with us means you have access to the latest trends and
                    innovations in footwear, all from the comfort of your home. Our
                    user-friendly online platform allows you to easily navigate through
                    categories, find detailed product information, and enjoy special
                    promotions. With our commitment to exceptional customer service and
                    fast, reliable delivery across India, you can trust us to deliver your
                    chosen pair right to your doorstep swiftly and securely.
                </p>
            </div>

            {/* Feature highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12">
                {[
                    { icon: "🚚", title: "Free Delivery", desc: "Across India" },
                    { icon: "🔄", title: "Easy Returns", desc: "7-day policy" },
                    { icon: "⭐", title: "Top Brands", desc: "Curated selection" },
                ].map((item, i) => (
                    <div key={i} className="text-center p-6 bg-gray-50 rounded-xl border border-gray-100">
                        <span className="text-2xl">{item.icon}</span>
                        <p className="font-semibold text-gray-900 mt-2 text-sm">{item.title}</p>
                        <p className="text-gray-400 text-xs mt-1">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default About;
