import React from "react";
import logo from "../assets/logo-GdqARQRt.png";
import { Link, NavLink } from "react-router";
import "./Navbar.css";
export default function Navbar() {
  return (
    <>
      <nav className=" navbar navbar-expand-md fixed-top" data-bs-theme="dark">
        <div className="container-fluid container-xxl mb-2 mb-md-0">
          <a
            className="navbar-brand d-flex align-items-center justify-content-center gap-3"
            href=""
          >
            <div>
              <img src={logo} alt="" />
            </div>
            <div className="d-flex flex-column">
              <span className="logo-title mb-0">عدسة</span>
              <span className="logo-description d-none d-sm-block mt-0">
                عالم التصوير الفوتوغرافي
              </span>
            </div>
          </a>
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
            <ul className="navbar-nav mx-auto p-2 mb-4 mb-md-0 mt-2 mt-0">
              <li className="nav-item">
                <NavLink
                  className="nav-link px-4 my-2 my-md-0"
                  aria-current="page"
                  to={"/"}
                >
                  الرئيسية
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link px-4 my-2 my-md-0 " to={"/blog"}>
                  المدونه
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link px-4 my-2 my-md-0" to={"/about"}>
                  من نحن
                </NavLink>
              </li>
            </ul>
            <div className="search-icon d-none d-md-block">
              <i class="fa-solid fa-magnifying-glass"></i>
            </div>
            <Link
              className="start-read rounded-5 text-decoration-none mx-md-2 mx-xxl-3"
              to={"/blog"}
            >
              ابدأ القراءة
            </Link>
          </div>
        </div>
      </nav>
    </>
  );
}
