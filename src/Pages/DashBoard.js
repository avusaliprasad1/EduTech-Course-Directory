import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import CourseList from "../components/CourseList";
import Filters from "../components/Filters";

const DashBoard = () => {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [instructor, setInstructor] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get("/courses.json");
        setCourses(response.data ?? []);
      } catch (fetchError) {
        setError("Unable to load courses. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesSearch = course.name.toLowerCase().includes(normalizedSearch);
      const matchesCategory = !category || course.category === category;
      const matchesInstructor = !instructor || course.instructor === instructor;

      return matchesSearch && matchesCategory && matchesInstructor;
    });
  }, [courses, search, category, instructor]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-white shadow-md">
        <h1 className="text-2xl font-bold text-center py-4 text-blue-600">
          EduTech Course Directory
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Filters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          instructor={instructor}
          setInstructor={setInstructor}
          courses={courses}
        />

        {loading && <p className="text-center">Loading courses...</p>}
        {!loading && error && <p className="text-center text-red-600">{error}</p>}
        {!loading && !error && <CourseList courses={filteredCourses} />}
      </div>
    </div>
  );
};

export default DashBoard;