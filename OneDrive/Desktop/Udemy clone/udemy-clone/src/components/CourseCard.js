// src/components/CourseCard.js
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/card.css';

const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <Link to={`/course/${course.id}`}>
        <div className="course-image">
          <img src={course.image} alt={course.title} />
        </div>
        <div className="course-content">
          <h3 className="course-title">{course.title}</h3>
          <p className="course-instructor">{course.instructor}</p>
          <div className="course-rating">
            <span className="rating">{course.rating}</span>
            <span className="stars">★★★★★</span>
            <span className="students">({course.students})</span>
          </div>
          <div className="course-price">
            <span className="current-price">${course.price}</span>
            {course.originalPrice && (
              <span className="original-price">${course.originalPrice}</span>
            )}
          </div>
          {course.bestseller && (
            <div className="bestseller-badge">Bestseller</div>
          )}
        </div>
      </Link>
    </div>
  );
};

export default CourseCard;