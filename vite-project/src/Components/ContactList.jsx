export const ContactList = ({ contacts, DeleteContact }) => (
  <ul>
    {contacts.map(({ id, name, number }) => (
      <li key={id} style={{ marginBottom: '8px' }}>
        {name}: {number}
        <button 
          onClick={() => DeleteContact(id)} 
          style={{ marginLeft: '10px' }}
        >
          Delete
        </button>
      </li>
    ))}
  </ul>
);

