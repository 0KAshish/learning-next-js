export default function Home() {
  const courses = [
    { id: 1, title: "React for Beginners", price: 49, category: "Frontend" },
    { id: 2, title: "Next.js Mastery", price: 79, category: "Fullstack" },
    { id: 3, title: "Tailwind Deep Dive", price: 29, category: "CSS" },
    { id: 4, title: "Node.js with Express", price: 59, category: "Backend" },
  ];
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
      {courses.map((course) => (
        <div key={course.id} className="border-2 rounded-2xl shadow-sm overflow-hidden">
          <img
            src="https://kinsta.com/wp-content/uploads/2024/01/wp-advanced-css-techniques.jpg"
            className="w-full h-40 object-cover"
            alt={course.title}
          />
          <div className="p-4">
            <p className="uppercase text-sm font-semibold bg-gray-100 dark:bg-white dark:text-black py-1 px-2 text-center rounded-2xl inline-block" >
              {course.category}
            </p>
            <p className="mt-4 text-lg font-medium">{course.title}</p>

            <div className="flex justify-between items-center mt-3">
              <p className="text-sm text-gray-300">Price: ₹{course.price}</p>
              <button className="border-2 py-1 px-3 rounded hover:bg-blue-600 hover:text-white hover:cursor-pointer transition">
                View Course
              </button>
    
            </div>
          </div>
        </div>
      ))}

    </div>
  );
}
