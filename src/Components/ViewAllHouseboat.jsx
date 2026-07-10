import React, { useEffect, useState } from "react";
import NavHouseboat from "./NavHouseboat";
import axios from "axios";

const ViewAllHouseboat = () => {
    const [data,changeData] = useState([])

    const fetchdata = () => {
        axios.get("https://raw.githubusercontent.com/anishpdm/demo-json-api/refs/heads/main/houseboat.json").then(
            (response) => {
                changeData(response.data)
            }
        ).catch()
    }
    useEffect(
        () => {
            fetchdata()
        }
    )

    return (
        <div>
            <NavHouseboat />
            <div className="container mt-4">
                <div className="row g-4">
                    {data.map((value, index) => (
                        <div className="col-12 col-sm-6 col-md-6 col-lg-3">
                            <div className="card h-100 shadow-sm">
                                <img
                                    src={value.image}
                                    alt="Allepy"
                                    style={{ height: "220px", objectFit: "cover" }}
                                />
                                <div className="card-body">
                                    <h5 className="card-title"></h5>
                                    <p><b>BoatID:</b>{value.boatId}</p>
                                    <p><b>:BoatName</b>{value.boatName}</p>
                                    <p><b>Category:</b>{value.category}</p>
                                    <p><b>Bedrooms:</b>{value.bedrooms}</p>
                                    <p><b>Capacity:</b>{value.capacity}</p>
                                    <p><b>AcType:</b>{value.acType}</p>
                                    <p><b>pricePerNight:</b>{value.pricePerNight}</p>
                                    <p><b>Boute:</b>{value.route}</p>
                                    <p><b>BuiltYear:</b>{value.builtYear}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>


    )
}

export default ViewAllHouseboat;