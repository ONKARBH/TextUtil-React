import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar(props) {
  return (
    <nav className={`navbar navbar-expand-lg ${props.darkMode ? 'bg-dark navbar-dark' : 'bg-light navbar-light'}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">{props.title}</Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link" href="/">Home</a>
            </li>
            {/* <li className="nav-item">
              <Link className="nav-link" to="/about">{props.About_TextUtils}</Link>
            </li> */}
          </ul>

          <div className="form-check form-switch mx-3">
            <input
              className="form-check-input"
              type="checkbox"
              id="flexSwitchCheckDefault"
              onClick={props.toggleMode}
            />
            <label
              className={`form-check-label ${props.darkMode ? 'text-light' : 'text-dark'}`}
              htmlFor="flexSwitchCheckDefault"
            >
              {props.darkMode ? 'Disable Dark Mode' : 'Enable Dark Mode'}
            </label>
          </div>
        </div>
      </div>
    </nav>
  );
}
