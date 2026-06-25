import React from 'react';
import Btn from './Btn'; 
import Num from './Num'; 

function App() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Счетчик Zustand</h1>
      
      <Num /> {}
      
      <Btn /> 
    </div>
  );
}

export default App;