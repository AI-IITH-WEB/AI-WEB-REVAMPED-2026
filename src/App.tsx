const introText =
  "The Department of Artificial Intelligence at IIT Hyderabad, founded in 2019 as India's first dedicated AI department, brings together rigorous academic training, frontier research, and close industry engagement. Through BTech, MTech, and PhD programs rooted in programming, mathematical foundations, and modern AI applications, students explore areas such as autonomous systems, healthcare technologies, natural language processing, computer vision, and responsible intelligent systems. With semester-long internships, summer research opportunities, joint industry positions, placements, and collaborative partnerships, the department nurtures practical expertise, innovation, and future leaders prepared to shape the next era of artificial intelligence.";

function App() {
  return (
    <main className="min-h-screen bg-[#f8faf9] text-slate-900">
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c4a752] to-transparent" />
        <div className="mx-auto max-w-7xl items-center justify-center gap-12 px-6 py-8 lg:px-8">
          <div className="w-100">
            {/* <div className="mb-8 flex flex-wrap items-center gap-3 text-sm font-semibold tracking-[0.18em] text-[#8a6d1f]">
              <span className="small-caps tracking-widest">
                Indian Institute of Technology Hyderabad
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#d85b2a]" />
              <span>Founded 2019</span>
            </div> */}

            <div className="flex flex-col justify-center items-center gap-2">
              <h1 className="text-4xl text-center font-semibold leading-[1.02] text-[#182132]">
                Department of Artificial Intelligence
              </h1>
              <span className="text-xl small-caps tracking-wider text-[#8a6d1f] font-bold">
                Indian Institute of Technology Hyderabad
              </span>
            </div>
            <p className="mt-8 leading-8 text-slate-700 text-base">
              {introText}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
