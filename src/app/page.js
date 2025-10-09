"use client";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showModel, setShowmodel] = useState(false);
  const [startVisibleRange, setStartVisibleRange] = useState(0);
  const [endVisibleRange, setEndVisibleRange] = useState(4);

  const courses = [
    {
      id: 1,
      title: "React for Beginners",
      price: 49,
      category: "Frontend",
      img: "https://lh7-us.googleusercontent.com/D6BrXu23nOJepuMbM-ZSNza1nfl8qLh1PtaGzyYUebo6llBebhDTSKODso4N6JZsFMXuwxSRga2pIqidn6rPkjHJTNd7opp-5HYY87OOFXqiC0nGCcHHenuytpXoG5u4jHzD4MVPdfgW0QvUijKh5q8",
    },
    {
      id: 2,
      title: "Next.js Mastery",
      price: 79,
      category: "Fullstack",
      img: "https://pattemdigital.com/production/wp-content/uploads/2024/07/thumbnail-image-22-1024x717.webp",
    },
    {
      id: 3,
      title: "Tailwind Deep Dive",
      price: 29,
      category: "CSS",
      img: "https://miro.medium.com/v2/resize:fit:1200/1*_6ooq0R60ba3UT5c-QVemA.png",
    },
    {
      id: 4,
      title: "Node.js with Express",
      price: 59,
      category: "Backend",
      img: "https://thecodebytes.com/wp-content/webpc-passthru.php?src=https://thecodebytes.com/wp-content/uploads/2022/10/what-is-express-in-node-1.png&nocache=1",
    },
    {
      id: 5,
      title: "Advanced React Patterns",
      price: 99,
      category: "Frontend",
      img: "https://...",
    },
    {
      id: 6,
      title: "MongoDB Essentials",
      price: 69,
      category: "Backend",
      img: "https://...",
    },
    {
      id: 7,
      title: "TypeScript for JS Devs",
      price: 39,
      category: "Frontend",
      img: "https://...",
    },
    {
      id: 8,
      title: "API Design with Express",
      price: 59,
      category: "Backend",
      img: "https://...",
    },
    {
      id: 9,
      title: "React for Beginners",
      price: 49,
      category: "Frontend",
      img: "https://...",
    },
    {
      id: 10,
      title: "Next.js Mastery",
      price: 79,
      category: "Fullstack",
      img: "https://...",
    },
    {
      id: 11,
      title: "Tailwind Deep Dive",
      price: 29,
      category: "CSS",
      img: "https://...",
    },
    {
      id: 12,
      title: "Node.js with Express",
      price: 59,
      category: "Backend",
      img: "https://...",
    },
  ];

  let dataToShow = courses.filter((course) => {
    const matchSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.category.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "All" || course.category === category;
    return matchCategory && matchSearch;
  });

  if (sort === "priceLowHigh") {
    dataToShow = [...dataToShow].sort((a, b) => a.price - b.price);
  }
  if (sort === "priceHighLow") {
    dataToShow = [...dataToShow].sort((a, b) => b.price - a.price);
  }
  if (sort === "titleAZ") {
    dataToShow = [...dataToShow].sort((a, b) => a.title.localeCompare(b.title));
  }
  if (sort === "titleZA") {
    dataToShow = [...dataToShow].sort((a, b) => b.title.localeCompare(a.title));
  }

  const openModel = (course) => {
    setSelectedCourse(course);
    setShowmodel(true);
  };

  const handleRight = () => {
    if (startVisibleRange != 0) {
      setStartVisibleRange((prev) => prev - 4);
      setEndVisibleRange((prev) => prev - 4);
    }
  };
  const handleLeft = () => {
    if (endVisibleRange <= courses.length) {
      setStartVisibleRange((prev) => prev + 4);
      setEndVisibleRange((prev) => prev + 4);
    }
  };

  console.log(startVisibleRange, endVisibleRange);

  const visibleCourses = dataToShow.slice(startVisibleRange, endVisibleRange);

  return (
    <div className="p-6">
      {/* Area for search and filter */}
      <div className="max-w-5xl  mx-auto flex flex-col justify-center items-center gap-4 p-4 md:flex-row">
        <input
          type="text"
          placeholder="Type here to search..."
          className="border p-2 rounded-md w-full md:w-1/3 h-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Search by category */}
        <select
          className="border p-2 rounded-md w-full md:w-1/4 h-10 dark:text-white dark:bg-black"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Frontend">Frontend</option>
          <option value="Fullstack">Fullstack</option>
          <option value="CSS">CSS</option>
          <option value="Backend">Backend</option>
        </select>

        {/* Filter options */}
        <select
          className="border p-2 rounded-md w-full md:w-1/4 h-10 dark:text-white dark:bg-black"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Sort by</option>
          <option value="priceLowHigh">Price: Low → High</option>
          <option value="priceHighLow">Price: High → Low</option>
          <option value="titleAZ">Title: A → Z</option>
          <option value="titleZA">Title: Z → A</option>
        </select>
      </div>

      {/* Course section to be showed */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {visibleCourses.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">
            No courses found 🚫
          </p>
        ) : (
          visibleCourses.map((course) => (
            <div
              key={course.id}
              className="border-2 rounded-2xl shadow-sm overflow-hidden"
            >
              {/* Image of course */}
              <img
                src={course.img}
                className="w-full h-40 object-cover"
                alt={course.title}
              />
              {/* Course category */}
              <div className="p-4">
                <p className="uppercase text-xs font-semibold bg-gray-200 dark:bg-white dark:text-black py-1 px-2 text-center rounded-2xl inline-block">
                  {course.category}
                </p>

                {/* Title of course */}
                <p className="mt-4 text-lg font-medium">{course.title}</p>

                {/* price and view details button */}
                <div className="flex justify-between items-center mt-3">
                  {/* Price */}
                  <p className="text-sm text-gray-500">
                    Price: ₹{course.price}
                  </p>

                  {/* view button */}
                  <button
                    className="border-2 py-1 px-3 rounded hover:bg-blue-600 hover:text-white hover:cursor-pointer transition"
                    onClick={() => openModel(course)}
                  >
                    View Course
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Model */}
      {showModel && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-600 flex justify-center items-center z-50">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 max-w-md w-full relative">
            <button
              onClick={() => setShowmodel(false)}
              className="absolute top-1 right-2 font-bold text-gray-500 dark:hover:text-white hover:cursor-pointer border rounded-full px-1"
            >
              ✕
            </button>
            <img
              src={selectedCourse.img}
              className="w-full h-48 object-cover rounded-lg"
            />
            <h2 className="text-xl font-semibold mt-4">
              {selectedCourse.title}
            </h2>
            <p className="text-gray-500">{selectedCourse.category}</p>
            <p className="mt-2 text-4xl font-bold">₹{selectedCourse.price}</p>
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Enroll Now
            </button>
          </div>
        </div>
      )}
      <div className="p-4 flex flex-col md:flex-row justify-between items-center max-w-6xl mx-auto">
        <p className="text-center font-medium text-gray-500 dark:text-gray-400">
          Total {visibleCourses.length} Courses Found
        </p>
        <div className="flex gap-10">
          <button
            className="border-2 py-1 px-3 rounded hover:bg-blue-600 hover:text-white hover:cursor-pointer transition"
            onClick={() => handleRight()}
          >
            Previous
          </button>
          <button
            className="border-2 py-1 px-3 rounded hover:bg-blue-600 hover:text-white hover:cursor-pointer transition"
            onClick={() => handleLeft()}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
