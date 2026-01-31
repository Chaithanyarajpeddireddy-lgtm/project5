import React, { Component } from 'react'
import CourseCard from './CourseCard';
import './App.css'


export default class App extends Component {
  constructor() {
    super()
    this.state = {courses:[
{name:"Data Structures &Algorithms", duration:"40hrs", price:"Rs.1700", img:"1.jpg"},
{name:"Java Programming", duration:"30hrs", price:"Rs.2500", img:"2.jpg"},
{name:"React Js", duration:"55hrs", price:"Rs.2900", img:"3"},
{name:"Machine Learning", duration:"110hrs", price:"Rs.29000", img:"4"},
    ]};
  }
  render() {
    const {courses} = this.state;
    return (
      <div>
      <div className='app'>
        <div className='header'>Course Catalog - 2500030104 - P.Chaithanya Raj</div>
        <div className='section'>
          {courses.map((data)=>(
            <CourseCard data={data} />
          ))}
        </div>
        <div className='footer'>Copyright @2026. All rights reserved.- P.Chaithanaya Raj</div>
      </div>
      </div>
    )
  }
}
