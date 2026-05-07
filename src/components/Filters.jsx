import { useMemo } from "react";

const Filters = ({ search, setSearch, category, setCategory, instructor, setInstructor, courses }) => {
  
  const categories = useMemo(
    () => [...new Set(courses.map(({ category: courseCategory }) => courseCategory))],
    [courses]
  );

  const instructors = useMemo(
    () => [...new Set(courses.map(({ instructor: courseInstructor }) => courseInstructor))],
    [courses]
  );

  const handleSearchChange = ({ target }) => setSearch(target.value);
  const handleCategoryChange = ({ target }) => setCategory(target.value);
  const handleInstructorChange = ({ target }) => setInstructor(target.value);

  return (
    <div className="bg-white p-4 rounded-xl shadow-md mb-6 flex flex-col md:flex-row gap-4">
      
      {/* Search */}
      <input
        type="text"
        placeholder="Search courses..."
        value={search}
        onChange={handleSearchChange}
        className="border p-2 rounded-lg w-full md:w-1/3"
      />

      {/* Category Filter */}
      <select
        value={category}
        onChange={handleCategoryChange}
        className="border p-2 rounded-lg w-full md:w-1/4"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Instructor Filter */}
      <select
        value={instructor}
        onChange={handleInstructorChange}
        className="border p-2 rounded-lg w-full md:w-1/4"
      >
        <option value="">All Instructors</option>
        {instructors.map((inst) => (
          <option key={inst} value={inst}>
            {inst}
          </option>
        ))}
      </select>

    </div>
  );
}

export default Filters;