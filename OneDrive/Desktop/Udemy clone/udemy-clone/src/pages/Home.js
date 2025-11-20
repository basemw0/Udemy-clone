// src/pages/Home.js
import React from 'react';
import CourseCard from '../components/CourseCard.js';
import '../styles/home.css';

const Home = () => {
  // Sample course data
  const courses = [
    {
      id: 1,
      title: "The Complete 2024 Web Development Bootcamp",
      instructor: "Dr. Angela Yu",
      rating: 4.7,
      students: "400,000",
      price: 84.99,
      originalPrice: 119.99,
      image: "https://via.placeholder.com/300x200",
      bestseller: true
    },
    {
      id: 2,
      title: "Python for Data Science and Machine Learning",
      instructor: "Jose Portilla",
      rating: 4.6,
      students: "300,000",
      price: 74.99,
      originalPrice: 99.99,
      image: "https://via.placeholder.com/300x200",
      bestseller: true
    },
    {
      id: 3,
      title: "The Complete JavaScript Course 2024",
      instructor: "Jonas Schmedtmann",
      rating: 4.8,
      students: "250,000",
      price: 69.99,
      image: "https://via.placeholder.com/300x200",
      bestseller: false
    },
    {
      id: 4,
      title: "React - The Complete Guide",
      instructor: "Maximilian Schwarzmüller",
      rating: 4.7,
      students: "350,000",
      price: 79.99,
      originalPrice: 109.99,
      image: "https://via.placeholder.com/300x200",
      bestseller: true
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Learning that gets you</h1>
          <p>Skills for your present and your future. Get started with us.</p>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="featured-courses">
        <div className="container">
          <h2>A broad selection of courses</h2>
          <p>Choose from over 210,000 online video courses with new additions published every month</p>
          
          <div className="courses-grid">
            {courses.map(course => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <div className="container">
          <h2>Top categories</h2>
          <div className="categories-grid">
            <div className="category-card">
              <h3>Design</h3>
              <p>1,000+ courses</p>
            </div>
            <div className="category-card">
              <h3>Development</h3>
              <p>2,500+ courses</p>
            </div>
            <div className="category-card">
              <h3>Marketing</h3>
              <p>800+ courses</p>
            </div>
            <div className="category-card">
              <h3>IT & Software</h3>
              <p>1,200+ courses</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;