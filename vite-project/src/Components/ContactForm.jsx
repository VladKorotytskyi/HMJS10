import React from "react";

export class ContactForm extends React.Component {
  state = {
    name: '',
    number: '',
  };

  handleChange = e => {
    const { name, value } = e.currentTarget;
    this.setState({ [name]: value });
  };

  handleSubmit = e => {
    e.preventDefault();
    this.props.onSubmit(this.state.name, this.state.number);
    this.setState({ name: '', number: '' });
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit} style={{ border: '1px solid black', padding: '10px', width: '320px' }}>
        <label style={{ display: 'block', marginBottom: '10px' }}>
          Name <br />
          <input
            type="text"
            name="name"
            value={this.state.name}
            onChange={this.handleChange}
            title="Name may contain only letters, apostrophe, dash and spaces"
            required
          />
        </label>
        <label style={{ display: 'block', marginBottom: '10px' }}>
          Number <br />
          <input
            type="tel"
            name="number"
            value={this.state.number}
            onChange={this.handleChange}
            title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
            required
          />
        </label>
        <button type="submit">Add contact</button>
      </form>
    );
  }
}

