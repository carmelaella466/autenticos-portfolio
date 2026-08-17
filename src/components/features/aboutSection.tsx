export function AboutSection() {

  const skills = [
    { skills: "HTML & CSS" },
    { skills: "JavaScript" },
    { skills: "React" },
    { skills: "Tailwind CSS" },
    { skills: "Web Design" },
  ]

  return (
    <section
      className="
        relative
        min-h-[calc(100vh-80px)]
        bg-[#120d08]
        px-5
        py-16
        pb-24
        sm:px-8
        lg:px-12
        overflow-hidden
      "
    >

      <div
        className="
          absolute
          -top-48
          -right-48
          w-[550px]
          h-[550px]
          rounded-full
          bg-orange-500/10
          blur-[120px]
        "
      />

      <div
        className="
          absolute
          -bottom-48
          -left-48
          w-[550px]
          h-[550px]
          rounded-full
          bg-amber-500/10
          blur-[120px]
        "
      />

      <main
        className="
          relative
          z-10
          max-w-[1200px]
          mx-auto
        "
      >

        <div
          className="
            flex
            flex-col
            sm:flex-row
            sm:items-end
            sm:justify-between
            gap-6
            mb-12
          "
        >

          <div>

            <div
              className="
                flex
                items-center
                gap-3
              "
            >

              <span
                className="
                  w-9
                  h-px
                  bg-orange-400
                "
              />

              <p
                className="
                  text-orange-400
                  text-xs
                  sm:text-sm
                  font-semibold
                  uppercase
                  tracking-[0.25em]
                "
              >
                Get to know me
              </p>

            </div>

            <h1
              className="
                mt-4
                text-5xl
                sm:text-6xl
                lg:text-7xl
                font-black
                leading-none
                text-white
              "
            >
              About

              <span
                className="
                  ml-3
                  bg-gradient-to-r
                  from-orange-400
                  via-amber-400
                  to-yellow-300
                  bg-clip-text
                  text-transparent
                "
              >
                Me
              </span>
            </h1>

          </div>

          <div
            className="
              hidden
              sm:block
              w-32
              h-px
              bg-gradient-to-r
              from-orange-400
              to-transparent
              mb-3
            "
          />

        </div>

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[1.2fr_0.8fr]
            gap-6
          "
        >

          <div
            className="
              rounded-3xl
              border
              border-stone-800
              bg-[#1b130c]/70
              backdrop-blur-xl

              p-7
              sm:p-9

              hover:border-orange-400/30
              hover:-translate-y-1

              transition-all
              duration-300
            "
          >

            <div
              className="
                flex
                items-center
                gap-4
                mb-7
              "
            >

              <div
                className="
                  w-11
                  h-11
                  flex
                  items-center
                  justify-center
                  rounded-xl
                  bg-orange-400/10
                  border
                  border-orange-400/20
                  text-orange-400
                  font-bold
                "
              >
                01
              </div>

              <h2
                className="
                  text-2xl
                  sm:text-3xl
                  font-bold
                  text-white
                "
              >
                Who I Am
              </h2>

            </div>

            <p
              className="
                text-base
                sm:text-lg
                leading-8
                text-stone-300
              "
            >
              Hello! My name is{" "}
              <b className="text-orange-400">
                Jaina
              </b>
              . I am a{" "}
              <b className="text-amber-400">
                BSIT student
              </b>
              {" "}at{" "}
              <b className="text-yellow-400">
                Cordova Public College
              </b>.
            </p>

            <p
              className="
                mt-5
                text-base
                sm:text-lg
                leading-8
                text-stone-400
              "
            >
              I enjoy learning about technology and exploring
              different ways to create websites and digital
              projects. I continue to improve my skills through
              practice, creativity, and hands-on experience.
            </p>

          </div>

          <div
            className="
              rounded-3xl
              p-7
              sm:p-9

              bg-gradient-to-br
              from-orange-600
              via-amber-600
              to-yellow-600

              shadow-[0_20px_50px_rgba(234,88,12,0.2)]

              hover:-translate-y-1

              transition-all
              duration-300
            "
          >

            <div
              className="
                flex
                items-center
                gap-4
                mb-7
              "
            >

              <div
                className="
                  w-11
                  h-11
                  flex
                  items-center
                  justify-center
                  rounded-xl
                  bg-black/10
                  border
                  border-white/20
                  text-white
                  font-bold
                "
              >
                02
              </div>

              <h2
                className="
                  text-2xl
                  sm:text-3xl
                  font-bold
                  text-white
                "
              >
                What I Do
              </h2>

            </div>

            <p
              className="
                text-base
                sm:text-lg
                leading-8
                text-orange-50
              "
            >
              I am focused on developing my skills in web
              development and creating simple, useful, and
              responsive websites. I enjoy working with modern
              technologies while building projects for school
              and personal learning.
            </p>

          </div>

        </div>

        <div className="mt-14">

          <div
            className="
              flex
              items-center
              gap-5
            "
          >

            <div>

              <p
                className="
                  text-xs
                  sm:text-sm
                  uppercase
                  tracking-[0.2em]
                  text-orange-400
                  font-semibold
                "
              >
                Technologies
              </p>

              <h2
                className="
                  mt-1
                  text-3xl
                  sm:text-4xl
                  font-bold
                  text-white
                "
              >
                My Skills
              </h2>

            </div>

            <div
              className="
                flex-1
                h-px
                bg-gradient-to-r
                from-orange-400/50
                to-transparent
              "
            />

          </div>

          <div
            className="
              mt-7
              grid
              grid-cols-2
              sm:grid-cols-3
              lg:grid-cols-5
              gap-4
            "
          >

            {skills.map((s, index) => (

              <div
                key={index}
                className="
                  min-h-16

                  flex
                  items-center
                  justify-center

                  rounded-xl

                  bg-[#1b130c]/80
                  border
                  border-stone-800

                  px-4
                  py-3

                  text-center
                  font-semibold
                  text-stone-300

                  hover:bg-orange-500
                  hover:text-white
                  hover:border-orange-400
                  hover:-translate-y-1
                  hover:shadow-[0_15px_30px_rgba(249,115,22,0.15)]

                  transition-all
                  duration-300
                "
              >
                {s.skills}
              </div>

            ))}

          </div>

        </div>

        <div
          className="
            relative
            mt-14
            overflow-hidden

            rounded-3xl

            border
            border-stone-800

            bg-[#1b130c]/70
            backdrop-blur-xl

            p-7
            sm:p-10
          "
        >

          <div
            className="
              absolute
              -right-24
              -top-24
              w-56
              h-56
              rounded-full
              bg-orange-400/10
              blur-3xl
            "
          />

          <div
            className="
              relative
              z-10
            "
          >

            <p
              className="
                text-xs
                sm:text-sm
                uppercase
                tracking-[0.2em]
                text-amber-400
                font-semibold
              "
            >
              Looking Ahead
            </p>

            <h2
              className="
                mt-2
                text-3xl
                sm:text-4xl
                font-bold
                text-white
              "
            >
              My Goal
            </h2>

            <p
              className="
                mt-5
                max-w-4xl
                text-base
                sm:text-lg
                leading-8
                text-stone-400
              "
            >
              My goal is to become a skilled developer by
              continuing to learn, practice, and explore new
              technologies. I want to improve my programming
              abilities and create websites that are useful,
              responsive, and enjoyable to use.
            </p>

          </div>

        </div>

      </main>

    </section>
  )
}