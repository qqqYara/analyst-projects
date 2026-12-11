import Icon from './Icon.jsx'
import { profile, technologies, contacts } from './data.js'

function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
        {profile.name} <span className="font-light text-neutral-400">Portfolio</span>
      </h1>
      <p className="mt-6 max-w-xl text-base font-light text-neutral-500 sm:text-lg">
        {profile.subtitle}
      </p>
      <a
        href="#projects"
        className="group mt-12 inline-flex items-center gap-2 rounded-full border border-neutral-900 px-6 py-3 text-sm font-medium transition hover:bg-neutral-900 hover:text-white"
      >
        View projects
        <Icon name="arrowDown" className="h-4 w-4 transition group-hover:translate-y-0.5" />
      </a>
    </section>
  )
}

function ProjectCard({ project }) {
  return (
    <div className="flex flex-col rounded-2xl border border-neutral-200 p-6 transition hover:border-neutral-400">
      <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 text-neutral-700">
        <Icon name={project.icon} />
      </div>
      <h4 className="font-medium">{project.name}</h4>
      <p className="mt-2 flex-1 text-sm font-light text-neutral-500">{project.description}</p>
      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-neutral-900 underline-offset-4 hover:underline"
      >
        View project
        <Icon name="external" className="h-4 w-4" />
      </a>
    </div>
  )
}

function Projects() {
  return (
    <section id="projects" className="scroll-mt-0 border-t border-neutral-100 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-semibold tracking-tight">Projects</h2>
        <p className="mt-2 font-light text-neutral-500">Selected work grouped by technology.</p>

        <div className="mt-16 space-y-16">
          {technologies.map((tech) => (
            <div key={tech.theme}>
              <h3 className="mb-6 text-xs uppercase tracking-[0.25em] text-neutral-500">
                {tech.theme}
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {tech.projects.map((project) => (
                  <ProjectCard key={project.name} project={project} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="border-t border-neutral-100 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-3xl font-semibold tracking-tight">Contact</h2>
        <p className="mt-2 font-light text-neutral-500">Open to new opportunities — feel free to reach out.</p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <a
            href={`tel:${contacts.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-4 rounded-2xl border border-neutral-200 p-6 transition hover:border-neutral-400"
          >
            <Icon name="phone" className="h-5 w-5 text-neutral-500" />
            <span>{contacts.phone}</span>
          </a>
          <a
            href={`mailto:${contacts.email}`}
            className="flex items-center gap-4 rounded-2xl border border-neutral-200 p-6 transition hover:border-neutral-400"
          >
            <Icon name="mail" className="h-5 w-5 text-neutral-500" />
            <span>{contacts.email}</span>
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {contacts.socials.map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-5 py-2.5 text-sm transition hover:border-neutral-900 hover:bg-neutral-900 hover:text-white"
            >
              <Icon name={social.icon} className="h-4 w-4" />
              {social.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <main>
      <Hero />
      <Projects />
      <Contact />
      <footer className="px-6 py-10 text-center text-xs text-neutral-400">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </main>
  )
}
