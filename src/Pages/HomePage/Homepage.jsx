import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Homepage = () => {
    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();

    const products = [
        {
            id: 1,
            image: "https://th.bing.com/th/id/OIP.Q3IKhxfpdKkvQ_5OCl2ICwHaHa?w=173&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
            productName: "Travel Eye Mask with Ear Plugs",
            productType: "Travel",
            price: 15.99
        },
        {
            id: 2,
            image: "https://th.bing.com/th/id/OIP.MGs4D8Z2pbPqlXOqHxPHDgHaH4?w=175&h=186&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
            productName: "Fitness Smartwatch",
            productType: "Wearable Tech",
            price: 99.99
        },
        {
            id: 3,
            image: "https://th.bing.com/th/id/OIP.utyUgRhAZCuwKxfbGQKc7wHaHW?w=188&h=187&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
            productName: "Gaming Headset",
            productType: "Gaming",
            price: 49.99
        },
        {
            id: 4,
            image: "https://th.bing.com/th/id/OIP.yN5fEjYChd4Gc9R700oUiQHaHa?w=200&h=200&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
            productName: "Cranberry Orange Oatmeal",
            productType: "Food - Breakfast",
            price: 2.49
        },
        {
            id: 5,
            image: "https://th.bing.com/th/id/OIP.WhyZrBmnTqiRSQy72Rd8NQHaGz?w=211&h=194&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
            productName: "Noise Cancelling Earbuds",
            productType: "Audio",
            price: 59.99
        },
        {
            id: 6,
            image: "https://th.bing.com/th/id/OIP.KRNyJUw4rNlsl96sF7CmjQHaFj?w=217&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=",
            productName: "Wireless Bluetooth Speaker",
            productType: "Audio",
            price: 39.99
        },
        {
            id: 7,
            image: "https://th.bing.com/th/id/OIP.dFkNtMqfV4OyaCm2dEHErgHaHa?w=169&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
            productName: "Laptop Backpack",
            productType: "Travel Gear",
            price: 45.00
        },
        {
            id: 8,
            image: "https://th.bing.com/th/id/OIP.TM60-6zQz5E0zgwHSqHUGAHaHa?w=164&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
            productName: "DSLR Camera",
            productType: "Electronics",
            price: 499.99
        },
        {
            id: 9,
            image: "https://th.bing.com/th/id/OIP._1HdprS91QjDO3Ls9HhWmgHaE8?w=199&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
            productName: "Running Shoes",
            productType: "Sportswear",
            price: 69.99
        },
        {
            id: 10,
            image: "https://th.bing.com/th/id/OIP.hBYvfz5bb8ZNWjAVsCt8jQHaFS?w=294&h=210&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3 ",
            productName: "Wireless Keyboard & Mouse Combo",
            productType: "Computer Accessories",
            price: 29.99
        }
    ];

    const addToCart = (product) => {
        setCart((prevCart) => [...prevCart, product]);
    };

    const handleLogout = () => {
        alert("Logged out successfully!");
        navigate("/");
    };

    const filteredProducts = products.filter((p) =>
        p.productName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <section style={{ textAlign: "center", marginTop: "20px" }}>

            <div style={{ marginBottom: "20px" }}>
                <button onClick={handleLogout}>Logout</button>
            </div>


            <div>
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                />
            </div>


            <div style={{ marginTop: "30px" }}>
                <h2>Your Cart ({cart.length} items)</h2>
            </div>

            <div style={{ marginTop: "20px" }}>
                {filteredProducts.map((product) => (
                    <div key={product.id} style={{ marginBottom: "15px" }}>
                        <img src={product.image} alt={product.productName} width="150" />
                        <h3>{product.productName}</h3>
                        <p>{product.productType}</p>
                        <p>${product.price}</p>
                        <button onClick={() => addToCart(product)}>Buy Now</button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Homepage;
