import React , { useState , useEffect} from "react";

const TopProducts = () =>
{
    const[topFoods, setTopFoods] = useState([])
    
        useEffect(() => {
            fetch("http://127.0.0.1:8000/api/top_selling_foods/")
              .then((res) => res.json())
              .then((data) => {
                setTopFoods(data);
              })
              
          }, []);
    return(
        <div className="card p-3 shadow">
            <div className="card-header bg-success text-white">
                <i className='fas fa-star me-2'> </i>Top 5 Selling Foods

            </div>

            <div className="card-body p-0">
                <table className="table table-bordered">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Food Item</th>
                            <th>Total Sold</th>
                        </tr>
                    </thead>
                    <tbody>
              {topFoods.length === 0 ? (
                <tr>
                   <td colSpan="3" className="text-center">Loading...</td>
                </tr>
              ) : (
                topFoods.map((food, index) => (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    {/* food__item_name là do Backend dùng hàm .values() tạo ra */}
                    <td className="fw-bold">{food.food__item_name}</td>
                    {/* total_sold là do Backend dùng hàm .annotate() tạo ra */}
                    <td className="text-center fw-bold text-success">
                        {food.total_sold}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
                </table>
            </div>
            
            
        </div>
    )
}
export default TopProducts