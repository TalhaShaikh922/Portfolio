import { useState, useCallback } from "react";
import { useInView } from "react-intersection-observer";
import { ProjectCarousel3D } from "./ProjectCarousel3D";
import { ProjectModal, ShowcaseProject } from "./ProjectModal";

const PROJECTS: ShowcaseProject[] = [
  {
    id: 1,
    number: "01",
    title: "Alzheimer's MRI Detection System",
    category: "Artificial Intelligence / Machine Learning",
    shortDescription:
      "AI-based medical image analysis project examining brain MRI (.nii) scans to support Alzheimer's pattern classification with downloadable PDF reports.",
    overview:
      "An AI-based medical image analysis project designed to examine brain MRI scans and support the identification of Alzheimer's-related patterns through deep learning.",
    problemStatement:
      "Interpreting brain MRI scans and identifying patterns associated with Alzheimer's disease can be a complex process. This project explores how deep learning can assist in analysing medical imaging data and presenting model-generated results in an understandable format.",
    approachAndSolution:
      "Developed an MRI-processing and prediction workflow using Python and deep learning. The system accepts NIfTI (.nii) MRI files, preprocesses the input, passes it through the trained model and presents the model's output with a confidence score and downloadable PDF report.",
    keyFeatures: [
      "NIfTI (.nii) MRI file upload",
      "MRI preprocessing and input preparation",
      "Deep learning-based model inference",
      "Prediction output with confidence score",
      "Downloadable PDF report",
    ],
    technologies: ["Python", "PyTorch", "Streamlit", "NumPy", "NiBabel", "ReportLab"],
    githubUrl: "https://github.com/TalhaShaikh922/Alzheimer-s-MRI-Prediction-System",
    imageSrc: "/assets/projects/alzheimer-mri-preview.jpg",
    isIllustrative: true,
    previewLabel: "Illustrative MRI Preview",
  },
  {
    id: 2,
    number: "02",
    title: "Natural Essence E-Commerce Platform",
    category: "Full-Stack Web Development",
    shortDescription:
      "Full-stack e-commerce platform for a skincare and personal-care brand with product browsing, cart, authentication, and an admin dashboard.",
    overview:
      "A full-stack e-commerce platform developed for a skincare and personal-care product brand. It provides customers with a structured online shopping experience and includes administrative functionality for managing the store.",
    problemStatement:
      "Small product-based businesses need an organised online presence where customers can explore products, understand product details and manage their shopping experience. They also need an administration interface to manage their online store.",
    approachAndSolution:
      "Built a responsive e-commerce application using React and Supabase. The platform brings product discovery, authentication, shopping-cart functionality and administrative management into one application.",
    keyFeatures: [
      "Product browsing and product-detail pages",
      "Responsive shopping interface",
      "User authentication",
      "Shopping-cart functionality",
      "Supabase database integration",
      "Admin dashboard for store management",
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "Supabase"],
    githubUrl: "https://github.com/TalhaShaikh922/Natural-Essence-Irelion",
    liveUrl: "https://natural-essence-theta.vercel.app/",
    imageSrc: "/assets/projects/natural-essence-preview.jpg",
    isIllustrative: true,
    previewLabel: "natural-essence-theta.vercel.app",
  },
  {
    id: 3,
    number: "03",
    title: "Pneumonia and COVID-19 Detection",
    category: "Deep Learning / Computer Vision",
    shortDescription:
      "Deep learning project classifying chest X-ray images for pneumonia and COVID-19 patterns using CNNs, normalisation, and augmentation.",
    overview:
      "A deep learning project exploring the classification of chest X-ray images to identify image patterns associated with pneumonia and COVID-19.",
    problemStatement:
      "Analysing chest X-ray images involves examining visual patterns that may be associated with different respiratory conditions. This project explores how computer vision and convolutional neural networks can be applied to medical image classification.",
    approachAndSolution:
      "Developed a CNN-based image classification workflow using Python and TensorFlow/Keras. The approach includes image preprocessing, normalisation and augmentation before model training and classification.",
    keyFeatures: [
      "Chest X-ray image preprocessing",
      "Image normalisation",
      "Data augmentation",
      "CNN-based image classification",
      "Deep learning model workflow",
    ],
    technologies: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV"],
    imageSrc: "/assets/projects/pneumonia-xray-preview.jpg",
    isIllustrative: true,
    previewLabel: "Illustrative Chest X-Ray Preview",
  },
  {
    id: 4,
    number: "04",
    title: "Wedding Invitation Application",
    category: "Full-Stack Web Development",
    shortDescription:
      "Responsive digital wedding invitation with event schedules, guest verification, RSVP functionality, and a photo gallery.",
    overview:
      "A responsive digital wedding invitation application designed to provide guests with event information, invitation access and an interactive way to respond to the invitation.",
    problemStatement:
      "Traditional wedding invitations can make it difficult to distribute updated event information, coordinate guest responses and share event memories in one accessible place.",
    approachAndSolution:
      "Developed a web-based invitation experience using React and Supabase, bringing event details, guest invitation functionality, RSVP interaction and a photo gallery together in a responsive application.",
    keyFeatures: [
      "Digital wedding invitation interface",
      "Event information and schedule",
      "Guest invitation and mobile-number verification flow",
      "RSVP functionality",
      "Photo gallery",
      "Responsive design",
    ],
    technologies: ["React.js", "JavaScript", "Supabase"],
    githubUrl: "https://github.com/TalhaShaikh922/Wedding1",
    liveUrl: "https://wedding-invitation-six-gamma.vercel.app/",
    imageSrc: "/assets/projects/wedding-invitation-preview.jpg",
    isIllustrative: true,
    previewLabel: "wedding-invitation-six-gamma.vercel.app",
  },
  {
    id: 5,
    number: "05",
    title: "Personal Portfolio Website",
    category: "Frontend / Full-Stack Development",
    shortDescription:
      "Interactive developer portfolio built with React and TypeScript featuring a 3D hero section, project showcase, and AI-powered chatbot.",
    overview:
      "A personal developer portfolio created to present my technical background, projects, research, experience and development work through an interactive web experience.",
    problemStatement:
      "A conventional resume does not always communicate the depth of a developer's practical work. A portfolio provides a central place to demonstrate projects, technical capabilities and professional background.",
    approachAndSolution:
      "Built a responsive portfolio using React and TypeScript, combining structured content with interactive visual elements, project presentations and an AI-powered chatbot.",
    keyFeatures: [
      "Responsive portfolio interface",
      "Interactive 3D hero section",
      "Project showcase and project-detail modal",
      "AI-powered chatbot integration",
      "Dedicated sections for skills, experience, education and research",
      "Contact section",
    ],
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "Three.js", "React Three Fiber", "Supabase"],
    githubUrl: "https://github.com/TalhaShaikh922/Portfolio",
    liveUrl: "https://talha-shaikh.vercel.app/",
    imageSrc: "/assets/projects/portfolio-preview.jpg",
    isIllustrative: true,
    previewLabel: "talha-shaikh.vercel.app",
  },
];

export const Projects = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedProject = selectedIndex !== null ? PROJECTS[selectedIndex] : null;

  const handleClose = useCallback(() => setSelectedIndex(null), []);
  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? 0 : (prev - 1 + PROJECTS.length) % PROJECTS.length));
  }, []);
  const handleNext = useCallback(() => {
    setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % PROJECTS.length));
  }, []);

  return (
    <section id="projects" className="py-24 px-4 relative overflow-hidden">
      <div ref={ref} className="container mx-auto relative z-10">
        {/* Header */}
        <div className={`mb-14 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="section-label mb-3">Selected Work</p>
          <h2 className="heading-lg text-white">Projects</h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Continuous 5-Panel Curved 3D Carousel */}
        <div className={`transition-all duration-700 delay-150 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <ProjectCarousel3D
            projects={PROJECTS}
            onSelectProject={(_, index) => setSelectedIndex(index)}
            isModalOpen={selectedIndex !== null}
          />
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={handleClose}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </section>
  );
};
