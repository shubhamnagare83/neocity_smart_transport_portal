import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye, ExternalLink, Users, Calendar, Award, TrendingUp } from 'lucide-react';

const ResearchPage = () => {
  const [counters, setCounters] = useState({
    publications: 0,
    patents: 0,
    collaborations: 0,
    citations: 0,
  });

  const targetValues = {
    publications: 847,
    patents: 156,
    collaborations: 89,
    citations: 12450,
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCounters(prev => ({
        publications: prev.publications < targetValues.publications ? prev.publications + 7 : targetValues.publications,
        patents: prev.patents < targetValues.patents ? prev.patents + 1 : targetValues.patents,
        collaborations: prev.collaborations < targetValues.collaborations ? prev.collaborations + 1 : targetValues.collaborations,
        citations: prev.citations < targetValues.citations ? prev.citations + 103 : targetValues.citations,
      }));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const researchAreas = [
    {
      title: 'Machine Learning Optimization',
      description: 'Developing novel algorithms for improved training efficiency and model performance.',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
      lead: 'Dr. Sarah Chen',
      team: 8,
      papers: 23,
      funding: '$2.3M',
    },
    {
      title: 'Computer Vision for Healthcare',
      description: 'Applying advanced computer vision techniques to medical imaging and diagnosis.',
      image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?auto=compress&cs=tinysrgb&w=400',
      lead: 'Dr. Marcus Rodriguez',
      team: 12,
      papers: 31,
      funding: '$1.8M',
    },
    {
      title: 'Natural Language Understanding',
      description: 'Advancing conversational AI and language comprehension systems.',
      image: 'https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg?auto=compress&cs=tinysrgb&w=400',
      lead: 'Dr. Aisha Patel',
      team: 15,
      papers: 28,
      funding: '$3.1M',
    },
    {
      title: 'Autonomous Systems',
      description: 'Research in self-driving vehicles and autonomous robotics systems.',
      image: 'https://images.pexels.com/photos/8386434/pexels-photo-8386434.jpeg?auto=compress&cs=tinysrgb&w=400',
      lead: 'Dr. James Liu',
      team: 10,
      papers: 19,
      funding: '$2.7M',
    },
    {
      title: 'AI Ethics & Fairness',
      description: 'Ensuring responsible AI development and addressing algorithmic bias.',
      image: 'https://images.pexels.com/photos/8439093/pexels-photo-8439093.jpeg?auto=compress&cs=tinysrgb&w=400',
      lead: 'Dr. Elena Vasquez',
      team: 6,
      papers: 15,
      funding: '$1.2M',
    },
    {
      title: 'Quantum Machine Learning',
      description: 'Exploring the intersection of quantum computing and artificial intelligence.',
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
      lead: 'Dr. Mikhail Petrov',
      team: 9,
      papers: 12,
      funding: '$1.9M',
    },
  ];

  const labs = [
    {
      name: 'Neural Architecture Search Lab',
      focus: 'Automated neural network design',
      equipment: 'High-performance GPU clusters, quantum simulators',
      achievements: 'Breakthrough in automated model design, 15 patents filed',
    },
    {
      name: 'Cognitive Robotics Lab',
      focus: 'Human-robot interaction and cognitive systems',
      equipment: 'Advanced robotics platforms, motion capture systems',
      achievements: 'Award-winning autonomous navigation system',
    },
    {
      name: 'Ethical AI Research Center',
      focus: 'AI safety, bias detection, and responsible development',
      equipment: 'Large-scale computing infrastructure for bias testing',
      achievements: 'Industry-leading fairness evaluation frameworks',
    },
  ];

  const publications = [
    {
      title: 'Transformer-Based Protein Folding Prediction',
      authors: 'Chen, S., Rodriguez, M., et al.',
      journal: 'Nature Machine Intelligence',
      year: '2024',
      citations: 342,
    },
    {
      title: 'Federated Learning for Privacy-Preserving Healthcare AI',
      authors: 'Patel, A., Liu, J., Vasquez, E.',
      journal: 'Journal of Medical AI',
      year: '2024',
      citations: 198,
    },
    {
      title: 'Quantum-Classical Hybrid Algorithms for Optimization',
      authors: 'Petrov, M., Chen, S.',
      journal: 'Physical Review X',
      year: '2023',
      citations: 267,
    },
  ];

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
            Research Excellence
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-400 max-w-3xl mx-auto"
          >
            Pushing the boundaries of artificial intelligence through groundbreaking research and innovation.
          </motion.p>
        </div>
      </section>

      {/* Research Stats */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-blue-400 mb-2">
                {counters.publications}+
              </div>
              <div className="text-gray-400">Publications</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-green-400 mb-2">
                {counters.patents}+
              </div>
              <div className="text-gray-400">Patents</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-purple-400 mb-2">
                {counters.collaborations}+
              </div>
              <div className="text-gray-400">Collaborations</div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center">
                <ExternalLink className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-orange-400 mb-2">
                {counters.citations.toLocaleString()}+
              </div>
              <div className="text-gray-400">Citations</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Research Areas */}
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
              Research Areas
            </h2>
            <p className="text-xl text-gray-400">
              Cutting-edge research across multiple AI domains
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {researchAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src={area.image}
                    alt={area.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-bold text-white mb-2">{area.title}</h3>
                    <p className="text-gray-300 text-sm mb-4">{area.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-blue-400 font-semibold">{area.team} Members</div>
                        <div className="text-gray-400">Team Size</div>
                      </div>
                      <div>
                        <div className="text-purple-400 font-semibold">{area.papers} Papers</div>
                        <div className="text-gray-400">Published</div>
                      </div>
                    </div>
                    
                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <div className="text-green-400 font-semibold">{area.funding}</div>
                        <div className="text-gray-400 text-xs">Funding</div>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center group-hover:bg-blue-500/40 transition-colors"
                      >
                        <Eye className="w-4 h-4 text-blue-400" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Labs */}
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
              Research Labs
            </h2>
            <p className="text-xl text-gray-400">
              State-of-the-art facilities for breakthrough research
            </p>
          </motion.div>

          <div className="space-y-8">
            {labs.map((lab, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`flex flex-col lg:flex-row ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''} gap-8 items-center`}
              >
                <div className="flex-1 lg:flex-none lg:w-1/2">
                  <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-2xl flex items-center justify-center border border-blue-500/20">
                    <div className="text-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="w-16 h-16 mx-auto mb-4 border-2 border-blue-400 rounded-full border-dashed"
                      />
                      <p className="text-blue-400 font-semibold">{lab.name}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="p-8 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700">
                    <h3 className="text-2xl font-bold text-white mb-3">{lab.name}</h3>
                    <p className="text-gray-400 mb-4">{lab.focus}</p>
                    
                    <div className="space-y-3">
                      <div>
                        <h4 className="text-blue-400 font-semibold mb-1">Equipment & Resources</h4>
                        <p className="text-gray-300 text-sm">{lab.equipment}</p>
                      </div>
                      <div>
                        <h4 className="text-green-400 font-semibold mb-1">Key Achievements</h4>
                        <p className="text-gray-300 text-sm">{lab.achievements}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Publications */}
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
              Recent Publications
            </h2>
            <p className="text-xl text-gray-400">
              Latest research contributions to the scientific community
            </p>
          </motion.div>

          <div className="space-y-6">
            {publications.map((pub, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ x: 10 }}
                className="p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-2">{pub.title}</h3>
                    <p className="text-gray-400 mb-2">{pub.authors}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <span className="text-blue-400">{pub.journal}</span>
                      <span className="text-gray-500">•</span>
                      <span className="text-gray-400">{pub.year}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400">{pub.citations}</div>
                      <div className="text-gray-400 text-xs">Citations</div>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-2 bg-blue-500/20 rounded-lg hover:bg-blue-500/40 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5 text-blue-400" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResearchPage;