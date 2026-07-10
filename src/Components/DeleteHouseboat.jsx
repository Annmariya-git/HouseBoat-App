import React from 'react'
import NavHouseboat from './NavHouseboat'

const DeleteHouseboat = () => {
  return (
    <div>
        <NavHouseboat />
        <div className="container">
            <div className="row">
                <div className="col-col-12 col-sm-12 col-md-12 col-lg-12 col-xl-12 col-xxl-12">
                    <div className="row">
                        <div className="col-col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                            <label htmlFor="" className="form-label">HouseBoatID</label>
                            <input type="text" className="form-control" />
                        </div>
                        <div className="col-col-12 col-sm-12 col-md-6 col-lg-6 col-xl-6 col-xxl-6">
                            <br />
                            <button className="btn btn-success">Delete</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default DeleteHouseboat