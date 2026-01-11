import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PublicLayout from "../components/PubicLayout";
import "../styles/home.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { useWishlist } from "../context/WishlistControl";


const Wishlist = () => {
    const userId = localStorage.getItem('userId');
    const [wishlist, setWishlist] = useState([]);
    const { wishlistCount, setWishlistCount } = useWishlist();


    const fetchWishlist= async () => {
        if (userId) {
            const res = await fetch(`http://127.0.0.1:8000/api/wishlist/${userId}`)
            const data = await res.json();
            setWishlist(data);
        }
    }
    const removeFromWishlist = async (foodId) => {


        try {
            const response = await fetch(`http://127.0.0.1:8000/api/wishlist/remove/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    user_id: userId,
                    food_id: foodId,
                }),
            });
            if (response.ok) {

                const updateCount = await fetch(`http://127.0.0.1:8000/api/wishlist/${userId}`)
                const wishlistData = await updateCount.json();
                setWishlistCount(wishlistData.length);


                toast.success(" Remove from wishlist");
                fetchWishlist();
            }
            else {
                toast.error("Failed to update wishlist")
            }
        } catch (error) {
            toast.error("Somethingg wrong")
        }

    }

    useEffect(() => {

        fetchWishlist()


    }, [userId]);
    return (
        <PublicLayout>
            <div className="container py-5">
                <h2 className="row mt-4">My Wishlist</h2>
                <div className="row mt-4">
                    {wishlist.length === 0 ? (
                        <p className="text-center">No Item Wishlist</p>
                    ) : (
                        wishlist.map((item, index) => (
                            <div className="col-md-4 mb-4" key={item.index}>
                                <div className="card hovereffect">
                                    <div className="position-relative">
                                        <img
                                            src={`http://127.0.0.1:8000${item.image}`}
                                            className="card-img-top"
                                            style={{ height: "180px", objectFit: "cover" }}
                                            alt={item.item_name}
                                        />
                                        {/* wishlist heart in img  */}
                                        <i className="fas fa-heart heart-anim position-absolute top-0 end-0 m-2 text-danger"
                                            style={{
                                                cursor: "pointer",
                                                background: "white",
                                                fontSize: "18px",       // Kích thước icon
                                                borderRadius: "50%",
                                                width: "35px",          // Chiều rộng hình tròn
                                                height: "35px",         // Chiều cao hình tròn (bằng chiều rộng)
                                                display: "flex",        // Sử dụng Flexbox
                                                alignItems: "center",    // Căn giữa theo chiều dọc
                                                justifyContent: "center", // Căn giữa theo chiều ngang
                                            }}
                                            onClick={() => removeFromWishlist(item.food_id)}
                                        > </i>
                                    </div>
                                    <div className="card-body">
                                        <h5 className="card-title">
                                            <Link to={`/food/${item.food_id}`}>{item.item_name}</Link>
                                        </h5>
                                        <p className="card-text text-muted">
                                            {item.item_description?.slice(0, 40)}...
                                        </p>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span className="fw-bold">{item.item_price} VND</span>
                                            {item.is_available ? (
                                                <Link
                                                    to={`/food/${item.food_id}`}
                                                    className="btn btn-outline-primary btn-sm"
                                                >
                                                    <i className="fas fa-shopping-basket me-1"></i>
                                                    Order Now
                                                </Link>
                                            ) : (
                                                <button
                                                    className="btn btn-outline-secondary btn-sm"
                                                    disabled
                                                    title="This food item is not available right now. Please try again later."
                                                >
                                                    <i className="fas fa-times-circle me-1"></i>
                                                    Currently Unavailable
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </PublicLayout>
    )

}
export default Wishlist