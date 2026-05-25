import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import AddPerson from './Pages/AddPerson';
import AddCar from './Pages/AddCar';
import DeleteCarsPage from './Pages/DeleteCars';

const App = () => {
    return (
        <Layout>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/addPerson' element={<AddPerson />} />
                <Route path='/addCar/:personId' element={<AddCar />} />
                <Route path='/deleteCars/:personId' element={<DeleteCarsPage />} />
            </Routes>
        </Layout>
    );
}

export default App;