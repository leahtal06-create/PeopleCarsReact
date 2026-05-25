import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';


class Home extends Component {
    state = {
        people: [],
        loading: false
    }
    componentDidMount() {
        this.loadPeople();
    }

    loadPeople = async () => {
        this.setState({ loading: true });
        let { data } = await axios.get('/api/people');
        this.setState({ people: data, loading: false });

        const peopleWithCarCounts = await Promise.all(
            data.map(async (person) => {
                const carsResponse = await axios.get(`/api/cars/person/${person.id}`);
                return { ...person, carCount: carsResponse.data.length };
            }
            )
        );
    }
    render() {
        const { people, loading } = this.state;
        return (
            <div className="container mt-3">
                <div className="table-responsive">
                    <table className="table table-striped table-bordered">
                        <thead className="table-dark">
                            <tr>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Age</th>
                                <th>Car Count</th>
                                <th>Add Car</th>
                                <th>Delete Cars</th>
                            </tr>
                        </thead>
                        <tbody>
                            {people.map(person => (
                                <tr key={person.id}>
                                    <td>{person.firstName}</td>
                                    <td>{person.lastName}</td>
                                    <td>{person.age}</td>
                                    <td className="text-center">{person.carCount || 0}</td>
                                    <td className="text-center">
                                        <Link
                                            to={`/addCar/${person.id}`}
                                            className="btn btn-primary btn-sm"
                                        >
                                            Add Car
                                        </Link>
                                    </td>
                                    <td className="text-center">
                                        <Link
                                            to={`/deleteCars/${person.id}`}
                                            className="btn btn-danger btn-sm"
                                        >
                                            Delete Cars
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }
}

export default Home;