import React from 'react';
import withRouter from '../withRouter';

function CarRow(props) {
    const { make, model, year } = props.car;
    return (
        <tr>
            <td>{make}</td>
            <td>{model}</td>
            <td>{year}</td>
        </tr>
    );
}

export default withRouter(CarRow);