import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Link, useParams } from "react-router";
import {
   FiMoon,
   FiSun,
   FiArrowLeft,
   FiCalendar,
   FiUser,
   FiTag,
   FiSearch,
   FiMenu,
   FiX
} from "react-icons/fi";


// Blog Data
const blogData = [
   {
      id: 1,
      title: "The Power of Simplicity in Design",
      excerpt: "Good design is as little design as possible. Discover why simplicity wins...",
      image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fFVJJTIwRGVzaWdufGVufDB8fDB8fHww",
      author: "Priyank Sharma",
      date: "2025-08-17",
      tags: ["Design", "Minimalism", "UI"],
      content: `### Introduction\nSimplicity enhances clarity and user experience. Learn how minimalism leads to better design decisions.`
   },
   {
      id: 2,
      title: "JavaScript Async/Await Demystified",
      excerpt: "Async/Await makes handling promises elegant. Let’s break it down with examples...",
      image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8SmF2YXNjcmlwdHxlbnwwfHwwfHx8MA%3D%3D",
      author: "Priyank Sharma",
      date: "2025-08-15",
      tags: ["JavaScript", "Async", "Coding"],
      content: `### The Problem\nCallback hell is real. Async/Await helps write cleaner, more readable asynchronous code.`
   },
   {
      id: 3,
      title: "Tailwind CSS: Utility-First Revolution",
      excerpt: "Tailwind CSS changes how we write styles. Explore its utility-first approach...",
      image: "https://tse2.mm.bing.net/th/id/OIP.KUnGUdLWOU9OTAZVO5rdswHaD4?rs=1&pid=ImgDetMain&o=7&rm=3",
      author: "Deepak Verma",
      date: "2025-08-14",
      tags: ["CSS", "Tailwind", "Frontend"],
      content: `### Why Tailwind?\nUtility classes offer speed and flexibility. Build responsive designs faster with Tailwind.`
   },
   {
      id: 4,
      title: "React Hooks: A Beginner’s Guide",
      excerpt: "Hooks simplify state and lifecycle management in React apps...",
      image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8UmVhY3QlMjBIb29rc3xlbnwwfHwwfHx8MA%3D%3D",
      author: "Priyank Sharma",
      date: "2025-08-12",
      tags: ["React", "Frontend", "Hooks"],
      content: `### Why Hooks?\nThey replace complex class components with simple functional components.`
   },
   {
      id: 5,
      title: "Mastering Git & GitHub",
      excerpt: "Version control is the backbone of collaboration. Learn the essentials...",
      image: "https://i.pinimg.com/1200x/b2/c5/e6/b2c5e65384b1b0ea4cd351b6155e1b29.jpg",
      author: "Deepak Verma",
      date: "2025-08-10",
      tags: ["Git", "Collaboration", "Tools"],
      content: `### Importance\nGitHub enables teamwork, code history, and open-source contributions.`
   },
   {
      id: 6,
      title: "Productivity Hacks for Developers",
      excerpt: "Maximize your coding output with proven strategies...",
      image: "https://i.pinimg.com/1200x/56/67/93/5667936906181a6fbe0501b471e2b5bd.jpg",
      author: "Priyank Sharma",
      date: "2025-08-09",
      tags: ["Productivity", "Developers", "Workflow"],
      content: `### Hacks\nTime blocking, keyboard shortcuts, and deep work increase efficiency.`
   },
   {
      id: 7,
      title: "Node.js: Powering the Backend",
      excerpt: "From APIs to real-time apps, Node.js is everywhere...",
      image: "https://i.pinimg.com/1200x/fe/5c/40/fe5c407ce032890ac030734fbe1149bd.jpg",
      author: "Priyank Sharma",
      date: "2025-08-08",
      tags: ["Node.js", "Backend", "JavaScript"],
      content: `### Why Node?\nNon-blocking I/O and scalability make it ideal for modern apps.`
   },
   {
      id: 8,
      title: "Understanding REST APIs",
      excerpt: "APIs are the bridge of the web. Let’s decode REST and its importance...",
      image: "https://i.pinimg.com/1200x/cc/a0/6c/cca06c09520b96981da5b58eb5b00b36.jpg",
      author: "Deepak Verma",
      date: "2025-08-06",
      tags: ["API", "Backend", "REST"],
      content: `### REST Basics\nIt standardizes how systems communicate using HTTP methods.`
   },
   {
      id: 9,
      title: "The Rise of TypeScript",
      excerpt: "Typed JavaScript improves scalability and maintainability...",
      image: "https://i.pinimg.com/1200x/cf/d6/bc/cfd6bcf70e45b9ff18461b1f1ee79c7b.jpg",
      author: "Priyank Sharma",
      date: "2025-08-05",
      tags: ["TypeScript", "JavaScript", "Frontend"],
      content: `### Benefits\nStrong typing prevents bugs and improves developer experience.`
   },
   {
      id: 10,
      title: "UI/UX Design Trends 2025",
      excerpt: "Explore the latest design patterns shaping digital products...",
      image: "https://i.pinimg.com/736x/ea/25/b9/ea25b95af7a45615c15e1d2f37a50a15.jpg",
      author: "Deepak Verma",
      date: "2025-08-03",
      tags: ["UI", "UX", "Trends"],
      content: `### Trends\nGlassmorphism, dark mode, and accessibility are in focus.`
   },
   {
      id: 11,
      title: "Building with Next.js",
      excerpt: "Server-side rendering made simple. Why Next.js is loved by developers...",
      image: "https://i.pinimg.com/736x/e9/20/81/e92081263f620e23a2a243e031324301.jpg",
      author: "Priyank Sharma",
      date: "2025-08-01",
      tags: ["Next.js", "React", "SSR"],
      content: `### Advantage\nNext.js offers performance and SEO benefits for modern apps.`
   },
   {
      id: 12,
      title: "AI in Web Development",
      excerpt: "Artificial Intelligence is transforming how we build digital experiences...",
      image: "https://i.pinimg.com/736x/a5/56/ed/a556ed3692fd5fd2ea5b25f0f0115531.jpg",
      author: "Deepak Verma",
      date: "2025-07-30",
      tags: ["AI", "Web", "Innovation"],
      content: `### Impact\nAI-driven tools accelerate development and personalize user experiences.`
   }
];

