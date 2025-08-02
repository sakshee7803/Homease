import React from "react";
import "./ExploreMenu.css";
import { menu_list } from "../../assets/frontend_assets/assets";

const ExploreMenu = ({ category, setCategory }) => {
  return (
    <div className="explore-services" id="explore-services">
      <h1>Explore our Services</h1>
      <p className="explore-services-text">
        Explore our services page to discover a wide range of home solutions
        designed to meet your needs. From meticulous cleaning and skilled
        painting to reliable plumbing and expert carpentry, we offer everything
        to ensure your home remains in top shape. Each service is performed by
        qualified professionals who prioritize quality and customer
        satisfaction. Browse through our offerings, find the perfect service for
        your requirements, and let us help you create a comfortable and
        beautiful living space!
      </p>
      <div className="explore-services-list">
        {menu_list.map((item, index) => {
          return (
            <div
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "All" : item.menu_name
                )
              }
              key={index}
              className="explore-services-list-item"
            >
              <img
                className={category === item.menu_name ? "active" : ""}
                src={item.menu_image}
                alt=""
              />
              <p>{item.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr />
    </div>
  );
};

export default ExploreMenu;
