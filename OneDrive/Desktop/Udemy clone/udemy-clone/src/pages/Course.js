// src/pages/Course.js
import React from 'react';
import { useParams } from 'react-router-dom';
import '../styles/course.css';

const Course = () => {
  const { id } = useParams();
  
  // Sample course data - in real app, you'd fetch this based on ID
  const course = {
    id: 1,
    title: "The Complete 2024 Web Development Bootcamp",
    instructor: "Dr. Angela Yu",
    rating: 4.7,
    students: "400,000",
    price: 84.99,
    originalPrice: 119.99,
    image: "https://via.placeholder.com/800x450",
    bestseller: true,
    description: "Become a Full-Stack Web Developer with just ONE course. HTML, CSS, Javascript, Node, React, MongoDB, Web3 and DApps",
    objectives: [
      "Build 16 web development projects for your portfolio",
      "Learn the latest technologies",
      "Prepare for developer jobs",
      "Work as a freelance web developer"
    ],
    content: [
      { title: "Introduction", lectures: 5, duration: "45min" },
      { title: "HTML Fundamentals", lectures: 12, duration: "2.5hr" },
      { title: "CSS Styling", lectures: 15, duration: "3hr" },
      { title: "JavaScript Basics", lectures: 20, duration: "4hr" }
    ]
  };

  return (
    <div className="course-page">
      <div className="course-hero">
        <div className="container">
          <div className="course-hero-content">
            <div className="course-info">
              <h1>{course.title}</h1>
              <p className="course-description">{course.description}</p>
              <div className="course-meta">
                <div className="rating">
                  <span className="rating-value">{course.rating}</span>
                  <span className="stars">★★★★★</span>
                  <span className="reviews">({course.students} students)</span>
                </div>
                <div className="instructor">
                  Created by <strong>{course.instructor}</strong>
                </div>
              </div>
              {course.bestseller && (
                <div className="bestseller-badge">Bestseller</div>
              )}
            </div>
            <div className="course-purchase">
              <div className="purchase-card">
                <img src={course.image} alt={course.title} />
                <div className="price-section">
                  <span className="current-price">${course.price}</span>
                  {course.originalPrice && (
                    <span className="original-price">${course.originalPrice}</span>
                  )}
                </div>
                <button className="btn btn-primary add-to-cart">
                  Add to cart
                </button>
                <button className="btn btn-secondary buy-now">
                  Buy now
                </button>
                <div className="guarantee">
                  30-Day Money-Back Guarantee
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="course-details">
        <div className="container">
          <div className="details-grid">
            <div className="what-youll-learn">
              <h2>What you'll learn</h2>
              <ul>
                {course.objectives.map((objective, index) => (
                  <li key={index}>{objective}</li>
                ))}
              </ul>
            </div>
            
            <div className="course-content">
              <h2>Course content</h2>
              <div className="content-sections">
                {course.content.map((section, index) => (
                  <div key={index} className="content-section">
                    <h3>{section.title}</h3>
                    <span>{section.lectures} lectures • {section.duration}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Course;