export const Filter = ({ value, onChange }) => (
  <label style={{ display: 'block', marginBottom: '15px' }}>
    Find contacts by name <br />
    <input type="text" value={value} onChange={onChange} />
  </label>
);

