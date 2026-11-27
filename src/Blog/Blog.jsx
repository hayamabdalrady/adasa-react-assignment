import React, { useState } from "react";
import { Link } from "react-router";
import postsData from "../data/posts.json";
import "./Blog.css";
export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState("الكل");
  const [searchTerm, setSearchTerm] = useState("");

  const allPosts = postsData.posts;
  const categoriesList = [
    "الكل",
    "إضاءة",
    "بورتريه",
    "مناظر طبيعية",
    "تقنيات",
    "معدات",
  ];

  const cleanSearch = searchTerm.trim().toLowerCase();

  const filteredPosts = allPosts.filter(function (post) {
    const matchesCategory =
      selectedCategory === "الكل" || post.category === selectedCategory;

    const matchesSearch =
      cleanSearch === "" ||
      post.title.toLowerCase().includes(cleanSearch) ||
      post.excerpt.toLowerCase().includes(cleanSearch) ||
      post.category.toLowerCase().includes(cleanSearch) ||
      post.author.name.toLowerCase().includes(cleanSearch);

    return matchesCategory && matchesSearch;
  });
  return (
    <>
      <main className="blog-page">
        <section className="blog-section d-flex align-items-center text-center">
          <div className="container">
            <div className="blog-content mx-auto">
              <div className="blog-badge d-inline-flex align-items-center gap-2 mb-4 rounded-5">
                <span className="blog-dots">
                  <i className="dot"></i>
                  <i class="fa-regular fa-newspaper"></i>
                </span>
                <span>مدونتنا</span>
              </div>
              <h1 className="blog-title mb-3">
                اسكتشف <span>مقالاتنا</span>
              </h1>
              <p className="blog-desc mx-auto mb-4">
                اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
              </p>
            </div>
          </div>
        </section>
        <section className="blog-controls pb-4">
          <div className="container">
            <div className="blog-filter-bar d-flex flex-wrap justify-content-between align-items-center gap-3 p-3 rounded-4">
             <div className="blog-search-box">
                <i className="fa-solid fa-magnifying-glass blog-search-icon"></i>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={function (e) {
                    setSearchTerm(e.target.value);
                  }}
                  placeholder="ابحث في المقالات..."
                  className="blog-search-input"
                />
              </div>
              <div className="blog-categories d-flex flex-wrap gap-2">
                {categoriesList.map(function (categoryName) {
                  const isActive = selectedCategory === categoryName;
                  return (
                    <button
                      type="button"
                      onClick={function () {
                        setSelectedCategory(categoryName);
                      }}
                      className={
                        isActive ? "blog-cat-btn active" : "blog-cat-btn"
                      }
                    >
                      {categoryName === "الكل" ? "جميع المقالات" : categoryName}
                    </button>
                  );
                })}
              </div>

              
            </div>

            <div className="d-flex justify-content-between align-items-center mt-4 mb-2">
              <span className="blog-count-text">
                عرض {filteredPosts.length} مقالات
              </span>
            </div>
          </div>
        </section>

        <section className="blog-posts-grid pb-5 mb-4">
          <div className="container">
            {filteredPosts.length === 0 ? (
              <div className="blog-empty text-center py-5 rounded-4">
                <p className="mb-2">لا توجد مقالات</p>
                <button
                  type="button"
                  onClick={function () {
                    setSelectedCategory("الكل");
                    setSearchTerm("");
                  }}
                  className="blog-reset-btn"
                >
                  إعادة ضبط الفلتر
                </button>
              </div>
            ) : (
              <div className="row g-4">
                {filteredPosts.map(function (post) {
                  return (
                    <div className="col-12 col-md-6 col-lg-4">
                      <article className="blog-card h-100">
                        <div className="blog-card-media">
                          <img src={post.image} alt={post.title} />
                          <span className="blog-card-category">
                            {post.category}
                          </span>
                        </div>

                        <div className="blog-card-body">
                          <div className="blog-card-meta">
                            <span>
                              <i className="fa-regular fa-clock"></i>
                              {post.readTime}
                            </span>
                            <span>•</span>
                            <span>{post.date}</span>
                          </div>

                          <h2 className="blog-card-title">{post.title}</h2>
                          <p className="blog-card-excerpt">{post.excerpt}</p>

                          <div className="blog-card-footer">
                            <div className="blog-card-author">
                              <img
                                src={post.author.avatar}
                                alt={post.author.name}
                              />
                              <div>
                                <strong>{post.author.name}</strong>
                                <small>{post.author.role}</small>
                              </div>
                            </div>

                            <Link
                              to={`/blog/${post.slug}`}
                              className="blog-card-arrow"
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
            )}
          </div>
        </section>
      </main>
    </>
  );
}
