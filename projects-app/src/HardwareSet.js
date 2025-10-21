import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';

function HardwareSet({ hwSet }) {
  const [quantity, setQuantity] = useState('');

  const handleInputChange = (event) => {
    setQuantity(event.target.value);
  };

  return (
    <div className="hw-set">
      <span>{hwSet.name}: {hwSet.checkedOut}/{hwSet.total}</span>
      <TextField
        label="Enter qty"
        variant="outlined"
        size="small"
        value={quantity}
        onChange={handleInputChange} 
        style={{ margin: '0 10px' }}
      />
      <Button variant="outlined" size="small" style={{ marginRight: '5px' }}>Check In</Button>
      <Button variant="outlined" size="small">Check Out</Button>
    </div>
  );
}

export default HardwareSet;