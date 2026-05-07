import CourseCard from "./CourseCard";

const CourseList = ({ courses }) => {
  if (!courses.length) {
    return <p className="text-center text-gray-600">No courses found.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
};

export default CourseList;