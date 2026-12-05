import React, { useState } from 'react';
import profilePic from './assets/my-image.jpg';

const MyPortfolio = () => {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'blog'
  const [activeNewsYear, setActiveNewsYear] = useState('2026');
  const [activeBlogCategory, setActiveBlogCategory] = useState('All');

  const handleSectionClick = (e, sectionId) => {
    e.preventDefault();
    if (activePage !== 'home') {
      setActivePage('home');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openHome = () => {
    setActivePage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBlog = () => {
    setActivePage('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const headerLinks = [
    { label: 'Email', url: 'mailto:timilehin.olajolo@gmail.com' },
    { label: 'CV', url: '#' },
    { label: 'GitHub', url: 'https://github.com/timilehinolajolo' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/timilehinolajolo' },
    { label: 'Medium', url: 'https://medium.com/@timilehinolajolo' }
  ];

  const researchAndProjects = [
    {
      year: '2026',
      title: 'Soil Moisture Prediction & ML-Informed Irrigation Scheduling for Smallholder Farms',
      authors: 'Olajolo, T. T.',
      venue: 'Federal University of Agriculture, Abeokuta (FUNAAB)',
      summary:
        'Developed Linear Regression and Random Forest models using local FUNAAB environmental measurements (temperature, relative humidity, rainfall, and sampling depth) to predict soil moisture and support precision irrigation.',
      links: [
        { label: 'Code', url: 'https://github.com/timilehinolajolo/soil-moisture-ml' }
      ]
    },
    {
      year: '2026',
      title: 'Interface Design, Explanations, and User Trust in AI-Generated Recommendations',
      authors: 'Olajolo, T. T., & Collaborator',
      venue: 'Undergraduate HCI Research Project',
      summary:
        'Investigating how frontend interface patterns and explanation structures influence users’ ability to audit, question, and calibrate trust in AI recommendations.',
      links: []
    },
    {
      year: '2026',
      title: 'SAP S/4HANA Maintenance Workflow Automation',
      authors: 'Olajolo, T. T.',
      venue: 'Seven-Up Bottling Company, Ikeja (Industrial Placement)',
      summary:
        'Built custom VBA scripts using the SAP GUI Scripting API to automate repetitive maintenance planning and logging workflows across plant utility and production line operations.',
      links: []
    },
    {
      year: '2025',
      title: 'Mini Rice Rotary Dryer Model',
      authors: 'Olajolo, T. T. (Team Leader), et al.',
      venue: 'Department of Agricultural & Bioresources Engineering, FUNAAB',
      summary:
        'Led a 10-person team to design and fabricate a continuous-flow prototype superheated steam dryer for paddy rice with a gravity-feed hopper and custom steam generation.',
      links: []
    }
  ];

  const experienceData = [
    {
      period: 'Mar 2026 — Sep 2026',
      role: 'Engineering Intern (Industrial Placement)',
      org: 'Seven-Up Bottling Company, Ikeja',
      summary:
        'Rotated across maintenance planning, utility operations, and automated production lines. Built VBA scripts with the SAP GUI Scripting API to automate maintenance planning workflows.',
      link: null
    },
    {
      period: '2024 — Present',
      role: 'Software Developer',
      org: 'Independent',
      summary:
        'Design and build clean, production web applications and user interfaces.',
      link: {
        label: 'Software Portfolio',
        url: 'https://timilehinolajolo.netlify.app/'
      }
    },
    {
      period: 'Jul 2025 — Sep 2025',
      role: 'Engineering Intern',
      org: 'Emobella Engineering',
      summary:
        'Assisted with engineering design calculations, structural planning, and technical drafting using MATLAB and AutoCAD.',
      link: null
    }
  ];

  const newsByYear = {
    '2026': [
      {
        date: 'Dec 2026',
        text: 'Accepted as a speaker at PyCon Namibia 2027 (Windhoek, Namibia) to present "Rooted in Data: Applying Machine Learning to Soil and Water Conservation," with a full travel grant.',
        link: null
      },
      {
        date: 'Oct 2026',
        text: 'Appointed as the first GitHub Campus Expert at FUNAAB, facilitating campus-wide access to developer resources and technical workshops.',
        link: null
      },
      {
        date: 'Oct 2026',
        text: 'Selected as Frontend Lead for Google Developer Groups (GDG) on Campus, FUNAAB—co-leading technical workshops and projects for a 2,000+ student community.',
        link: null
      },
      {
        date: 'Oct 2026',
        text: 'Delivered a technical talk, "Designing React Interfaces for AI That Cannot Be Trusted by Default," at CityJS Lagos.',
        link: null
      },
      {
        date: 'Sep 2026',
        text: 'Spoke at the NIAESB Orientation Conference, FUNAAB on "Becoming Tech-Savvy: Beyond the Classroom."',
        link: {
          label: 'View',
          url: 'https://drive.google.com/file/d/1AzbqdTLdK60VbBIfm7ymhUkh9WPbdKpl/view'
        }
      },
      {
        date: 'Sep 2026',
        text: 'Completed my 6-month industrial placement at Seven-Up Bottling Company, Ikeja, rotating across maintenance planning, utilities, and automated production lines, and defended my technical report.',
        link: null
      },
      {
        date: 'Aug 2026',
        text: 'Moderated "The Career Catalyst: The Early Starter Blueprint" panel for the Students’ Union Government, FUNAAB.',
        link: null
      },
      {
        date: 'Jul 2026',
        text: 'Moderated a virtual panel on "Building Connected Systems: Embedded Systems, IoT & AI" for the Agricultural Society of Automation Practicing Engineers.',
        link: {
          label: 'Event',
          url: 'https://calendar.google.com/calendar/u/0/share?slt=1AczbfHNm6RKZj2twNf7f7WwgAEUA2uW8Km1mvDdsW3FMJXSr5Zgb3LeunhI4fDq9q3nvJX6dTrM93w'
        }
      },
      {
        date: 'Jun 2026',
        text: 'Awarded the React Summit US 2026 Scholarship ($2,000 scholarship and full remote-access grant).',
        link: null
      },
      {
        date: 'Jun 2026',
        text: 'Led a live-coding workshop, "From Static to Interactive: Your First Step in JS," as a Microsoft Student Ambassador, FUNAAB.',
        link: {
          label: 'View',
          url: 'https://drive.google.com/file/d/1L6o-fBkElueJ6S2wUNUMVhVu3Rkx87zH/view?usp=drivesdk'
        }
      },
      {
        date: 'Apr 2026',
        text: 'Selected as a Microsoft Student Ambassador (MSA), hosting technical advocacy events and JavaScript workshops at FUNAAB.',
        link: null
      }
    ],
    '2025': [
      {
        date: 'Nov 2025',
        text: 'Selected as a SkillUp Africa 1.0 Scholarship recipient, receiving a MacBook and ₦1,000,000 award.',
        link: null
      },
      {
        date: 'Sep 2025',
        text: 'Spoke at the NIAESB Orientation Conference, FUNAAB on "Engineering Beyond the Classroom."',
        link: null
      },
      {
        date: 'Sep 2025',
        text: 'Completed my summer engineering internship at Emobella Engineering, working on facility design calculations and technical drafting in MATLAB and AutoCAD.',
        link: null
      },
      {
        date: 'Jan 2025',
        text: 'Selected among the top 10% of applicants for the Tech4Dev Women Techsters Fellowship (Class of 2026), receiving a $2,000 scholarship for the software development track.',
        link: null
      }
    ]
  };

  // Dedicated Blog World
  const blogCategories = ['All', 'ML / DL', 'Books', 'Kitchen', 'Notes'];

  const blogPosts = [
    {
      title: 'WAR ROOM: THE BATTLES WE FIGHT ON OUR KNEES',
      date: 'Oct 9, 2026',
      category: 'Books',
      excerpt: 'Reflections on War Room by Chris Fabry.',
      url: 'https://medium.com/@timilehinolajolo'
    },
    {
      title: 'Stepping Out of the Box: My Journey to Microsoft Learn Student Ambassador',
      date: 'Sep 1, 2026',
      category: 'Notes',
      excerpt:
        'For the longest time, I felt like I was standing on the outside of the tech world looking in.',
      url: 'https://medium.com/@Timilehinolajolo/stepping-out-of-the-box-my-journey-to-microsoft-learn-student-ambassador-c5619b4c4efa'
    },
    {
      title: 'The Spark in the Dark',
      date: 'Dec 24, 2025',
      category: 'Notes',
      excerpt:
        'This isn’t a success story, it’s a process story. A raw look at starting a tech journey with an old MacBook, a lot of rejection...',
      url: 'https://medium.com/@Timilehinolajolo/the-spark-in-the-dark-5a03ff50d0af'
    }
  ];

  const filteredPosts =
    activeBlogCategory === 'All'
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeBlogCategory);

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-serif antialiased flex flex-col overflow-x-hidden selection:bg-neutral-900 selection:text-white">
      {/* TOP NAVIGATION */}
      <header className="w-full border-b border-neutral-100 bg-white/95 backdrop-blur-sm sticky top-0 z-20">
        <nav className="max-w-3xl mx-auto px-5 sm:px-6 py-4 flex justify-end items-center">
          <div className="flex flex-wrap justify-end items-center gap-5 sm:gap-7 text-[15px] text-neutral-500">
            <button
              onClick={openHome}
              className={`cursor-pointer hover:text-black transition-colors pb-0.5 ${
                activePage === 'home'
                  ? 'text-black border-b border-neutral-800'
                  : ''
              }`}
            >
              Home
            </button>
            <a
              href="#research"
              onClick={(e) => handleSectionClick(e, 'research')}
              className="hover:text-black transition-colors pb-0.5"
            >
              Research
            </a>
            <a
              href="#experience"
              onClick={(e) => handleSectionClick(e, 'experience')}
              className="hover:text-black transition-colors pb-0.5"
            >
              Experience
            </a>
            <a
              href="#news"
              onClick={(e) => handleSectionClick(e, 'news')}
              className="hover:text-black transition-colors pb-0.5"
            >
              News
            </a>
            <button
              onClick={openBlog}
              className={`cursor-pointer hover:text-black transition-colors pb-0.5 ${
                activePage === 'blog'
                  ? 'text-black border-b border-neutral-800'
                  : ''
              }`}
            >
              Blog
            </button>
          </div>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-grow max-w-3xl mx-auto px-5 sm:px-6 py-8 sm:py-12 w-full">
        {activePage === 'home' ? (
          <div className="space-y-14">
            {/* HERO / BIO */}
            <section className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
                {/* Left Column (Name -> Mobile Photo -> Links -> Bio) */}
                <div className="flex-1 space-y-6">
                  <h1 className="text-4xl sm:text-[42px] font-normal tracking-tight text-black leading-[1.15]">
                    Taiwo Timilehin
                    <br className="sm:hidden" /> Olajolo
                  </h1>

                  {/* Mobile Photo (Full width, rounded, neat) */}
                  <div className="md:hidden w-full aspect-square max-w-sm mx-auto rounded-xl overflow-hidden bg-neutral-100">
                    <img
                      src={profilePic}
                      alt="Taiwo Timilehin Olajolo"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Inline Links */}
                  <div className="flex flex-wrap items-center justify-between sm:justify-start gap-x-6 gap-y-2 text-[15px]">
                    {headerLinks.map((item) => (
                      <a
                        key={item.label}
                        href={item.url}
                        target={item.label === 'Email' ? undefined : '_blank'}
                        rel={item.label === 'Email' ? undefined : 'noopener noreferrer'}
                        className="text-neutral-600 underline underline-offset-4 decoration-neutral-400 hover:text-black hover:decoration-black transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>

                  {/* Bio Paragraphs */}
                  <div className="space-y-4 text-[16px] leading-[1.75] text-neutral-800 text-justify">
                    <p>
                      I am Taiwo Timilehin Olajolo, a final-year Engineering student at the
                      Federal University of Agriculture, Abeokuta (FUNAAB), Nigeria, where I
                      also serve as Class Representative. Previously, I completed a 6-month
                      industrial placement at Seven-Up Bottling Company, Ikeja, working across
                      maintenance planning, utility operations, and automated production lines.
                    </p>
                    <p>
                      My work sits at the intersection of applied machine learning for soil
                      and water conservation, human-centered AI interfaces, and industrial
                      workflow automation. I am particularly interested in building reliable
                      technical systems and interfaces that help people understand, audit, and
                      act on data-driven recommendations.
                    </p>
                  </div>
                </div>

                {/* Desktop Photo */}
                <div className="hidden md:block w-52 aspect-[4/5] rounded-xl overflow-hidden bg-neutral-100 flex-shrink-0 mt-2">
                  <img
                    src={profilePic}
                    alt="Taiwo Timilehin Olajolo"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </section>

            {/* RESEARCH & PROJECTS */}
            <section id="research" className="space-y-7 pt-2">
              <h2 className="text-3xl font-sans font-normal tracking-tight text-black">
                Research &amp; Projects
              </h2>

              <div className="space-y-8">
                {researchAndProjects.map((item, idx) => (
                  <article key={idx} className="space-y-1.5">
                    <div className="text-sm font-sans font-semibold text-neutral-500">
                      {item.year}
                    </div>
                    <h3 className="text-[17px] font-bold text-black leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[15px] italic text-neutral-600">
                      {item.authors}
                    </p>
                    <p className="text-[15px] text-neutral-700">
                      {item.venue}
                    </p>
                    <p className="text-[15px] text-neutral-700 leading-relaxed pt-1">
                      {item.summary}
                    </p>

                    {item.links.length > 0 && (
                      <div className="flex flex-wrap gap-4 pt-1.5 text-[15px]">
                        {item.links.map((link, lIdx) => (
                          <a
                            key={lIdx}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-600 underline underline-offset-4 decoration-neutral-400 hover:text-black hover:decoration-black transition-colors"
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>

            {/* EXPERIENCE */}
            <section id="experience" className="space-y-7 pt-2">
              <h2 className="text-3xl font-sans font-normal tracking-tight text-black">
                Experience
              </h2>

              <div className="space-y-8">
                {experienceData.map((item, idx) => (
                  <article key={idx} className="space-y-1.5">
                    <div className="text-sm font-sans font-semibold text-neutral-500">
                      {item.period}
                    </div>
                    <h3 className="text-[17px] font-bold text-black leading-snug">
                      {item.role}
                    </h3>
                    <p className="text-[15px] italic text-neutral-600">
                      {item.org}
                    </p>
                    <p className="text-[15px] text-neutral-700 leading-relaxed pt-1">
                      {item.summary}
                    </p>

                    {item.link && (
                      <div className="pt-1.5 text-[15px]">
                        <a
                          href={item.link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-neutral-600 underline underline-offset-4 decoration-neutral-400 hover:text-black hover:decoration-black transition-colors"
                        >
                          {item.link.label} ↗
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>

            {/* NEWS */}
            <section id="news" className="space-y-6 pt-2">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-3xl font-sans font-normal tracking-tight text-black">
                  News
                </h2>
                <div className="flex gap-4 font-sans text-sm">
                  {Object.keys(newsByYear).map((year) => (
                    <button
                      key={year}
                      onClick={() => setActiveNewsYear(year)}
                      className={`cursor-pointer pb-0.5 transition-colors ${
                        activeNewsYear === year
                          ? 'text-black font-semibold border-b-2 border-neutral-800'
                          : 'text-neutral-400 hover:text-neutral-700'
                      }`}
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>

              <ul className="space-y-4 text-[15px] leading-[1.7] text-neutral-800">
                {newsByYear[activeNewsYear].map((entry, idx) => (
                  <li key={idx}>
                    <span className="font-semibold text-neutral-500 mr-2">
                      {entry.date}:
                    </span>
                    <span>
                      {entry.text}
                      {entry.link && (
                        <>
                          {' '}
                          <a
                            href={entry.link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-600 underline underline-offset-4 decoration-neutral-400 hover:text-black hover:decoration-black transition-colors"
                          >
                            {entry.link.label}
                          </a>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : (
          /* ================= DEDICATED BLOG WORLD ================= */
          <div className="space-y-10">
            <div className="space-y-4 border-b border-neutral-200 pb-6">
              <button
                onClick={openHome}
                className="text-sm font-sans text-neutral-500 hover:text-black transition-colors cursor-pointer"
              >
                ← Back to Home
              </button>

              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div className="space-y-1.5">
                  <h1 className="text-4xl font-normal tracking-tight text-black">
                    Blog
                  </h1>
                  <p className="text-[15px] text-neutral-600 max-w-xl leading-relaxed">
                    A separate corner for technical notes on ML &amp; DL, book summaries, kitchen experiments, and personal essays.
                  </p>
                </div>

                <a
                  href="https://medium.com/@timilehinolajolo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-neutral-600 underline underline-offset-4 decoration-neutral-400 hover:text-black hover:decoration-black flex-shrink-0"
                >
                  Medium ↗
                </a>
              </div>

              {/* Category Filter Tabs */}
              <div className="flex flex-wrap gap-5 pt-2 font-sans text-sm">
                {blogCategories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setActiveBlogCategory(category)}
                    className={`cursor-pointer pb-0.5 transition-colors ${
                      activeBlogCategory === category
                        ? 'text-black font-semibold border-b-2 border-neutral-800'
                        : 'text-neutral-400 hover:text-neutral-700'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Posts List */}
            {filteredPosts.length > 0 ? (
              <div className="space-y-8">
                {filteredPosts.map((post, idx) => (
                  <article key={idx} className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-sans font-semibold text-neutral-500">
                      <span>{post.date}</span>
                      <span>·</span>
                      <span className="uppercase tracking-wider">{post.category}</span>
                    </div>
                    <h2 className="text-lg font-bold text-black leading-snug">
                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:underline underline-offset-4 decoration-neutral-400"
                      >
                        {post.title}
                      </a>
                    </h2>
                    <p className="text-[15px] text-neutral-700 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="pt-1 text-sm">
                      <a
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-600 underline underline-offset-4 decoration-neutral-400 hover:text-black hover:decoration-black transition-colors"
                      >
                        Read ↗
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="py-12 border border-dashed border-neutral-200 rounded-lg text-center space-y-1">
                <p className="text-base text-black">
                  No posts in {activeBlogCategory} yet.
                </p>
                <p className="text-sm font-sans text-neutral-500">
                  Coming soon.
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="w-full border-t border-neutral-100 mt-14">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 py-6 text-xs font-sans text-neutral-500">
          © Copyright 2026 Taiwo Timilehin Olajolo. Last updated: Dec, 2026.
        </div>
      </footer>
    </div>
  );
};

export default MyPortfolio;
