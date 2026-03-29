import React, { Component } from 'react';
import './App.css';

class App extends Component {
  // State containing Person object and shows boolean
  state = {
    person: {
      fullName: "Tyrion Lannister",
      bio: "The youngest son of Lord Tywin Lannister, known for his wit, intelligence, and love for wine and books. He serves as the Hand of the Queen to Daenerys Targaryen.",
      imgSrc: "https://img.freepik.com/free-vector/isolated-young-handsome-man-different-poses-white-background-illustration_632498-859.jpg?semt=ais_incoming&w=740&q=80", // Ensure this path is correct and the image exists
      profession: "Hand of the Queen / Writer / Strategist"
    },
    shows: false, // Controls visibility of person's profile
    mountedTime: 0, // Track time since component mounted
    intervalId: null // Store interval ID for cleanup
  };

  // Lifecycle method: called after component is mounted for the first time
  componentDidMount() {
    console.log("Component mounted at: ", new Date().toLocaleTimeString());
    
    // Store the mount timestamp
    const mountTimestamp = Date.now();
    
    // Set up interval to update time every second
    const intervalId = setInterval(() => {
      const elapsedSeconds = Math.floor((Date.now() - mountTimestamp) / 1000);
      this.setState({ mountedTime: elapsedSeconds });
    }, 1000);
    
    // Store interval ID for cleanup
    this.setState({ intervalId });
  }

  // Lifecycle method: cleanup before component is removed
  componentWillUnmount() {
    // Clear the interval to prevent memory leaks
    if (this.state.intervalId) {
      clearInterval(this.state.intervalId);
      console.log("Interval cleared - Component unmounted");
    }
  }

  // Method to toggle the shows state
  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  };

  // Format time display (seconds to minutes:seconds)
  formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>Person Profile App</h1>
          
          {/* Button to toggle profile visibility */}
          <button onClick={this.toggleShow} className="toggle-btn">
            {shows ? "Hide Profile" : "Show Profile"}
          </button>

          {/* Display time interval since component was mounted */}
          <div className="timer">
            <p>⏱️ Time since component mounted: <strong>{this.formatTime(mountedTime)}</strong></p>
            <small>({mountedTime} seconds)</small>
          </div>

          {/* Conditionally render person's profile when shows is true */}
          {shows && (
            <div className="profile-card">
              <h2>Person Profile</h2>
              
              {/* Display profile image */}
              <div className="profile-image">
                <img src={person.imgSrc} alt={person.fullName} />
              </div>
              
              {/* Display person details */}
              <div className="profile-details">
                <p><strong>Full Name:</strong> {person.fullName}</p>
                <p><strong>Profession:</strong> {person.profession}</p>
                <p><strong>Bio:</strong></p>
                <p className="bio-text">{person.bio}</p>
              </div>
            </div>
          )}

          {/* Message when profile is hidden */}
          {!shows && (
            <div className="hidden-message">
              <p>👤 Profile is hidden. Click "Show Profile" to view person details.</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;