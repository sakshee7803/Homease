import React from "react";
import "./Header.css";
import { assets } from "../../assets/frontend_assets/assets";

const Header = () => {
  return (
    <div className="header">
      <div className="header-contents">
        <h2>Book your services here....</h2>
        <p>Welcome to Homease! </p>
        <p>
          {" "}
          We make it easy for you to find trusted home services with just a few
          clicks. Whether you need cleaning, painting, shifting, plumbing, or
          repairs, we've got you covered. Simply choose the service you need,
          book a professional, and relax while we take care of the rest. With
          Homease, home maintenance has never been easier!
        </p>
        <button>View Services</button>
      </div>
    </div>
  );
};

export default Header;
