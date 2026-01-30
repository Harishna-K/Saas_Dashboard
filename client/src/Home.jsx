import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const [purchasedCourses, setPurchasedCourses] = useState([]);
  const email = localStorage.getItem("email");
  const navigate = useNavigate();
  const courses = [
    {
      id: 1,
      title: "React Full Course for Beginners in Tamil | Complete Guide 2024",
      oldPrice: 1499,
      newPrice: 999,
      video: "https://www.youtube.com/embed/2sVeyo2tYbE",
    },
    {
      id: 2,
      title: "API Explained in Tamil | Build Your API ",
      oldPrice: 2999,
      newPrice: 1499,
      video: "https://www.youtube.com/embed/mmlnGnndVhI?si=J5dDhKFhfbKK1P2P",
    },
    {
      id: 3,
      title: "Let's learn Full Stack Web Development using MERN Stack",
      oldPrice: 1499,
      newPrice: 499,
      video: "https://www.youtube.com/embed/Vi9bxu-M-ag?si=h60dLVALCRiQ7SH8",
    },
    {
      id: 4,
      title: "MongoDB Full Course in Tamil | NoSQL Beginner to Advanced",
      oldPrice: 499,
      newPrice: 199,
      video: "https://www.youtube.com/embed/oY-0v7w-Ac8?si=w4BYnYSyD9LkBwzv",
    },
    {
      id: 6,
      title: "Data Structures Explained in Tamil | DSA for Beginners",
      oldPrice: 1999,
      newPrice: 999,
      video: "https://www.youtube.com/embed/2bH09YEDdxE?si=zMMGbY6aK_hBB9k_",
    },
    {
      id: 7,
      title: "Complete API Design Tutorial 2024 for Beginners | Tamil",
      oldPrice: 1499,
      newPrice: 499,
      video: "https://www.youtube.com/embed/Zh6CrNu_3YY?si=5m2hx1ZgQk0TlaXA",
    },
    {
      id: 8,
      title: "Python Tutorial - Python Full Course for Beginners in Tamil",
      oldPrice: 999,
      newPrice: "Free",
      video: "https://www.youtube.com/embed/XKHEtdqhLK8?si=kDQT4aXERhOfgYXT",
    },
    {
      id: 9,
      title: "SQL Full Course for Beginners (30 Hours) – From Zero to Hero",
      oldPrice: 399,
      newPrice: 199,
      video: "https://www.youtube.com/embed/SSKVgrwhzus?si=lMS_LSjANs9Ihakz",
    },
  ];
  const buyCourse = async (course) => {
    if (!email) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    const res = await fetch(`${import.meta.env.VITE_API_URL}/buy-course`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        course: {
          courseId: course.id,
          title: course.title,
          price: course.newPrice,
        },
      }),
    });

    if (!res.ok) {
      throw new Error("Purchase failed");
    }

    const data = await res.json();
    alert(data.message);

    if (data.message.includes("success")) {
      setPurchasedCourses([...purchasedCourses, course.id]);
    }
  };

  useEffect(() => {
    if (!email) return;

    fetch(`${import.meta.env.VITE_API_URL}/my-courses/${email}`)
      .then((res) => res.json())
      .then((data) => {
        const ids = data.map((c) => c.courseId);
        setPurchasedCourses(ids);
      });
  }, []);

  return (
    <>
      <nav className="m-5 d-flex align-items-center">
        <Link to="/dashboard">
          <img src="/icon.png" height={50} width={50} alt="Logo" />
        </Link>
        <h1 className="ms-4">Let's start learning 🚀</h1>
      </nav>

      <div className="container">
        <div className="row g-4">
          {courses.map((course) => (
            <div key={course.id} className="col-md-4">
              <div className="card p-3 text-center">
                <iframe width="100%" height="200" src={course.video} />

                <h6 className="mt-3">{course.title}</h6>
                <p>
                  <strike>₹{course.oldPrice}</strike>{" "}
                  <strong>₹{course.newPrice}</strong>
                </p>

                <button
                  className={`btn w-100 ${
                    purchasedCourses.includes(course.id)
                      ? "btn-success"
                      : "btn-info"
                  }`}
                  disabled={purchasedCourses.includes(course.id)}
                  onClick={() => buyCourse(course)}
                >
                  {purchasedCourses.includes(course.id)
                    ? "Purchased ✅"
                    : "Buy Now"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;
