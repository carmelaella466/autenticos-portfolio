import { Link } from "react-router-dom"

export function Navbar() {

  const linkStyle = `
    relative
    px-4
    py-2

    text-slate-500
    text-sm
    sm:text-base
    font-semibold

    rounded-lg

    hover:text-purple-600
    hover:bg-purple-50
    hover:-translate-y-0.5

    hover:shadow-[0_8px_20px_rgba(124,58,237,0.12)]

    transition-all
    duration-300
  `

  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" }
  ]

  return (
    <nav
      className="
        sticky
        top-0
        z-50
        w-full
        h-16

        bg-white/90
        backdrop-blur-xl

        border-b
        border-purple-100

        shadow-[0_4px_25px_rgba(88,28,135,0.08)]
      "
    >

      <div
        className="
          h-full
          max-w-[1150px]
          mx-auto
          px-5
          sm:px-8
          lg:px-12

          flex
          items-center
          justify-between
        "
      >

        {/* Logo */}

        <Link
          to="/"
          className="
            group
            flex
            items-center
            gap-2

            text-xl
            sm:text-2xl
            font-black
            tracking-wide

            text-slate-900

            transition-all
            duration-300
          "
        >

          <span
            className="
              w-3
              h-3
              rounded-full
              bg-purple-600

              shadow-[0_0_12px_rgba(124,58,237,0.45)]

              group-hover:scale-125

              transition-transform
              duration-300
            "
          />

          <span
            className="
              text-purple-600

              group-hover:text-purple-700

              transition-colors
              duration-300
            "
          >
            Carms
          </span>

        </Link>


        {/* Navigation Links */}

        <div
          className="
            flex
            items-center
            gap-1
            sm:gap-2
          "
        >

          {links.map((link) => (

            <Link
              key={link.path}
              to={link.path}
              className={linkStyle}
            >
              {link.name}
            </Link>

          ))}

        </div>

      </div>

    </nav>
  )
}