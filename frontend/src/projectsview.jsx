import { useState, useEffect, useCallback } from "react";
import { client, urlFor } from "./sanityClient";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Full-Screen Lightbox ─────────────────────────────────────────── */
function ImageLightbox({
  project,
  isOpen,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) {
  // Handle page scrolling freeze and global keyboard listeners cleanly
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && hasNext) onNext();
      if (e.key === "ArrowLeft" && hasPrev) onPrev();
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose, onPrev, onNext, hasPrev, hasNext]);

  return (
    /* AnimatePresence monitors the mount/unmount state based on isOpen */
    <AnimatePresence>
      {isOpen && project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col backdrop-blur-md"
          style={{ background: "rgba(5, 5, 5, 0.98)" }}
        >
          {/* Top Bar: Title & Controls */}
          <div className="flex items-center justify-between px-6 md:px-10 py-5 border-b border-neutral-900/60 flex-shrink-0 bg-[#050505]">
            <div className="flex items-center gap-6">
              {project?.genre && (
                <span className="text-[10px] font-mono text-neutral-500 tracking-[0.2em] uppercase">
                  [{project.genre}]
                </span>
              )}
              <h2 className="text-xs font-mono text-white tracking-widest uppercase">
                {project?.title || "Untitled_Log"}
              </h2>
            </div>

            {/* Control Navigation Clusters */}
            <div className="flex items-center gap-3">
              <button
                onClick={onPrev}
                disabled={!hasPrev}
                className="w-9 h-9 flex items-center justify-center border border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-600 disabled:opacity-10 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={onNext}
                disabled={!hasNext}
                className="w-9 h-9 flex items-center justify-center border border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-600 disabled:opacity-10 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
              <button
                onClick={onClose}
                className="w-9 h-9 flex items-center justify-center border border-neutral-800 text-neutral-400 hover:text-red-400 hover:border-red-900/50 transition-all ml-2 cursor-pointer"
                title="Close (ESC)"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Main Display Port: Scaled image workspace */}
          <div className="flex-1 min-h-0 relative flex items-center justify-center p-4 md:p-12 select-none">
            <AnimatePresence mode="wait">
              <motion.img
                key={project._id || project.title}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                src={
                  project?.coverImage
                    ? urlFor(project.coverImage).width(2500).url()
                    : ""
                }
                alt={project?.title || ""}
                className="max-w-full max-h-full object-contain shadow-2xl border border-neutral-900/40"
              />
            </AnimatePresence>
          </div>

          {/* Bottom Bar: Narrative Field */}
          {project?.description && (
            <div className="px-6 md:px-10 py-5 border-t border-neutral-900/60 flex-shrink-0 bg-[#050505] text-center md:text-left font-sans">
              <p className="text-xs text-neutral-400 max-w-2xl leading-relaxed">
                {project.description}
              </p>
            </div>
          )}

          {/* Underlay Backdrop Click Area */}
          <div
            className="absolute inset-0 -z-10 cursor-zoom-out"
            onClick={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Main Component ───────────────────────────────────────────────── */
export default function ProjectsView({ filterType }) {
  const [projects, setProjects] = useState([]);
  const [activeGenre, setActiveGenre] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    client
      .fetch(
        `*[_type == "project" && mediaType == "${filterType}"] | order(_createdAt desc)`,
      )
      .then((data) => setProjects(data || []))
      .catch(() => setProjects([]));
  }, [filterType]);

  const availableGenres = [
    "all",
    ...new Set(projects.map((p) => p.genre).filter(Boolean)),
  ];
  const filteredProjects =
    activeGenre === "all"
      ? projects
      : projects.filter((p) => p.genre === activeGenre);

  const openLightbox = useCallback((idx) => setLightboxIndex(idx), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const goPrev = useCallback(
    () => setLightboxIndex((i) => (i > 0 ? i - 1 : i)),
    [],
  );
  const goNext = useCallback(
    () =>
      setLightboxIndex((i) => (i < filteredProjects.length - 1 ? i + 1 : i)),
    [filteredProjects.length],
  );

  const selectedProject =
    lightboxIndex !== null ? filteredProjects[lightboxIndex] : null;

  return (
    <>
      <div
        className="min-h-screen"
        style={{ background: "#080808", fontFamily: "'DM Mono', monospace" }}
      >
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-16 md:pt-32 md:pb-20 border-b border-neutral-900"
        >
          <p className="text-[10px] font-mono text-neutral-600 tracking-[0.25em] uppercase mb-5">
            [01] {filterType} Work
          </p>
          <h1
            className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-none mb-6"
            style={{ fontFamily: "Georgia, serif", letterSpacing: "-0.04em" }}
          >
            {filterType === "photography" ? "Photography" : "Videography"}
            <span className="text-neutral-700">©</span>
          </h1>
          <p className="text-sm text-neutral-500 max-w-md leading-relaxed">
            A curated selection of work. Click any image to view full
            resolution.
          </p>
        </motion.div>

        {/* Genre System Navigation */}
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          {availableGenres.length > 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-2 py-8 border-b border-neutral-900"
            >
              {availableGenres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => {
                    setActiveGenre(genre);
                    closeLightbox(); // Closes open lightbox to preserve index states if changing channels
                  }}
                  className={`px-4 py-1.5 text-[11px] font-mono tracking-[0.15em] uppercase transition-all duration-200 rounded-sm cursor-pointer ${
                    activeGenre === genre
                      ? "bg-white text-black"
                      : "text-neutral-600 border border-neutral-800 hover:text-neutral-300 hover:border-neutral-600"
                  }`}
                >
                  {genre}
                </button>
              ))}
            </motion.div>
          )}

          {/* Master Media Feed Mapping Layout */}
          <AnimatePresence mode="wait">
            {filteredProjects.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="py-32 text-center"
              >
                <p className="text-neutral-700 text-sm font-mono">
                  No projects found
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={activeGenre}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="py-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-900">
                  {filteredProjects.map((project, index) => (
                    <motion.div
                      key={project._id || index}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.04, duration: 0.5 }}
                      className="group relative bg-[#080808] cursor-zoom-in overflow-hidden"
                      style={{
                        aspectRatio:
                          index % 5 === 0
                            ? "4/5"
                            : index % 3 === 0
                              ? "3/4"
                              : "1/1",
                      }}
                      onClick={() => openLightbox(index)}
                    >
                      {project?.coverImage ? (
                        <img
                          src={urlFor(project.coverImage)
                            .width(800)
                            .height(800)
                            .url()}
                          alt={project.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full bg-neutral-950 flex items-center justify-center">
                          <span className="text-[10px] font-mono text-neutral-800">
                            NO IMAGE
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300" />

                      <div className="absolute top-4 left-4">
                        <span className="text-[10px] font-mono text-neutral-600 group-hover:text-neutral-400 transition-colors duration-200">
                          [{String(index + 1).padStart(2, "0")}]
                        </span>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        {project?.genre && (
                          <p className="text-[10px] font-mono text-neutral-500 tracking-[0.15em] uppercase mb-1.5">
                            {project.genre}
                          </p>
                        )}
                        <h3 className="text-white font-semibold text-base leading-snug line-clamp-2 uppercase tracking-wide">
                          {project?.title || "Untitled_Log"}
                        </h3>
                        <div className="flex items-center gap-2 mt-3">
                          <div className="w-5 h-px bg-white" />
                          <span className="text-[10px] font-mono text-neutral-400 tracking-widest uppercase">
                            Open Viewport
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Grid Footer Metrics */}
                <div className="py-10 border-t border-neutral-900 flex items-center justify-between">
                  <p className="text-[11px] font-mono text-neutral-700">
                    {filteredProjects.length}{" "}
                    {filteredProjects.length === 1 ? "project" : "projects"}
                  </p>
                  <p className="text-[11px] font-mono text-neutral-800 tracking-widest uppercase">
                    © 2026
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Lightbox Engine Injection ── */}
      <ImageLightbox
        project={selectedProject}
        isOpen={lightboxIndex !== null}
        onClose={closeLightbox}
        onPrev={goPrev}
        onNext={goNext}
        hasPrev={lightboxIndex > 0}
        hasNext={lightboxIndex < filteredProjects.length - 1}
      />
    </>
  );
}
