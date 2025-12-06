import React from 'react' 

const Navbar = () => {
  return (
   <nav className="navbar navbar-expand-lg navbar-dark bg-dark p-3">
      <div className="container">
        <a className="navbar-brand" href="#">DEEP NET SOFT</a>

        <ul className="navbar-nav ms-auto">
          <li className="nav-item"><a className="nav-link" href="#">Home</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Menu</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Reservation</a></li>
          <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar
