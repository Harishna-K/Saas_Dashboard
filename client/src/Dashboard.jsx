import React, { useEffect, useState } from "react";

function Dashboard() {
  const [courses, setCourses] = useState([]);

 useEffect(() => {
  const email = localStorage.getItem("email");

  fetch(`http://localhost:3001/my-courses/${email}`)
    .then(res => res.json())
    .then(data => setCourses(data));
}, []);


  return (
    <div className="container mt-4">
      <h2>My Courses</h2>

      {courses.length === 0 ? (
        <p>No courses purchased yet.</p>
      ) : (
        courses.map((purchase) => (
          <div key={purchase._id} className="card p-3 mb-3">
            <h5>{purchase.title}</h5>
            <p>₹{purchase.price}</p>
            <small>
              Purchased on{" "}
              {new Date(purchase.purchasedAt).toDateString()}
            </small>
          </div>
        ))
      )}
    </div>
  );
}

export default Dashboard;
