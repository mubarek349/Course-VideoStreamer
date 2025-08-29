import React from "react";

const course = {
  title: "Figma from A to Z",
  category: "UI/UX Design",
  duration: "4h 30m",
  rating: 4.5,
  reviews: 126,
  instructor: {
    name: "Crystal Lucas",
    specialization: "UI/UX Specialist",
    rating: 4.8,
  },
  overview: {
    description:
      "This course guides users through Figma's features and workflows, making it ideal for UI/UX designers, product managers, and anyone interested in modern design tools.",
    skills: [
      "Setting up the environment",
      "Building a portfolio website",
      "Responsive designs",
      "Understanding HTML programming",
    ],
  },
  modules: [
    { title: "Intro", duration: "22min" },
    { title: "Intermediate Level", duration: "1h 20min" },
    { title: "Advanced Level", duration: "36min" },
    { title: "Component in Figma", duration: "1h 12min" },
  ],
};

function Page() {
  return (
    <div className="bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold">{course.title}</h1>
        <p className="text-gray-600">
          {course.category} • {course.duration}
        </p>

        <div className="mt-4">
          <h2 className="text-xl font-semibold">
            Instructor: {course.instructor.name}
          </h2>
          <p className="text-gray-600">
            {course.instructor.specialization} • {course.instructor.rating} ⭐
          </p>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-semibold">Overview</h2>
          <p className="text-gray-700">{course.overview.description}</p>
          <ul className="mt-2 list-disc list-inside">
            {course.overview.skills.map((skill, index) => (
              <li key={index} className="text-gray-600">
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-semibold">Modules</h2>
          <ul className="list-disc list-inside">
            {course.modules.map((module, index) => (
              <li key={index} className="text-gray-600">
                {module.title} - {module.duration}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Page;
