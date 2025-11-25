'use client'

import { useState } from 'react'

interface Skill {
  name: string
  level: number
}

const skills: Skill[] = [
  { name: 'Databricks', level: 5 },
  { name: 'Python', level: 5 },
  { name: 'SQL', level: 5 },
  { name: 'PySpark', level: 5 },
  { name: 'Power BI', level: 4 },
  { name: 'Azure Doc Intel', level: 4 },
]

export default function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | 'loading' | null
    message: string
  }>({ type: null, message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus({ type: 'loading', message: '' })

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus({ type: 'success', message: 'Message sent successfully!' })
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => {
          setStatus({ type: null, message: '' })
        }, 3000)
      } else {
        throw new Error(data.error || 'Failed to send message')
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message:
          error instanceof Error
            ? error.message
            : 'Failed to send message. Please try again.',
      })
    }
  }

  return (
    <>
      <div className="max-w-4xl mx-auto my-8 bg-white shadow-xl rounded-lg overflow-hidden border-t-8 border-primary">
        {/* Header / Contact Info */}
        <header className="p-8 md:p-10 text-center border-b border-gray-100">
          <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
            Juan Jose Cardona
          </h1>
          <div className="flex flex-wrap justify-center gap-y-2 gap-x-4 text-sm text-gray-600 mt-4">
            <a
              href="tel:+524773920529"
              className="hover:text-primary transition-colors flex items-center gap-1"
            >
              <i className="fas fa-phone-alt text-xs"></i> +52 4773920529
            </a>
            <span className="hidden sm:inline text-gray-300">|</span>
            <a
              href="mailto:joscardona@icloud.com"
              className="hover:text-primary transition-colors flex items-center gap-1"
            >
              <i className="fas fa-envelope text-xs"></i> joscardona@icloud.com
            </a>
            <span className="hidden sm:inline text-gray-300">|</span>
            <a
              href="https://linkedin.com/in/jjcardon"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors flex items-center gap-1"
            >
              <i className="fab fa-linkedin-in text-xs"></i> linkedin.com/in/jjcardon
            </a>
            <span className="hidden sm:inline text-gray-300">|</span>
            <span className="flex items-center gap-1">
              <i className="fas fa-map-marker-alt text-xs"></i> Mexico City, Mexico
            </span>
          </div>
        </header>

        <div className="p-8 md:p-10 space-y-10">
          {/* Objective */}
          <section>
            <h2 className="text-lg font-bold text-primary uppercase tracking-wide border-b border-gray-200 pb-2 mb-4">
              Objective
            </h2>
            <p className="text-gray-700 leading-relaxed text-sm md:text-base text-justify">
              Data & Analytics Manager in Grupo Bimbo&apos;s Global Internal Audit (GIA)
              department with 6.5+ years delivering audit analytics, risk indicators, and
              self-serve AI and Analytics tooling at global scale. Former lead data
              engineer for GIA&apos;s Databricks migration; fluent in Python, SQL, Spark and
              applied AI (LLMs, OCR, agents). I build reliable pipelines, actionable
              dashboards, and AI-assisted workflows that shorten audit cycles and raise
              detection quality. Manage a team of 6 (within a 15-person D&A org) and
              partner closely with internal auditors to translate process expertise into
              repeatable data products.
            </p>
          </section>

          {/* Work Experience */}
          <section>
            <h2 className="text-lg font-bold text-primary uppercase tracking-wide border-b border-gray-200 pb-2 mb-6">
              Work Experience
            </h2>

            {/* Job 1 */}
            <div className="mb-8">
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                <div className="text-base font-bold text-gray-900">
                  Manager, Data & Analytics{' '}
                  <span className="font-bold text-gray-900 ml-1">Grupo Bimbo</span>
                </div>
                <div className="text-sm text-gray-500 font-medium mt-1 md:mt-0">
                  2023–Present
                </div>
              </div>
              <ul className="list-disc list-outside ml-5 space-y-2 text-sm text-gray-700">
                <li>
                  Lead a 5-person pod within a 12-member D&A team; prioritized roadmap
                  across commercial incidents, dynamic risk assessment, and
                  document-digitization initiatives.
                </li>
                <li>
                  Owned Databricks strategy for GIA: governance (Unity Catalog),
                  reliability (DLT), and performance tuning for global datasets.
                </li>
                <li>
                  Defined analytics standards (branching/PRs, code review checklists, data
                  quality SLAs, dashboard spec templates) to reduce cycle time from request
                  → insight.
                </li>
                <li>
                  Partnered with audit directors to embed analytics into planning, scoping,
                  fieldwork, and reporting; coached non-technical auditors to self-serve
                  safely.
                </li>
              </ul>
            </div>

            {/* Job 2 */}
            <div>
              <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                <div className="text-base font-bold text-gray-900">
                  Lead Data Engineer / Senior Data Analyst
                </div>
                <div className="text-sm text-gray-500 font-medium mt-1 md:mt-0">
                  2019–2023
                </div>
              </div>
              <ul className="list-disc list-outside ml-5 space-y-2 text-sm text-gray-700">
                <li>
                  Drove the migration to Databricks, consolidating legacy scripts into
                  governed pipelines (Delta) and establishing testable, incremental loads.
                </li>
                <li>
                  Built Document Intelligence (OCR + extraction) on Azure Document
                  Intelligence, enabling faster evidence collection for audits.
                </li>
                <li>
                  Developed risk indicators and anomaly rules for commercial/sales
                  operations, exposing them via Power BI/Databricks SQL to auditors
                  worldwide.
                </li>
                <li>
                  Prototyped GenAI assistants for auditors with confidentiality and
                  reproducibility.
                </li>
              </ul>
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="text-lg font-bold text-primary uppercase tracking-wide border-b border-gray-200 pb-2 mb-4">
              Education
            </h2>
            <div className="flex justify-between items-baseline text-sm md:text-base">
              <div>
                <div className="font-bold text-gray-900">ITAM</div>
                <div className="text-gray-600">B.A. in Finance</div>
              </div>
              <div className="text-gray-500 font-medium">2021</div>
            </div>
          </section>

          {/* Skills */}
          <section>
            <h2 className="text-lg font-bold text-primary uppercase tracking-wide border-b border-gray-200 pb-2 mb-6">
              Skills
            </h2>

            {/* Dot Ratings Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 mb-6">
              {skills.map((skill) => (
                <div key={skill.name} className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-gray-700">
                    {skill.name}
                  </span>
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className={`w-2.5 h-2.5 rounded-full ${
                          i < skill.level ? 'bg-primary' : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Skills */}
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 space-y-3 border border-gray-100">
              <p>
                <strong className="text-gray-900">Data Engineering & Lakehouse:</strong>{' '}
                Databricks (Spark, Delta, Unity Catalog, DLT), Databricks SQL, MLflow, job
                orchestration, cost/perf tuning
              </p>
              <p>
                <strong className="text-gray-900">Analytics & BI:</strong> Risk indicators,
                anomaly detection, fraud/ORC heuristics, KPI/OKR design, Power BI;
                Streamlit/Superset for self-serve
              </p>
              <p>
                <strong className="text-gray-900">AI/ML:</strong> Azure Document
                Intelligence (Form Recognizer), LLM assistants/agents, prompt design,
                retrieval/Q&A on enterprise data
              </p>
              <p>
                <strong className="text-gray-900">Programming:</strong> Python, SQL,
                PySpark; (working knowledge: JavaScript/TypeScript) • Git best practices,
                code reviews, PR hygiene
              </p>
              <p>
                <strong className="text-gray-900">Leadership:</strong> Team management,
                stakeholder alignment, training & enablement (data literacy, &apos;data
                champions&apos;), audit co-creation
              </p>
            </div>
          </section>

          {/* Contact Form Area (No Print) */}
          <section className="no-print mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-lg font-bold text-primary uppercase tracking-wide mb-6">
              Get in Touch
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs font-semibold text-gray-600 uppercase mb-1"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition text-sm"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold text-gray-600 uppercase mb-1"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition text-sm"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold text-gray-600 uppercase mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full px-4 py-2 rounded border border-gray-300 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition text-sm"
                  placeholder="Hi Juan, I'd like to discuss a project..."
                />
              </div>

              <div className="flex items-center justify-between">
                {status.type && (
                  <div
                    className={`text-sm font-medium ${
                      status.type === 'success'
                        ? 'text-green-600'
                        : status.type === 'error'
                        ? 'text-red-500'
                        : 'text-gray-500'
                    }`}
                  >
                    {status.message}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="bg-primary hover:bg-indigo-600 text-white font-semibold py-2 px-6 rounded transition-colors text-sm shadow-md flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
                >
                  {status.type === 'loading' ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <i className="fas fa-paper-plane text-xs"></i>
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center pb-8 text-gray-400 text-xs">
        <p>&copy; 2025 Juan Jose Cardona. Built with Next.js & Tailwind CSS.</p>
      </footer>
    </>
  )
}
