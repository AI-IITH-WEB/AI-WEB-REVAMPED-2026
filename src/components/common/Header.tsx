const Header = () => {
  const menuItems = [
    { id: 1, title: "Home" },
    { id: 2, title: "Programs" },
    { id: 3, title: "People" },
    { id: 4, title: "Admissions" },
    { id: 5, title: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="relative mx-auto max-w-7xl flex min-h-24 flex-wrap items-center gap-y-4 px-4 py-4 lg:px-4">
        <a
          href="/"
          className="flex items-center gap-5"
          aria-label="Department of Artificial Intelligence, IIT Hyderabad"
        >
          <img
            src="/AI-dept-logo.svg"
            alt="Department of Artificial Intelligence"
            className="h-16 w-16 shrink-0 object-contain"
          />
          <img
            src="/IITH-logo.png"
            alt="Indian Institute of Technology Hyderabad"
            className="h-14 w-auto object-contain"
          />
        </a>

        <nav
          className="absolute left-1/2 hidden w-[min(48rem,48vw)] -translate-x-1/3 items-center justify-between text-[15px] font-medium text-slate-700 lg:flex"
          aria-label="Primary navigation"
        >
          {menuItems.map((menu) => (
            <a
              key={menu.id}
              href={`#${menu.title.toLowerCase()}`}
              className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-950 font-bold"
            >
              {menu.title}
            </a>
          ))}
        </nav>

        <nav
          className="flex basis-full flex-wrap items-center justify-center gap-1 text-sm font-medium text-slate-700 lg:hidden"
          aria-label="Primary navigation"
        >
          {menuItems.map((menu) => (
            <a
              key={menu.id}
              href={`#${menu.title.toLowerCase()}`}
              className="rounded-full px-3 py-2 transition hover:bg-slate-100 hover:text-slate-950"
            >
              {menu.title}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
