
import React, { useEffect, useState } from "react";
import { data, useParams } from "react-router-dom";
import PublicLayout from "../components/PubicLayout";
import "../styles/track.css";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const TrackOrder = () => {
    const [orderNumber, setOrderNumber] = useState('');
    const [trackingData, setTrackingData] = useState([]);
    const { paramOrderNumber } = useParams()


    useEffect(() => {

        if (paramOrderNumber) {
            setOrderNumber(paramOrderNumber);
            handleTrack(paramOrderNumber);
        }


    }, [paramOrderNumber]);
    const handleTrack = async (orderNum) => {
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/track_order/${orderNum}/`)

            if (response.ok) {


                const data = await response.json();
                setTrackingData(data);
            }
            else {
                toast.error("Order not found or not place")
            }
        } catch (error) {
            toast.error("Somethingg wrong")
        }

    }
    return (
        <PublicLayout>
            {/* Hero Section */}
            <ToastContainer position="top-center" autoClose={2000} />
            <div className="container mt-4" >
                <h3 className="mb-4"><i className="fas fa-map-marker-alt"> </i>Track Your Order</h3>
                <div className="input-group mb-3 shadow-sm">
                    <span className="input-group-text bg-white"> <i className="fas fa-receipt text-muted"> </i>

                    </span>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Order Number"
                        value={orderNumber}
                        onChange={(e) => setOrderNumber(e.target.value)}

                    />
                </div>
                <button onClick={() => handleTrack(orderNumber)} className="btn btn-primary">
                    <i className="fas fa-truck"></i> Track

                </button>


                {trackingData.length >= 0 && (
                    <div className="card p-4 shadow-sm rounded-4 border-0">
                        <h5 className=" mb-4 text-primary">
                            <i className="fas fa-stream me-1"></i>Order Status Timeline</h5>
                        <div className="d-flex">
                            {trackingData.map((entry, index) => (
                                <div key={index}>
                                    <div className=" icon bg-primary">
                                        <i className="fas fa-check"></i>
                                    </div>
                                    <small className="fw-bold">{entry.status} </small>
                                    <small className="text-muted">{new Date(entry.status_date).toLocaleDateString()}</small>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </PublicLayout>
    )
}
export default TrackOrder