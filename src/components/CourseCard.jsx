const CourseCard = ({ course }) => {
  const { category, duration, image, instructor, name, rating } = course;

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden group">
      <div className="overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-44 object-cover group-hover:scale-110 transition duration-300"
        />
      </div>

      <div className="p-4">
        <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
          {category}
        </span>

        <h2 className="text-lg font-semibold text-gray-800 mt-2">{name}</h2>

        <p className="text-sm text-gray-500 mt-1">{instructor}</p>

        <div className="flex justify-between items-center mt-3">
          <span className="text-xs text-gray-500">{duration}</span>
          <span className="text-yellow-500 font-medium">⭐ {rating}</span>
        </div>

        <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
          View Course
        </button>
      </div>
    </div>
  );
};

export default CourseCard;