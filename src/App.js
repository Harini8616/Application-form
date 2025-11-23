import { Route, Routes } from 'react-router-dom';
import './css/App.css';
import Register from './components/Register';
import Application from './components/Application';
import Submission from './components/Submission';


function App() {
  return (
    <div className="App">
      <Routes>
        <Route path='/' element={<Register />}></Route>
        <Route path='/application' element={<Application />}></Route>
        <Route path='/submission' element={<Submission />}></Route>
      </Routes>
    </div>
  );
}

export default App;
