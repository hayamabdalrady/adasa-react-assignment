import React from 'react'
import { Link } from "react-router";
import "./NotFound.css";
export default function NotFound() {
  return (
     <>
    <section className="not-found-section d-flex align-items-center justify-content-center text-center">
      <div className="container">
        <div className="not-found-content mx-auto">
          <h1 className="error-code">404</h1>

          <div className="sad-icon mx-auto my-4 d-flex align-items-center justify-content-center position-relative">
            <span className="dot-orange"></span>
            <span className="dot-yellow"></span>
            <div className="sad-circle d-flex align-items-center justify-content-center rounded-circle">
              <i className="fa-regular fa-face-frown"></i>
            </div>
          </div>

          <h2 className="error-title mb-3">عفواً! الصفحة غير موجودة</h2>
          <p className="error-desc mb-4">
            الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
          </p>

          <div className="error-actions d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 mb-5">
            <Link to="/" className="btn-home w-100 d-flex align-items-center justify-content-center gap-2 rounded-5 px-5 py-3">
              <i className="fa-solid fa-house"></i>
              الذهاب للرئيسية
            </Link>
            <Link to="/blog" className="btn-articles w-100 d-flex align-items-center justify-content-center gap-2 rounded-5 px-5 py-3">
              <i className="fa-regular fa-newspaper"></i>
              تصفح المقالات
            </Link>
          </div>

          <div className="helpful-links pt-4">
            <p className="mb-2">قد تجد هذه مفيدة:</p>
            <div className="d-flex align-items-center justify-content-center gap-3">
              <Link to="/blog">المدونة</Link>
              <span>•</span>
              <Link to="/about">من نحن</Link>
              <span>•</span>
              <Link to="/privacy">الخصوصية</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
     </>
  )
}
