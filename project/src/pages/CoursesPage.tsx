import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, BookOpen, Clock, Users, Award } from 'lucide-react';

const CoursesPage = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [flippedCard, setFlippedCard] = useState(null);

  const categories = [
    {
      title: 'Machine Learning',
      courses: [
        {
          title: 'Introduction to Machine Learning',
          level: 'Beginner',
          duration: '12 weeks',
          students: '2,500+',
          description: 'Learn the fundamentals of machine learning algorithms and applications.',
          details: 'Cover supervised and unsupervised learning, regression, classification, and clustering techniques.',
          skills: ['Python', 'Scikit-learn', 'Data Analysis', 'Statistics'],
        },
        {
          title: 'Deep Learning Specialization',
          level: 'Advanced',
          duration: '16 weeks',
          students: '1,800+',
          description: 'Master neural networks and deep learning architectures.',
          details: 'Explore CNNs, RNNs, GANs, and transformer architectures with hands-on projects.',
          skills: ['TensorFlow', 'PyTorch', 'Computer Vision', 'NLP'],
        },
        {
          title: 'Reinforcement Learning',
          level: 'Expert',
          duration: '14 weeks',
          students: '900+',
          description: 'Advanced course on reinforcement learning and decision-making systems.',
          details: 'Learn Q-learning, policy gradients, and multi-agent systems.',
          skills: ['OpenAI Gym', 'Deep Q-Networks', 'Policy Optimization'],
        },
      ],
    },
    {
      title: 'Computer Vision',
      courses: [
        {
          title: 'Fundamentals of Computer Vision',
          level: 'Intermediate',
          duration: '10 weeks',
          students: '1,200+',
          description: 'Learn image processing and computer vision techniques.',
          details: 'Cover image filters, feature detection, and object recognition.',
          skills: ['OpenCV', 'Image Processing', 'Feature Extraction'],
        },
        {
          title: 'Advanced Computer Vision',
          level: 'Advanced',
          duration: '12 weeks',
          students: '800+',
          description: 'Deep dive into modern computer vision with deep learning.',
          details: 'Implement state-of-the-art models for detection and segmentation.',
          skills: ['YOLO', 'R-CNN', 'Semantic Segmentation', 'GANs'],
        },
      ],
    },
    {
      title: 'Natural Language Processing',
      courses: [
        {
          title: 'NLP Fundamentals',
          level: 'Beginner',
          duration: '8 weeks',
          students: '1,500+',
          description: 'Introduction to natural language processing and text analysis.',
          details: 'Learn text preprocessing, sentiment analysis, and language modeling.',
          skills: ['NLTK', 'spaCy', 'Text Mining', 'Sentiment Analysis'],
        },
        {
          title: 'Advanced NLP with Transformers',
          level: 'Expert',
          duration: '14 weeks',
          students: '700+',
          description: 'Master modern NLP with transformer architectures.',
          details: 'Work with BERT, GPT, and T5 models for various NLP tasks.',
          skills: ['Transformers', 'BERT', 'GPT', 'Hugging Face'],
        },
      ],
    },
    {
      title: 'AI Ethics & Society',
      courses: [
        {
          title: 'AI Ethics and Responsibility',
          level: 'All Levels',
          duration: '6 weeks',
          students: '2,000+',
          description: 'Explore ethical considerations in AI development and deployment.',
          details: 'Discuss bias, fairness, privacy, and societal impact of AI systems.',
          skills: ['Ethical AI', 'Bias Detection', 'Fairness Metrics'],
        },
        {
          title: 'AI Policy and Governance',
          level: 'Advanced',
          duration: '8 weeks',
          students: '500+',
          description: 'Study AI regulation, policy-making, and governance frameworks.',
          details: 'Analyze current AI policies and their impact on innovation.',
          skills: ['Policy Analysis', 'Regulation', 'Governance'],
        },
      ],
    },
  ];

  const getLevelColor = (level) => {
    switch (level) {
      case 'Beginner': return 'text-green-400 bg-green-400/10';
      case 'Intermediate': return 'text-yellow-400 bg-yellow-400/10';
      case 'Advanced': return 'text-orange-400 bg-orange-400/10';
      case 'Expert': return 'text-red-400 bg-red-400/10';
      default: return 'text-blue-400 bg-blue-400/10';
    }
  };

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
            AI Courses
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            Comprehensive curriculum designed to take you from beginner to expert in artificial intelligence and machine learning.
          </motion.p>
        </div>
      </section>

      {/* Course Categories */}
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
              Course Categories
            </h2>
            <p className="text-xl text-gray-400">
              Choose your learning path in artificial intelligence
            </p>
          </motion.div>

          {/* Category Accordion */}
          <div className="space-y-4">
            {categories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
                viewport={{ once: true }}
                className="border border-gray-700 rounded-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900"
              >
                <button
                  onClick={() => setActiveCategory(activeCategory === categoryIndex ? -1 : categoryIndex)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-700/50 transition-colors"
                >
                  <h3 className="text-2xl font-bold text-white">{category.title}</h3>
                  <motion.div
                    animate={{ rotate: activeCategory === categoryIndex ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown className="w-6 h-6 text-blue-400" />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {activeCategory === categoryIndex && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0">
                        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                          {category.courses.map((course, courseIndex) => (
                            <motion.div
                              key={courseIndex}
                              className="relative h-80 cursor-pointer"
                              onClick={() => setFlippedCard(flippedCard === `${categoryIndex}-${courseIndex}` ? null : `${categoryIndex}-${courseIndex}`)}
                              whileHover={{ scale: 1.02 }}
                            >
                              <motion.div
                                className="absolute inset-0 w-full h-full rounded-xl"
                                style={{ transformStyle: 'preserve-3d' }}
                                animate={{
                                  rotateY: flippedCard === `${categoryIndex}-${courseIndex}` ? 180 : 0
                                }}
                                transition={{ duration: 0.6 }}
                              >
                                {/* Front of card */}
                                <div className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-br from-gray-700 to-gray-800 border border-gray-600 p-6 flex flex-col justify-between backface-hidden">
                                  <div>
                                    <div className="flex items-center justify-between mb-4">
                                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getLevelColor(course.level)}`}>
                                        {course.level}
                                      </span>
                                      <BookOpen className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <h4 className="text-xl font-bold text-white mb-3">{course.title}</h4>
                                    <p className="text-gray-400 text-sm mb-4">{course.description}</p>
                                  </div>
                                  <div className="space-y-2">
                                    <div className="flex items-center text-gray-400 text-sm">
                                      <Clock className="w-4 h-4 mr-2" />
                                      {course.duration}
                                    </div>
                                    <div className="flex items-center text-gray-400 text-sm">
                                      <Users className="w-4 h-4 mr-2" />
                                      {course.students} enrolled
                                    </div>
                                  </div>
                                </div>

                                {/* Back of card */}
                                <div className="absolute inset-0 w-full h-full rounded-xl bg-gradient-to-br from-blue-600 to-purple-700 border border-blue-500 p-6 flex flex-col justify-between backface-hidden rotate-y-180">
                                  <div>
                                    <div className="flex items-center mb-4">
                                      <Award className="w-6 h-6 text-white mr-2" />
                                      <span className="text-white font-semibold">Course Details</span>
                                    </div>
                                    <p className="text-white/90 text-sm mb-4">{course.details}</p>
                                    <h5 className="text-white font-semibold mb-2">Skills You'll Learn:</h5>
                                    <div className="flex flex-wrap gap-2">
                                      {course.skills.map((skill, skillIndex) => (
                                        <span
                                          key={skillIndex}
                                          className="px-2 py-1 bg-white/20 rounded text-white text-xs"
                                        >
                                          {skill}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                  <button className="w-full bg-white text-blue-600 font-semibold py-3 rounded-lg hover:bg-gray-100 transition-colors">
                                    Enroll Now
                                  </button>
                                </div>
                              </motion.div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900/10 to-purple-900/10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Ready to Start Learning?
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Join thousands of students advancing their AI skills with our comprehensive courses
            </p>
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
              Browse All Courses
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default CoursesPage;