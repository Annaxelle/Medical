import React, { useState, useEffect } from 'react';
import { courseAPI } from '../services/api';
import { 
  BookOpen, 
  Clock, 
  Users, 
  Search, 
  Filter,
  Star,
  Play,
  CheckCircle
} from 'lucide-react';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');

  useEffect(() => {
    fetchCourses();
    fetchCategories();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await courseAPI.getAllCourses();
      setCourses(response.data);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await courseAPI.getAllCategories();
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || course.category?.id === selectedCategory;
    const matchesDifficulty = !selectedDifficulty || course.difficultyLevel === selectedDifficulty;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'BEGINNER':
        return 'medical-badge-success';
      case 'INTERMEDIATE':
        return 'medical-badge-warning';
      case 'ADVANCED':
        return 'medical-badge-danger';
      default:
        return 'medical-badge-info';
    }
  };

  if (loading) {
    return <LoadingSpinner size="large" className="min-h-96" />;
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-medical-500 to-medical-600 rounded-2xl shadow-medical-lg p-8 text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div className="mb-6 lg:mb-0">
            <h1 className="text-3xl lg:text-4xl font-bold mb-2 flex items-center">
              <BookOpen className="h-8 w-8 mr-3" />
              Medical Courses
            </h1>
            <p className="text-medical-100 text-lg">
              Explore medical training courses and enhance your professional skills
            </p>
            <div className="mt-4 flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success-400 rounded-full animate-pulse"></div>
                <span className="text-sm text-medical-100">Live Learning</span>
              </div>
              <div className="text-sm text-medical-200">
                {courses.length} courses available
              </div>
            </div>
          </div>
          <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6 text-center">
            <div className="w-16 h-16 bg-white bg-opacity-30 rounded-full flex items-center justify-center mx-auto mb-3">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
            <p className="text-sm text-medical-100 mb-1">Total Courses</p>
            <p className="text-2xl font-bold text-white">{courses.length}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center">
            <Filter className="h-6 w-6 text-medical-600 mr-2" />
            Filter Courses
          </h2>
          <div className="text-sm text-gray-500">
            {filteredCourses.length} of {courses.length} courses
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search courses..."
              className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-xl focus:ring-2 focus:ring-medical-500 focus:border-medical-500 transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Category Filter */}
          <select
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-medical-500 focus:border-medical-500 transition-colors bg-white"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {/* Difficulty Filter */}
          <select
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-medical-500 focus:border-medical-500 transition-colors bg-white"
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
          >
            <option value="">All Levels</option>
            <option value="BEGINNER">Beginner</option>
            <option value="INTERMEDIATE">Intermediate</option>
            <option value="ADVANCED">Advanced</option>
          </select>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('');
              setSelectedDifficulty('');
            }}
            className="flex items-center justify-center px-4 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-colors font-medium"
          >
            <Filter className="h-4 w-4 mr-2" />
            Clear
          </button>
        </div>
      </div>

      {/* Course Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredCourses.map((course, index) => (
          <div 
            key={course.id} 
            className="group bg-white rounded-2xl shadow-lg hover:shadow-medical-lg transition-all duration-300 overflow-hidden border border-gray-100 hover:border-medical-200 transform hover:-translate-y-2"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Course Image/Icon */}
            <div className="relative w-full h-48 bg-gradient-to-br from-medical-100 to-medical-200 flex items-center justify-center overflow-hidden">
              {course.thumbnailUrl ? (
                <img
                  src={course.thumbnailUrl}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              ) : (
                <div className="text-center">
                  <BookOpen className="h-20 w-20 text-medical-600 mx-auto mb-2 group-hover:scale-110 transition-transform duration-300" />
                  <p className="text-medical-700 font-medium">Medical Course</p>
                </div>
              )}
              {course.isMandatory && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-danger-500 text-white">
                    Required
                  </span>
                </div>
              )}
            </div>

            {/* Course Info */}
            <div className="p-6 space-y-4">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-medical-700 transition-colors line-clamp-2">
                  {course.title}
                </h3>
                <div className="flex items-center text-sm text-gray-500 ml-2">
                  <Star className="h-4 w-4 text-yellow-400 mr-1" />
                  4.8
                </div>
              </div>

              <p className="text-gray-600 text-sm line-clamp-3">
                {course.description}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1 text-medical-500" />
                  {course.durationHours}h
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1 text-medical-500" />
                  {course.category?.name}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                  course.difficultyLevel === 'BEGINNER' ? 'bg-success-100 text-success-700' :
                  course.difficultyLevel === 'INTERMEDIATE' ? 'bg-warning-100 text-warning-700' :
                  'bg-danger-100 text-danger-700'
                }`}>
                  {course.difficultyLevel}
                </span>
                <div className="text-xs text-gray-500">
                  {Math.floor(Math.random() * 100) + 50} students
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 font-medium">Progress</span>
                  <span className="text-gray-900 font-bold">0%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-medical-500 to-medical-600 h-2 rounded-full transition-all duration-500" style={{ width: '0%' }}></div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-2">
                <button className="flex-1 bg-gradient-to-r from-medical-500 to-medical-600 hover:from-medical-600 hover:to-medical-700 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center">
                  <Play className="h-4 w-4 mr-2" />
                  Start Course
                </button>
                <button className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105">
                  <CheckCircle className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredCourses.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-12 text-center">
          <div className="w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <BookOpen className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">No courses found</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Try adjusting your search criteria or browse all available courses. We're constantly adding new medical training content.
          </p>
          <button 
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('');
              setSelectedDifficulty('');
            }}
            className="bg-gradient-to-r from-medical-500 to-medical-600 hover:from-medical-600 hover:to-medical-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200 transform hover:scale-105"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Courses;
