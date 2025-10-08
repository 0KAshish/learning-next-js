"use client";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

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

  return (
    <div className="p-6">
      {/* Area for search and filter */}
      <div className="flex flex-col md:flex-row justify-center md:justify-between items-center gap-4 mb-6 max-w-6xl mx-auto">
        <input
          type="text"
          placeholder="Type here to search..."
          className="border p-2.5 rounded-md w-full md:w-1/3 h-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Search by category */}
        <select
          className="border p-2.5 rounded-md w-full md:w-1/4 h-10 dark:text-white dark:bg-black"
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
          className="border p-2.5 rounded-md w-full md:w-1/4 h-10 dark:text-white dark:bg-black"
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
        {dataToShow.length === 0 ? (
          <p className="col-span-full text-center text-gray-500">
            No courses found 🚫
          </p>
        ) : (
          dataToShow.map((course) => (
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
                  <button className="border-2 py-1 px-3 rounded hover:bg-blue-600 hover:text-white hover:cursor-pointer transition">
                    View Course
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="p-4">
        <p className="text-center font-medium text-gray-500 dark:text-gray-400">
          Total {dataToShow.length} Courses Found
        </p>
      </div>
    </div>
  );
}
