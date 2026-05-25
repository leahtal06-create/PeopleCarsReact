import React from 'react';
import { Link } from 'react-router-dom';

function PersonRow(props) {
    const { firstName, lastName, age, id } = props.person;

    return (
        <tr>
            <td>
                <div className='d-flex justify-content-center align-items-center'>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Age</th>
                    <th>Car count</th>
                    <th>Add Car</th>
                    <th>Delete Car</th>
                </div>
            </td>
            <td>{firstName}</td>
            <td>{lastName}</td>
            <td>{age}</td>
        </tr>
    );
}

export default PersonRow;