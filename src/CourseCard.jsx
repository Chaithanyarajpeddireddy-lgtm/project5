import React, { Component } from 'react';

class CourseCard extends Component {
  render() {
    const { data } = this.props;
    const BASEURL = import.meta.env.BASE_URL;

    return (
      <div className="course-card">
        <img src={BASEURL + data.img} alt={data.name} />

        <div className="content">
          <div className="title">{data.name}</div>

          <div className="details">
            Duration: {data.duration}
          </div>

          <div className="price">
            {data.price}
          </div>
        </div>
      </div>
    );
  }
}

export default CourseCard;
