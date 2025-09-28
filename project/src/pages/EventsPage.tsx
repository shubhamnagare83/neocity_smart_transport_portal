import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Users, Clock, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const EventsPage = () => {
  const [currentMonth, setCurrentMonth] = useState(0);

  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const events = [
    {
      id: 1,
      title: 'AI Innovation Summit 2025',
      date: 'January 15-17, 2025',
      time: '9:00 AM - 6:00 PM',
      location: 'Main Auditorium',
      type: 'Conference',
      description: 'Annual summit featuring the latest breakthroughs in artificial intelligence research and applications.',
      speakers: ['Dr. Sarah Chen', 'Prof. Marcus Rodriguez', 'Dr. Aisha Patel'],
      attendees: 500,
      featured: true,
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 2,
      title: 'Machine Learning Workshop',
      date: 'February 8, 2025',
      time: '2:00 PM - 5:00 PM',
      location: 'Computer Lab A',
      type: 'Workshop',
      description: 'Hands-on workshop covering practical machine learning techniques and tools.',
      speakers: ['Dr. James Liu'],
      attendees: 50,
      featured: false,
      image: 'https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 3,
      title: 'Ethics in AI Panel Discussion',
      date: 'February 22, 2025',
      time: '7:00 PM - 8:30 PM',
      location: 'Virtual Event',
      type: 'Panel',
      description: 'Expert panel discussion on ethical considerations in AI development and deployment.',
      speakers: ['Dr. Elena Vasquez', 'Prof. David Kim', 'Dr. Maria Santos'],
      attendees: 200,
      featured: false,
      image: 'https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 4,
      title: 'Student Research Symposium',
      date: 'March 10-12, 2025',
      time: '10:00 AM - 4:00 PM',
      location: 'Research Center',
      type: 'Symposium',
      description: 'Showcase of outstanding student research projects in AI and machine learning.',
      speakers: ['Student Researchers', 'Faculty Advisors'],
      attendees: 300,
      featured: true,
      image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 5,
      title: 'Industry Partnership Forum',
      date: 'March 28, 2025',
      time: '1:00 PM - 6:00 PM',
      location: 'Business Center',
      type: 'Forum',
      description: 'Networking event connecting students with leading AI companies and startups.',
      speakers: ['Industry Leaders', 'Alumni Network'],
      attendees: 150,
      featured: false,
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      id: 6,
      title: 'Computer Vision Conference',
      date: 'April 14-16, 2025',
      time: '9:00 AM - 5:00 PM',
      location: 'Tech Auditorium',
      type: 'Conference',
      description: 'International conference on computer vision and image processing advances.',
      speakers: ['Prof. Lisa Zhang', 'Dr. Ahmed Hassan', 'Dr. Sophie Williams'],
      attendees: 400,
      featured: true,
      image: 'https://images.pexels.com/photos/3861943/pexels-photo-3861943.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const eventsByMonth = events.reduce((acc, event) => {
    const month = new Date(event.date.split(' ')[1] + ' 1, 2025').getMonth();
    if (!acc[month]) acc[month] = [];
    acc[month].push(event);
    return acc;
  }, {});

  const getTypeColor = (type) => {
    switch (type) {
      case 'Conference': return 'text-blue-400 bg-blue-400/10';
      case 'Workshop': return 'text-green-400 bg-green-400/10';
      case 'Panel': return 'text-purple-400 bg-purple-400/10';
      case 'Symposium': return 'text-orange-400 bg-orange-400/10';
      case 'Forum': return 'text-pink-400 bg-pink-400/10';
      default: return 'text-gray-400 bg-gray-400/10';
    }
  };

  const nextMonth = () => {
    setCurrentMonth((prev) => (prev + 1) % 12);
  };

  const prevMonth = () => {
    setCurrentMonth((prev) => (prev - 1 + 12) % 12);
  };

  const featuredEvents = events.filter(event => event.featured);

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-blue-900/10 to-purple-900/10">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent"
          >
            Events & Conferences
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            Join our vibrant community of AI enthusiasts, researchers, and industry leaders at exciting events throughout the year.
          </motion.p>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Featured Events
            </h2>
            <p className="text-xl text-gray-400">
              Don't miss these flagship events
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                  
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(event.type)}`}>
                        {event.type}
                      </span>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center"
                      >
                        <Star className="w-3 h-3 text-gray-900" />
                      </motion.div>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">{event.title}</h3>
                    <p className="text-gray-300 mb-4">{event.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-blue-400 text-sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        {event.date}
                      </div>
                      <div className="flex items-center text-green-400 text-sm">
                        <Clock className="w-4 h-4 mr-2" />
                        {event.time}
                      </div>
                      <div className="flex items-center text-purple-400 text-sm">
                        <MapPin className="w-4 h-4 mr-2" />
                        {event.location}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-gray-400 text-sm">
                        <Users className="w-4 h-4 mr-1" />
                        {event.attendees} expected
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                      >
                        Register
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Event Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900/5 to-purple-900/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Event Calendar
            </h2>
            <p className="text-xl text-gray-400">
              Browse events by month
            </p>
          </motion.div>

          {/* Month Navigation */}
          <div className="flex items-center justify-center mb-12">
            <motion.button
              onClick={prevMonth}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 bg-gray-800 rounded-full border border-gray-700 hover:border-blue-500/50 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-blue-400" />
            </motion.button>

            <div className="mx-8 text-center">
              <motion.h3
                key={currentMonth}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="text-3xl font-bold text-white"
              >
                {months[currentMonth]} 2025
              </motion.h3>
            </div>

            <motion.button
              onClick={nextMonth}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 bg-gray-800 rounded-full border border-gray-700 hover:border-blue-500/50 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-blue-400" />
            </motion.button>
          </div>

          {/* Events for Current Month */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentMonth}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5 }}
            >
              {eventsByMonth[currentMonth] ? (
                <div className="space-y-6">
                  {eventsByMonth[currentMonth].map((event, index) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      whileHover={{ x: 10 }}
                      className="p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300"
                    >
                      <div className="flex flex-col lg:flex-row gap-6">
                        <div className="lg:w-1/4">
                          <img
                            src={event.image}
                            alt={event.title}
                            className="w-full h-32 lg:h-24 object-cover rounded-lg"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3 mb-3">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(event.type)}`}>
                              {event.type}
                            </span>
                            {event.featured && (
                              <div className="flex items-center space-x-1 text-yellow-400">
                                <Star className="w-4 h-4" />
                                <span className="text-xs">Featured</span>
                              </div>
                            )}
                          </div>
                          
                          <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
                          <p className="text-gray-400 mb-3">{event.description}</p>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                            <div className="flex items-center text-blue-400">
                              <Calendar className="w-4 h-4 mr-2" />
                              {event.date}
                            </div>
                            <div className="flex items-center text-green-400">
                              <Clock className="w-4 h-4 mr-2" />
                              {event.time}
                            </div>
                            <div className="flex items-center text-purple-400">
                              <MapPin className="w-4 h-4 mr-2" />
                              {event.location}
                            </div>
                          </div>
                        </div>
                        
                        <div className="lg:w-1/4 flex flex-col justify-between">
                          <div className="text-center lg:text-right mb-4">
                            <div className="text-2xl font-bold text-blue-400">{event.attendees}</div>
                            <div className="text-gray-400 text-xs">Expected</div>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
                          >
                            Learn More
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <Calendar className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-400 mb-2">No events scheduled</h3>
                  <p className="text-gray-500">Check back later for upcoming events in {months[currentMonth]}</p>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Stay Connected
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Subscribe to our newsletter to get notified about upcoming events and conferences
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-white placeholder-gray-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default EventsPage;