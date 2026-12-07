import React, { Component } from 'react'
import CourseCard from './CourseCard';
import './App.css'


export default class App extends Component {
  constructor() {
    super()
    this.state = {
      courses: [
        { id: 1, name: "Data Structures & Algorithms", duration: "40 hrs", price: "Rs.1700", img: "1.jpg" },
        { id: 2, name: "Java Programming", duration: "30 hrs", price: "Rs.2500", img: "2.jpg" },
        { id: 3, name: "React JS", duration: "55 hrs", price: "Rs.2900", img: "3.png" },
        { id: 4, name: "Machine Learning", duration: "110 hrs", price: "Rs.29000", img: "4.webp" },
      ],
    };
  }

  render() {
    const { courses } = this.state;

    return (
      <div className='app'>
        <header className='header'>
          <h1>Course Catalog</h1>
          <p>2500030104 - P. Chaithanya Raj</p>
        </header>
        <main className='section'>
          {courses.map((course) => (
            <CourseCard key={course.id} data={course} />
          ))}
        </main>
        <footer className='footer'>
          Copyright © 2026. All rights reserved. - P. Chaithanya Raj
        </footer>
      </div>
    )
  }
}
