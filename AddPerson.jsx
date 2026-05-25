import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './AddPerson.css';

const AddPerson = () => {
    return (
        <div className="container mt-5">
            <div className="add-person-container">
                <h1 className="mb-4">Add a New Person</h1>
                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="First Name"
                            name="firstName"
                        />
                    </div>
                    <div className="mb-3">
                        <input
                            type="text"
                            className="form-control form-control-lg"
                            placeholder="Last Name"
                            name="lastName"
                        />
                    </div>
                    <div className="mb-4">
                        <input
                            type="number"
                            className="form-control form-control-lg"
                            placeholder="Age"
                            name="age"
                        />
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg w-100">
                        Submit
                    </button>

            </div>
        </div>
    );
};

export default AddPerson;