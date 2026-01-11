import React , { useState , useEffect} from "react";
import { BarChart, Bar , XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer} from'recharts';
// npm install rechart
const SalesBarChart =() =>
{

    const[data, setData] = useState([])

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/monthly_sales_summary/")
          .then((res) => res.json())
          .then((data) => {
            setData(data);
          })
          
      }, []);
    return(
        <div className="card p-3 shadow ">
            <h5 className="text-primary">
                Monthly Sale
            </h5>
            <ResponsiveContainer width = "100%" height ={300}>
                <BarChart data ={data}>
                    <CartesianGrid strokeDasharray="3 3"/>
                    <XAxis dataKey="month"/>
                    <YAxis/>
                    <Tooltip/>
                    <Bar dataKey="sales" fill="#00bfff" barSize={60}/>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
export default SalesBarChart