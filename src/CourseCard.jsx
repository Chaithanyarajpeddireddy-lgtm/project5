import React, { Component } from 'react';

class CourseCard extends Component {
  render() {
    const { data } = this.props;
    const BASEURL = import.meta.env.BASE_URL;

    return (
      <article className="course-card">
        <img src={`${BASEURL}${data.img}`} alt={`${data.name} course`} loading="lazy" />

        <div className="content">
          <h2 className="title">{data.name}</h2>

          <div className="details">
            Duration: {data.duration}
          </div>

          <div className="price">
            {data.price}
          </div>
        </div>
      </article>
    );
  }
}

export default CourseCard;
