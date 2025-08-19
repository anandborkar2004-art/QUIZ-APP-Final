import React, { useState } from 'react';
import { Form, Button, Message, Container } from 'semantic-ui-react';
import PropTypes from 'prop-types';
import { db } from '../firebase/firebaseConfig'; 
import { collection, addDoc } from 'firebase/firestore'; 

const UserInfoForm = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [className, setClassName] = useState('');
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!name || !rollNumber || !className) {
      setError({ message: 'Please fill in all fields.' });
      return;
    }

    setIsSubmitting(true);
    try {
      // Add a new document with a generated id
      const docRef = await addDoc(collection(db, "users_1"), { // Change 'users' to your desired collection name
        name: name,
        rollNumber: rollNumber,
        className: className
      });
      console.log("Document written with ID: ", docRef.id);
        // Pass user info to the parent component's onSubmit
        onSubmit({ name, rollNumber, className });
        //Clear form
        setName('');
        setRollNumber('');
        setClassName('');
    } catch (e) {
      setError({ message: 'Error adding document: ' + e.message });
      console.error("Error adding document: ", e);
    } finally {
      setIsSubmitting(false); // Set submitting to false
    }
  };

  return (
    <Container
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: 'calc(100vh - 50px)',
      }}
    >
      <div
        style={{
          border: '2px solid black',
          padding: '20px',
          borderRadius: '5px',
          width: '400px'
        }}
      >
        <h2 style={{textAlign:'center', fontWeight:'bold',color:'blue',backgroundColor:'black'}}>Enter your details</h2>
        <Form onSubmit={handleSubmit} error={!!error}>
          <Form.Field>
            <label>Name</label>
            <input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Field>
          <Form.Field>
            <label>Roll Number</label>
            <input
              placeholder="Roll Number"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
            />
          </Form.Field>
          <Form.Field>
            <label>Class</label>
            <input
              placeholder="Class"
              value={className}
              onChange={(e) => setClassName(e.target.value)}
            />
          </Form.Field>
          {error && (
            <Message error header="Error" content={error.message} />
          )}
          <Button
            type="submit"
            disabled={isSubmitting}
            style={{ backgroundColor: isSubmitting ? 'lightblue' : '' }}
          >
            Submit
          </Button>
        </Form>
      </div>
    </Container>
  );
};

UserInfoForm.propTypes = {
  onSubmit: PropTypes.func.isRequired,
};

export default UserInfoForm;

