import React from "react";
import "./Footer.css";
import { Link } from "react-router";
export default function Footer() {
  return (
    <>
      <footer>
        <div className="footer mt-5">
          <div className="container-fluid container-xxl">
            <div className=" row g-5 py-5 px-2 px-xxl-3">
              <div className="col-md-6 col-lg-3">
                <div className="brand-logo d-flex align-items-center gap-2">
                  <div className="brand-letter d-flex align-items-center justify-content-center">
                    <span className="text-white fw-bold">ع</span>
                  </div>
                  <span>عدسة</span>
                </div>
                <p className="descripe my-4">
                  مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار
                  المحترفين ونصائح عملية لتطوير مهاراتكم.
                </p>
                <div className="social-links">
                  <a
                    href="https://x.com/adasah"
                    target="blank"
                    className=" ms-2"
                  >
                    <i className="fa-brands fa-x-twitter"></i>
                  </a>
                  <a
                    href="https://github.com/adasah"
                    target="blank"
                    className=" ms-2"
                  >
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/adasah"
                    target="blank"
                    className=" ms-2"
                  >
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                  <a
                    href="https://www.youtube.com/@adasah"
                    target="blank"
                    className=" ms-2"
                  >
                    <i className="fa-brands fa-youtube"></i>
                  </a>
                </div>
              </div>
              <div className="col-md-6 col-lg-3">
                <h3 className="links-title d-flex align-items-center gap-2 mb-4">
                  <span className="rounded-3"></span>
                  استكشف
                </h3>
                <ul className="list-unstyled pe-1">
                  <li className="mb-3">
                    <Link to={"/"} className="text-decoration-none">
                      <i className="fa-solid fa-chevron-left"></i>
                      الرئيسية
                    </Link>
                  </li>
                  <li className="mb-3">
                    <Link to={"blog"} className="text-decoration-none">
                      <i className="fa-solid fa-chevron-left"></i>
                      المدونة
                    </Link>
                  </li>
                  <li className="mb-3">
                    <Link to={"/about"} className="text-decoration-none">
                      <i className="fa-solid fa-chevron-left"></i>
                      من نحن
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-md-6 col-lg-3">
                <h3 className="links-title d-flex align-items-center gap-2 mb-4">
                  <span></span>
                  التصنيفات
                </h3>
                <ul className="links-list list-unstyled pe-1">
                  <li className="mb-3">
                    <Link to={"/blog?category=إضاءة"} className="text-decoration-none">
                      <i className="fa-solid fa-chevron-left"></i>
                      إضاءة
                    </Link>
                  </li>
                  <li className="mb-3">
                    <Link to={"/blog?category=بورتريه"} className="text-decoration-none">
                      <i className="fa-solid fa-chevron-left"></i>
                      بورتريه
                    </Link>
                  </li>
                  <li className="mb-3">
                    <Link to={"/blog?category=مناظر طبيعية"} className="text-decoration-none">
                      <i className="fa-solid fa-chevron-left"></i>
                      مناظر طبيعية
                    </Link>
                  </li>
                  <li className="mb-3">
                    <Link to={"/blog?category=تقنيات"} className="text-decoration-none">
                      <i className="fa-solid fa-chevron-left"></i>
                      تقنيات
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="col-md-6 col-lg-3">
                <h3 className="links-title d-flex align-items-center gap-2 mb-4">
                  <span className="dd"></span>
                  ابقى على اطلاع
                </h3>
                <p className="descripe  my-4">
                  اشترك للحصول على أحدث المقالات والتحديثات.
                </p>
                <form className="d-flex flex-column gap-3">
                  <div>
                    <input
                      type="email"
                      placeholder="ادخل بريدك الالكتروني"
                      className="form-email w-100"
                    />
                  </div>
                  <button type="submit" className="form-submit w-100">
                    اشترك
                  </button>
                </form>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="container-fluid container-xxl">
              <div className="d-flex flex-column flex-md-row align-items-center justify-content-between px-5 py-4">
                <p>
                  © 2026 عدسة. صنع بكل <i className="fa-solid fa-heart"></i>جميع
                  الحقوق محفوظة.
                </p>
                <div className="d-flex align-items-center gap-4">
                  <Link to={"/privacy"}>
                    سياسة الخصوصية
                  </Link>
                  <Link to={"/terms"}>
                    شروط الخدمة
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
