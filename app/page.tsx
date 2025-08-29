export default function Home() {
  const courses = [
    {
      title: "React.js AI Chatbot built with ChatGPT, Gemini and DeepSeek",
      instructor: "Anton Voroniuk",
      rating: "4.6",
      reviews: "190",
      price: "$29.99",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "NextJS 15 Ultimate",
      instructor: "Van Nguyen",
      rating: "4.8",
      reviews: "2,456",
      price: "$54.99",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "PHP Laravel Coffee Shop",
      instructor: "Web Coding",
      rating: "4.3",
      reviews: "980",
      price: "$19.99",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "The Project Management Course: Beginner to PROject",
      instructor: "365 Careers",
      rating: "4.6",
      reviews: "75,213",
      price: "$74.99",
      image: "https://via.placeholder.com/150",
    },
    {
      title: "Complete Notion Beginner Crash Course 2025",
      instructor: "Fred Braun",
      rating: "4.6",
      reviews: "75,213",
      price: "$29.99",
      image: "https://via.placeholder.com/150",
    },
  ];

  return (
    <div className="bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">What to learn next</h1>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">Recommended Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-40 object-cover rounded-t-lg"
                />
                <h3 className="text-xl font-semibold mt-4">{course.title}</h3>
                <p className="text-gray-600">{course.instructor}</p>
                <div className="flex items-center mt-2">
                  <span className="text-yellow-500">{course.rating}</span>
                  <span className="text-gray-600 ml-2">({course.reviews})</span>
                </div>
                <p className="text-lg font-bold mt-2">{course.price}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
