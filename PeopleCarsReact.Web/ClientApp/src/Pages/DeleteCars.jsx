import React, { Component } from 'react';
import axios from 'axios';
import CarRow from '../components/car-row';
import withRouter from '../withRouter';
import { Link } from 'react-router-dom';


class DeleteCarsPage extends Component {
    state = {
        cars: [],
        isLoading: false,
    }

    componentDidMount = () => {
        this.refreshCars();
    }

    refreshCars = async () => {
        this.setState({ isLoading: true });
        const personId = this.props.params.personId;
        let { data } = await axios.get(`/api/cars/person/${personId}`);
        this.setState({ cars: data, isLoading: false });
    }

    onNoClick = () => {
        this.props.navigate('/');
    }

    onYesClick = async () => {
        const personId = this.props.params.personId;
        await axios.post(`/api/cars/deletecarsbypersonId?personId=${personId}`);
        this.props.navigate('/');
    }

    onClearClick = () => {
        this.setState({ searchText: '', searchCars: [] });
    }

    render() {
        return (
            <div>
                {this.state.isLoading && (<h1>Loading...</h1>)}
                {(this.state.cars.length > 0 && !this.state.isLoading) && (
                    <div className='row'>
                        <table className="table table-hover table-striped table-bordered mt-3">
                            <thead>
                                <tr>
                                    <th>Make</th>
                                    <th>Model</th>
                                    <th>Year</th>
                                </tr>
                            </thead>

                            <tbody>
                                {this.state.cars.map(c =>
                                    <CarRow
                                        key={c.id}
                                        car={c}
                                    />
                                )}
                            </tbody>
                        </table>
                        <h1>Are you sure you want to delete all of these cars?</h1>
                        <div className='col-md-4'>
                            <button onClick={this.onNoClick} className="btn btn-primary">No</button>
                            <button onClick={this.onYesClick} className="btn btn-danger">Yes</button>
                        </div>
                    </div>
                )}
                {(this.state.cars.length === 0 && !this.state.isLoading) && (
                    <div>
                        <h1>No cars found for this person</h1>

                        <Link to={`/addCar/${this.props.params.personId}`}>
                            <button className="btn btn-primary">
                                Add Car
                            </button>
                        </Link>
                    </div>
                )}
            </div>
        );
    }
}


export default withRouter(DeleteCarsPage);