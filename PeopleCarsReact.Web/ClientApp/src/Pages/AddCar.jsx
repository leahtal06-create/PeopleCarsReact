import axios from "axios";
import React from "react";
import withRouter from '../withRouter';

class AddCar extends React.Component {
    state = {
        car: {
            make: '',
            model: '',
            year: '',
            personId: ''
        }
    }

    componentDidMount() {
        const personId = this.props.params?.personId;
        console.log('PersonId from URL:', personId);

        if (personId) {
            this.setState({
                car: {
                    ...this.state.car,
                    personId: parseInt(personId)
                }
            });
        }
    }

    onTextChange = e => {
        const copy = { ...this.state.car };
        copy[e.target.name] = e.target.value;
        this.setState({ car: copy });
    }

    onSubmitClick = async () => {
        console.log('Submitting:', this.state.car);
        await axios.post('/api/cars', this.state.car);
        this.props.navigate('/');
    }

    render() {
        const { make, model, year } = this.state.car;
        return (
            <div className="row">
                <div className="col-md-6 offset-md-3 card bg-light p-4" style={{ marginTop: 200 }}>
                    <input type="text" onChange={this.onTextChange} value={make} name='make' className="form-control" placeholder="Make" />
                    <br />
                    <input type="text" onChange={this.onTextChange} value={model} name='model' className="form-control" placeholder="Model" />
                    <br />
                    <input type="text" onChange={this.onTextChange} value={year} name='year' className="form-control" placeholder="Year" />
                    <br />
                    <button onClick={this.onSubmitClick} className="btn btn-primary btn-block">Submit</button>
                </div>
            </div>
        )
    }
}
    
export default withRouter(AddCar);