import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Container } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';
// Step: Provide your name here (or leave it empty "" to test the alternative message)
const firstName = "YourName";
function App() {
  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
      <Card style={{ width: '18rem', borderRadius: '15px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
<Image/>
<Card.Body>
  <Name/>
  <Price/>
  <Description/>
</Card.Body>

      </Card>
      <div className="mt-4 text-center">
<h3>{firstName ? `Hello, ${firstName}!` : "Hello there!"}</h3>
{firstName && (
<div className='mt-2'>
  <p>🌟 Welcome to your first React App! 🌟</p>
<img
src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="profile" 
              style={{ 
                borderRadius: '50%', 
                border: '3px solid #007bff', 
                width: '100px',
                height: '100px',
                backgroundColor: '#f0f0f0' // Adds a light gray background inside the circle
              }} 
            />
</div>
  )}

          
            
      </div>
      </Container>
  );
}
export default App;