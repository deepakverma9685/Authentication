import React, { useState } from 'react';

function RegisterPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState('');

  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    // TODO: Replace with your API endpoint
    const response = await fetch('/api/v1/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await response.json();
    console.log("check log", data);
    if (response.ok) {
      // Handle successful registration
    } else {
      setError('Registration failed');
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <input type="firstName" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="Fist Name" required />
        <input type="lastName" value={lastName} onChange={e => setLastName(e.target.value)} placeholder="Last Name" required />

        <button type="submit">Register</button>
      </form>
      {error && <p style={{color: 'red'}}>{error}</p>}
    </div>
  );
}

export default RegisterPage;
