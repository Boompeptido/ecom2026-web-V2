
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import projects from '../../data/projects'
const categories = [
    'All Projects',
    'PCB Design',
    'Embedded System',
    'Firmware'
]

const Portfolio = () => {
    const [activeCategory, setActiveCategory] = useState('All Projects')

    const filteredProjects = activeCategory === 'All Projects'
        ? projects
        : projects.filter(item => item.category === activeCategory)

    return (
        <section className="container mx-auto px-4 py-16">

            {/* Heading */}
            <div className="text-center mb-12">
                <p className="text-blue-600 font-bold tracking-widest text-sm">
                    OUR PORTFOLIO
                </p>

                <h2 className="text-4xl md:text-5xl font-bold mt-3">
                    Featured Projects
                </h2>

                <p className="text-gray-500 mt-4">
                    Explore our electronics engineering projects
                </p>
            </div>

            {/* Filter */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
                {categories.map(category => (
                    <button
                        key={category}
                        onClick={() => setActiveCategory(category)}
                        className={`px-5 py-2.5 rounded-full text-sm font-semibold transition
                        ${activeCategory === category
                                ? 'bg-blue-600 text-white'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {category}
                    </button>
                ))}
            </div>

            {/* Projects */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                {filteredProjects.map(item => (
                    <Link
                        to={`/service/project/${item.slug}`}
                        key={item.id}
                        className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition duration-300"
                    >

                        {/* Image */}
                        <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                            <img
                                src={item.cover}
                                alt={item.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                            />
                        </div>

                        {/* Content */}
                        <div className="p-6">

                            <p className="text-blue-600 text-xs font-bold uppercase tracking-wider">
                                {item.category}
                            </p>

                            <h3 className="text-xl font-bold mt-2 group-hover:text-blue-600 transition">
                                {item.title}
                            </h3>

                            <p className="text-gray-500 text-sm mt-3 leading-relaxed">
                                {item.shortDescription}
                            </p>

                            <div className="flex justify-between items-center mt-6 pt-4 border-t">
                                <span className="text-sm font-semibold">
                                    View Project
                                </span>

                                <ArrowUpRight
                                    size={20}
                                    className="group-hover:text-blue-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                                />
                            </div>

                        </div>

                    </Link>
                ))}

            </div>

            {filteredProjects.length === 0 && (
                <p className="text-center text-gray-500 py-10">
                    No projects found.
                </p>
            )}

        </section>
    )
}

export default Portfolio
