
import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
    ArrowLeft,
    ArrowUpRight,
    CheckCircle2,
    Cpu,
    CircuitBoard,
    Calendar,
    Layers
} from 'lucide-react'

import projects from '../../data/projects'

const ProjectDetail = () => {

    const { slug } = useParams()

    const project = projects.find(item => item.slug === slug)

    const [activeImage, setActiveImage] = useState(0)

    if (!project) {
        return (
            <div className="container mx-auto px-4 py-32 text-center">
                <h2 className="text-3xl font-bold">
                    Project Not Found
                </h2>

                <Link
                    to="/service"
                    className="inline-block mt-6 text-blue-600"
                >
                    Back to Portfolio
                </Link>
            </div>
        )
    }

    return (
        <section className="container mx-auto px-4 py-10">

            {/* Back */}
            <Link
                to="/service"
                className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-8"
            >
                <ArrowLeft size={18} />
                Back to Portfolio
            </Link>

            {/* Project Header */}
            <div className="mb-10">

                <p className="text-blue-600 font-bold tracking-widest text-sm uppercase">
                    {project.category}
                </p>

                <h1 className="text-3xl md:text-5xl font-bold mt-3">
                    {project.title}
                </h1>

                <p className="text-gray-500 mt-4 max-w-3xl leading-relaxed">
                    {project.description}
                </p>

            </div>

            {/* Project Image Gallery */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

                {/* Main Image */}
                <div className="lg:col-span-9">
                    <div className="rounded-2xl overflow-hidden bg-gray-100 aspect-[16/9]">
                        <img
                            src={project.images[activeImage]}
                            alt={project.title}
                            className="w-full h-full object-contain"
                        />
                    </div>
                </div>

                {/* Thumbnail */}
                <div className="lg:col-span-3 grid grid-cols-3 lg:grid-cols-1 gap-3">

                    {project.images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveImage(index)}
                            className={`rounded-xl overflow-hidden border-2 aspect-[16/9]
                            ${activeImage === index
                                    ? 'border-blue-600'
                                    : 'border-transparent'
                                }`}
                        >
                            <img
                                src={image}
                                alt={`${project.title} ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </button>
                    ))}

                </div>

            </div>

            {/* Project Information */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 my-12">

                <div className="bg-gray-50 rounded-xl p-6">
                    <Calendar className="text-blue-600 mb-3" />
                    <p className="text-sm text-gray-500">Project Year</p>
                    <h3 className="font-bold mt-1">{project.year}</h3>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                    <Layers className="text-blue-600 mb-3" />
                    <p className="text-sm text-gray-500">Client / Project</p>
                    <h3 className="font-bold mt-1">{project.client}</h3>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                    <CheckCircle2 className="text-blue-600 mb-3" />
                    <p className="text-sm text-gray-500">Project Status</p>
                    <h3 className="font-bold mt-1">{project.status}</h3>
                </div>

            </div>

            {/* Project Features */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 my-16">

                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <CircuitBoard className="text-blue-600" size={25} />
                        <h2 className="text-2xl font-bold">
                            Project Features
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {project.features.map((feature, index) => (
                            <div key={index} className="flex items-start gap-3">
                                <CheckCircle2
                                    size={20}
                                    className="text-green-500 mt-0.5 shrink-0"
                                />
                                <p className="text-gray-600">{feature}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <Cpu className="text-blue-600" size={25} />
                        <h2 className="text-2xl font-bold">
                            Technologies
                        </h2>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {project.technologies.map((tech, index) => (
                            <span
                                key={index}
                                className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-semibold"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

            </div>


        </section>
    )
}

export default ProjectDetail
