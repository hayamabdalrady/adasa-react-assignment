import React from "react";
import "./Home.css";
import { Link } from "react-router";
import postsData from "../data/posts.json";
import photographer1 from "../assets/photographer1.jpg";
import photographer2 from "../assets/photographer2.jpg";
import photographer3 from "../assets/photographer3.jpg";
export default function Home() {
  const postsList = postsData.posts ? postsData.posts : postsData;
  const featuredPosts = postsList.filter(function (post) {
    return post.featured;
  });
  const latestPosts = postsData.posts
  .filter(function (post) {
    return post.featured === false;
  })
  .slice(0, 3);
  return (
    <>
      <section className="hero-section d-flex align-items-center text-center">
        <div className="container">
          <div className="hero-content mx-auto">
            <div className="hero-badge d-inline-flex align-items-center gap-2 mb-4 rounded-5">
              <span className="hero-dots">
                <i></i>
                <i className="second-dot"></i>
              </span>
              <span>مرحباً بك في عدسة</span>
            </div>
            <h1 className="hero-title mb-3">
              اكتشف <span>فن</span>
              <br />
              التصوير الفوتوغرافي
            </h1>
            <p className="hero-desc mx-auto mb-4">
              انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
            </p>
            <div className="hero-actions d-flex flex-column flex-sm-row align-items-center justify-content-center gap-3 mb-5">
              <Link
                to="/blog"
                className="hero-btn-primary w-100 d-flex align-items-center justify-content-center gap-2 rounded-5 px-5 py-3"
              >
                استكشف المقالات
                <i className="fa-solid fa-arrow-left"></i>
              </Link>
              <Link
                to="/about"
                className="hero-btn-secondary w-100 d-flex align-items-center justify-content-center gap-2 rounded-5 px-5 py-3"
              >
                <i className="fa-solid fa-circle-info"></i>
                اعرف المزيد
              </Link>
            </div>
            <div className="row g-3 justify-content-center hero-stats-row">
              <div className="col-6 col-md-3">
                <div className="stat-card">
                  <i className="fa-regular fa-newspaper stat-icon"></i>
                  <div className="stat-number">50+</div>
                  <div className="stat-label">مقالة</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-card">
                  <i className="fa-solid fa-users stat-icon"></i>
                  <div className="stat-number">+10 ألف</div>
                  <div className="stat-label">قارئ</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-card">
                  <i className="fa-regular fa-folder stat-icon"></i>
                  <div className="stat-number">4</div>
                  <div className="stat-label">تصنيفات</div>
                </div>
              </div>
              <div className="col-6 col-md-3">
                <div className="stat-card">
                  <i className="fa-solid fa-pen-nib stat-icon"></i>
                  <div className="stat-number">6</div>
                  <div className="stat-label">كاتب</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="featured-section py-5 mb-5">
        <div className="container">
          <div className="featured-top d-flex flex-wrap justify-content-between align-items-end gap-3 mb-5">
            <div>
              <div className="featured-pill d-inline-flex align-items-center gap-2 mb-3 rounded-5">
                <span className="featured-pill-dots">
                  <i></i>
                  <i className="second-pill-dot"></i>
                </span>
                <span>مميز</span>
              </div>
              <h2 className="featured-heading mb-1">مقالات مختارة</h2>
              <p className="featured-sub mb-0">محتوى منتقى لبدء رحلة تعلمك</p>
            </div>

            <Link to="/blog" className="featured-view-all">
              عرض الكل
              <i className="fa-solid fa-chevron-left"></i>
            </Link>
          </div>

          <div className="featured-cards">
            {featuredPosts.map(function (post) {
              return (
                <Link
                  to={`/blog/${post.slug}`}
                  className="featured-card text-decoration-none"
                >
                  <div className="featured-card-media">
                    <img src={post.image} alt={post.title} />
                    <span className="featured-card-badge">
                      <i className="fa-solid fa-star"></i>
                      مميز
                    </span>
                  </div>

                  <div className="featured-card-body">
                    <div className="featured-card-meta">
                      <span className="featured-card-category rounded-5">
                        {post.category}
                      </span>
                      <span className="featured-card-time">
                        <i className="fa-regular fa-clock"></i>
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="featured-card-title">{post.title}</h3>
                    <p className="featured-card-excerpt">{post.excerpt}</p>

                    <div className="featured-card-footer">
                      <div className="featured-card-author">
                        <img src={post.author.avatar} alt={post.author.name} />
                        <div>
                          <strong>{post.author.name}</strong>
                          <small>{post.date}</small>
                        </div>
                      </div>

                      <span className="featured-card-link">
                        اقرأ المقال
                        <i className="fa-solid fa-arrow-left"></i>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
      <section className="topics-section py-5">
        <div className="container">
          <div className="text-center mb-5">
            <div className="topics-badge d-inline-flex align-items-center gap-2 mb-3 rounded-5">
              <span className="badge-dots">
                <i></i>
                <i></i>
              </span>
              <span>التصنيفات</span>
            </div>
            <h2 className="topics-title mb-2">استكشف حسب الموضوع</h2>
            <p className="topics-subtitle mb-0">
              اعثر على محتوى مصمم حسب اهتماماتك
            </p>
          </div>
          <div className="row g-4">
            <div className="col-6 col-md-3">
              <Link to="/blog?category=إضاءة" className="topic-card">
                <div className="topic-icon-box">
                  <i className="fa-solid fa-gear"></i>
                </div>
                <h3 className="topic-name">إضاءة</h3>
                <span className="topic-count">3 مقالة</span>
                <span className="topic-arrow">
                  <i className="fa-solid fa-chevron-left"></i>
                </span>
              </Link>
            </div>
            <div className="col-6 col-md-3">
              <Link to="/blog?category=بورتريه" className="topic-card">
                <div className="topic-icon-box">
                  <i className="fa-solid fa-user"></i>
                </div>
                <h3 className="topic-name">بورتريه</h3>
                <span className="topic-count">3 مقالة</span>
                <span className="topic-arrow">
                  <i className="fa-solid fa-chevron-left"></i>
                </span>
              </Link>
            </div>

            <div className="col-6 col-md-3">
              <Link to="/blog?category=مناظر طبيعية" className="topic-card">
                <div className="topic-icon-box">
                  <i className="fa-regular fa-image"></i>
                </div>
                <h3 className="topic-name">مناظر طبيعية</h3>
                <span className="topic-count">2 مقالة</span>
                <span className="topic-arrow">
                  <i className="fa-solid fa-chevron-left"></i>
                </span>
              </Link>
            </div>

            <div className="col-6 col-md-3">
              <Link to="/blog?category=تقنيات" className="topic-card">
                <div className="topic-icon-box">
                  <i className="fa-solid fa-sliders"></i>
                </div>
                <h3 className="topic-name">تقنيات</h3>
                <span className="topic-count">5 مقالة</span>
                <span className="topic-arrow">
                  <i className="fa-solid fa-chevron-left"></i>
                </span>
              </Link>
            </div>

            <div className="col-6 col-md-3">
              <Link to="/blog?category=معدات" className="topic-card">
                <div className="topic-icon-box">
                  <i className="fa-solid fa-gear"></i>
                </div>
                <h3 className="topic-name">معدات</h3>
                <span className="topic-count">3 مقالة</span>
                <span className="topic-arrow">
                  <i className="fa-solid fa-chevron-left"></i>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="latest-section py-5 mx-5">
      <div className="container">
        <div className="latest-top d-flex flex-wrap justify-content-between align-items-end gap-3 mb-5">
          <div>
            <div className="latest-pill d-inline-flex align-items-center gap-2 mb-3 rounded-5">
              <span className="latest-pill-dots">
                <i></i>
                <i className="second-latest-pill-dots"></i>
              </span>
              <span>الأحدث</span>
            </div>
            <h2 className="latest-heading mb-1">أحدث المقالات</h2>
            <p className="latest-sub mb-0">محتوى جديد طازج من المطبعة</p>
          </div>

          <Link to="/blog" className="latest-view-all">
            عرض جميع المقالات
            <i className="fa-solid fa-arrow-left"></i>
          </Link>
        </div>

        <div className="row g-4">
          {latestPosts.map(function (post) {
            return (
              <div className="col-12 col-md-6 col-lg-4">
                <article className="latest-card h-100">
                  <div className="latest-card-media">
                    <img src={post.image} alt={post.title} />
                    <span className="latest-card-category rounded-5">
                      {post.category}
                    </span>
                  </div>

                  <div className="latest-card-body">
                    <div className="latest-card-meta">
                      <span>
                        <i className="fa-regular fa-clock"></i>
                        {post.readTime}
                      </span>
                      <span>•</span>
                      <span>{post.date}</span>
                    </div>

                    <h3 className="latest-card-title">{post.title}</h3>
                    <p className="latest-card-excerpt">{post.excerpt}</p>

                    <div className="latest-card-footer">
                      <div className="latest-card-author">
                        <img src={post.author.avatar} alt={post.author.name} />
                        <div>
                          <strong>{post.author.name}</strong>
                          <small>{post.author.role}</small>
                        </div>
                      </div>

                      <Link
                        to={`/blog/${post.slug}`}
                        className="latest-card-arrow"
                        aria-label={post.title}
                      >
                        <i className="fa-solid fa-chevron-left"></i>
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
      <section className="newsletter py-5">
        <div className="container">
          <div className="newsletter-box mx-auto text-center">
            <div className="newsletter-icon d-flex align-items-center justify-content-center mx-auto mb-4">
              <i className="fa-regular fa-envelope"></i>
            </div>

            <h2 className="newsletter-title mb-3">
              اشترك في <span>نشرتنا الإخبارية</span>
            </h2>

            <p className="newsletter-desc mb-4 mx-auto">
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
              الإلكتروني
            </p>

            <form className="newsletter-form d-flex flex-column flex-sm-row align-items-center gap-3 mx-auto mb-4">
              <input
                type="email"
                placeholder="أدخل بريدك الإلكتروني"
                className="newsletter-input px-5 py-3"
                required
              />
              <button type="submit" className="newsletter-btn px-5 py-3">
                اشترك الآن
              </button>
            </form>

            <div className="newsletter-meta d-flex flex-wrap align-items-center justify-content-center gap-3">
              <div className="avatars-group d-flex align-items-center">
                <img src={photographer1} alt="مصور 1" />
                <img src={photographer2} alt="مصور 2" />
                <img src={photographer3} alt="مصور 3" />
              </div>
              <span>
                انضم لـ <strong className="text-white">+10,000</strong> مصور
              </span>
              <span>•</span>
              <span>بدون إزعاج</span>
              <span>•</span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