// Header Component
const Header = ({ darkMode, setDarkMode, setMobileMenuOpen, mobileMenuOpen }) => {
   const [searchTerm, setSearchTerm] = useState("");

   return (
      <header className={`sticky top-0 z-50 transition-all duration-300 ${darkMode
         ? 'bg-gray-900/95 border-gray-800'
         : 'bg-white/95 border-gray-200'
         } backdrop-blur-sm border-b`}>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
               {/* Logo */}
               <Link to="/" className="flex items-center space-x-2 group">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${darkMode ? 'bg-blue-600' : 'bg-blue-500'
                     } group-hover:scale-105 transition-transform`}>
                     <span className="text-white font-bold text-lg">B</span>
                  </div>
                  <span className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                     Blogify
                  </span>
               </Link>

               {/* Desktop Navigation */}
               <div className="hidden md:flex items-center space-x-6">
                  <div className="relative">
                     <FiSearch className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`} />
                     <input
                        type="text"
                        placeholder="Search articles..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={`pl-10 pr-4 py-2 rounded-full border transition-colors ${darkMode
                           ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                           : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                           } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                     />
                  </div>

                  <button
                     onClick={() => setDarkMode(!darkMode)}
                     className={`p-2 rounded-full transition-colors ${darkMode
                        ? 'hover:bg-gray-800 text-gray-300'
                        : 'hover:bg-gray-100 text-gray-600'
                        }`}
                  >
                     {darkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
                  </button>
               </div>

               {/* Mobile Menu Button */}
               <div className="md:hidden flex items-center space-x-3">
                  <button
                     onClick={() => setDarkMode(!darkMode)}
                     className={`p-2 rounded-full transition-colors ${darkMode
                        ? 'hover:bg-gray-800 text-gray-300'
                        : 'hover:bg-gray-100 text-gray-600'
                        }`}
                  >
                     {darkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
                  </button>
                  <button
                     onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                     className={`p-2 rounded-full transition-colors ${darkMode
                        ? 'hover:bg-gray-800 text-gray-300'
                        : 'hover:bg-gray-100 text-gray-600'
                        }`}
                  >
                     {mobileMenuOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
                  </button>
               </div>
            </div>

            {/* Mobile Search */}
            {mobileMenuOpen && (
               <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="relative">
                     <FiSearch className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${darkMode ? 'text-gray-400' : 'text-gray-500'
                        }`} />
                     <input
                        type="text"
                        placeholder="Search articles..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={`w-full pl-10 pr-4 py-3 rounded-xl border transition-colors ${darkMode
                           ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400'
                           : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                           } focus:outline-none focus:ring-2 focus:ring-blue-500`}
                     />
                  </div>
               </div>
            )}
         </div>
      </header>
   );
};

// Blog Card Component
const BlogCard = ({ post, darkMode }) => {
   return (
      <Link
         to={`/post/${post.id}`}
         className={`group block rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-xl ${darkMode
            ? 'bg-gray-800 shadow-gray-900/20'
            : 'bg-white shadow-gray-200'
            } shadow-lg`}
      >
         <div className="relative overflow-hidden">
            <img
               src={post.image}
               alt={post.title}
               className="w-full h-48 sm:h-56 object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
         </div>

         <div className="p-6">
            <div className="flex flex-wrap gap-2 mb-3">
               {post.tags.slice(0, 2).map((tag, i) => (
                  <span
                     key={i}
                     className={`px-3 py-1 text-xs font-medium rounded-full transition-colors ${darkMode
                        ? 'bg-blue-600/20 text-blue-400'
                        : 'bg-blue-100 text-blue-600'
                        }`}
                  >
                     {tag}
                  </span>
               ))}
            </div>

            <h2 className={`text-xl font-bold mb-3 line-clamp-2 group-hover:text-blue-500 transition-colors ${darkMode ? 'text-gray-100' : 'text-gray-900'
               }`}>
               {post.title}
            </h2>

            <p className={`text-sm mb-4 line-clamp-3 leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'
               }`}>
               {post.excerpt}
            </p>

            <div className={`flex items-center justify-between text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'
               }`}>
               <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-1">
                     <FiUser className="w-3 h-3" />
                     <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                     <FiCalendar className="w-3 h-3" />
                     <span>{post.date}</span>
                  </div>
               </div>
               <span className="font-medium">{post.readTime}</span>
            </div>
         </div>
      </Link>
   );
};

// Home Page
const Home = ({ darkMode }) => {
   return (
      <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'
         }`}>
         {/* Hero Section */}
         <section className={`py-16 px-4 sm:px-6 lg:px-8 ${darkMode ? 'bg-gradient-to-br from-gray-900 via-blue-900/20 to-gray-900' : 'bg-gradient-to-br from-blue-50 via-white to-purple-50'
            }`}>
            <div className="max-w-4xl mx-auto text-center">
               <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                  Welcome to{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                     Blogify
                  </span>
               </h1>
               <p className={`text-lg sm:text-xl mb-8 max-w-2xl mx-auto leading-relaxed ${darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                  Discover insights, tutorials, and stories about web development, design, and technology.
                  Join our community of passionate developers and creators.
               </p>
               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 hover:scale-105">
                     Start Reading
                  </button>
                  <button className={`px-8 py-3 border-2 rounded-full font-semibold transition-all duration-300 hover:scale-105 ${darkMode
                     ? 'border-gray-700 text-gray-300 hover:bg-gray-800'
                     : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                     }`}>
                     About Us
                  </button>
               </div>
            </div>
         </section>

         {/* Featured Posts */}
         <section className="py-16 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
               <div className="text-center mb-12">
                  <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'
                     }`}>
                     Featured Articles
                  </h2>
                  <p className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-gray-300' : 'text-gray-600'
                     }`}>
                     Dive into our carefully curated collection of articles covering the latest trends
                     and best practices in web development.
                  </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {blogData.map((post) => (
                     <BlogCard key={post.id} post={post} darkMode={darkMode} />
                  ))}
               </div>
            </div>
         </section>
      </div>
   );
};

// Blog Post Page
const BlogPost = ({ darkMode }) => {
   const { id } = useParams();
   const post = blogData.find((p) => p.id === parseInt(id));

   if (!post) {
      return (
         <div className={`min-h-screen flex items-center justify-center ${darkMode ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'
            }`}>
            <div className="text-center">
               <h1 className="text-4xl font-bold mb-4">404</h1>
               <p className="text-xl mb-6">Post not found</p>
               <Link
                  to="/"
                  className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
               >
                  Go Home
               </Link>
            </div>
         </div>
      );
   }

   return (
      <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'
         }`}>
         <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Back Button */}
            <Link
               to="/"
               className={`inline-flex items-center space-x-2 mb-8 text-sm font-medium transition-colors hover:text-blue-500 ${darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}
            >
               <FiArrowLeft className="w-4 h-4" />
               <span>Back to Articles</span>
            </Link>

            {/* Hero Image */}
            <div className="relative rounded-2xl overflow-hidden mb-8">
               <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            {/* Post Header */}
            <header className="mb-8">
               <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, i) => (
                     <span
                        key={i}
                        className={`inline-flex items-center px-3 py-1 text-sm font-medium rounded-full transition-colors ${darkMode
                           ? 'bg-blue-600/20 text-blue-400'
                           : 'bg-blue-100 text-blue-600'
                           }`}
                     >
                        <FiTag className="w-3 h-3 mr-1" />
                        {tag}
                     </span>
                  ))}
               </div>

               <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 leading-tight ${darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                  {post.title}
               </h1>

               <div className={`flex flex-wrap items-center gap-4 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                  <div className="flex items-center space-x-1">
                     <FiUser className="w-4 h-4" />
                     <span className="font-medium">{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                     <FiCalendar className="w-4 h-4" />
                     <span>{post.date}</span>
                  </div>
                  <span className="font-medium">{post.readTime}</span>
               </div>
            </header>

            {/* Post Content */}
            <div className={`prose prose-lg max-w-none ${darkMode
               ? 'prose-invert prose-headings:text-white prose-p:text-gray-300 prose-strong:text-white prose-code:text-blue-400'
               : 'prose-gray'
               }`}>
               {post.content.split('\n\n').map((paragraph, i) => {
                  if (paragraph.startsWith('#')) {
                     const level = paragraph.match(/^#+/)[0].length;
                     const text = paragraph.replace(/^#+\s/, '');
                     const HeadingTag = `h${level}`;
                     return (
                        <HeadingTag
                           key={i}
                           className={`${level === 1 ? 'text-3xl' : level === 2 ? 'text-2xl' : 'text-xl'
                              } font-bold mb-4 mt-8`}
                        >
                           {text}
                        </HeadingTag>
                     );
                  }

                  if (paragraph.startsWith('```')) {
                     return (
                        <pre key={i} className={`p-4 rounded-lg overflow-x-auto ${darkMode ? 'bg-gray-800' : 'bg-gray-100'
                           }`}>
                           <code>{paragraph.replace(/```\w*\n?/g, '').replace(/```/g, '')}</code>
                        </pre>
                     );
                  }

                  return (
                     <p key={i} className="mb-4 leading-relaxed">
                        {paragraph}
                     </p>
                  );
               })}
            </div>

            {/* Share Section */}
            <div className={`mt-12 pt-8 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'
               }`}>
               <div className="text-center">
                  <p className={`text-lg font-medium mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-700'
                     }`}>
                     Enjoyed this article?
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                     <button className="px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors">
                        Share on Twitter
                     </button>
                     <button className="px-6 py-2 bg-green-600 text-white rounded-full hover:bg-green-700 transition-colors">
                        Share on WhatsApp
                     </button>
                  </div>
               </div>
            </div>
         </article>
      </div>
   );
};

// Main App
const App = () => {
   const [darkMode, setDarkMode] = useState(false);
   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

   return (
      <BrowserRouter>
         <div className="min-h-screen">
            <Header
               darkMode={darkMode}
               setDarkMode={setDarkMode}
               mobileMenuOpen={mobileMenuOpen}
               setMobileMenuOpen={setMobileMenuOpen}
            />

            <main>
               <Routes>
                  <Route path="/" element={<Home darkMode={darkMode} />} />
                  <Route path="/post/:id" element={<BlogPost darkMode={darkMode} />} />
               </Routes>
            </main>
         </div>
      </BrowserRouter>
   );
};

export default App;