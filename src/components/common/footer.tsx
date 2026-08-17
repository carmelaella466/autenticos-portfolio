export function Footer() {
  return (
    <footer
      className="
        fixed
        bottom-0
        left-0
        z-50
        w-full
        min-h-16

        bg-[#17110b]/95
        backdrop-blur-xl

        border-t
        border-orange-900/40

        shadow-[0_-4px_30px_rgba(251,146,60,0.08)]

        px-5
        py-3
      "
    >

      <div
        className="
          max-w-[1200px]
          mx-auto
          min-h-10

          flex
          flex-col
          items-center
          justify-center

          text-center
          gap-1

          sm:flex-row
          sm:justify-between
          sm:gap-4
        "
      >

        <p
          className="
            text-stone-400
            text-xs
            sm:text-sm
            font-medium

            transition-colors
            duration-300

            hover:text-orange-300
          "
        >
          © 2026{" "}
          <span className="text-orange-400 font-semibold">
            Jaina
          </span>
        </p>

        <p
          className="
            text-stone-500
            text-xs
            sm:text-sm
            font-medium
          "
        >
          BSIT 3-D

          <span
            className="
              text-orange-400
              mx-2
            "
          >
            •
          </span>

          Cordova Public College
        </p>

      </div>

    </footer>
  )
}