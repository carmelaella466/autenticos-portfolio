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
        overflow-hidden
        bg-[#faf8ff]
        px-5
        py-16
        pb-24
        sm:px-8
        lg:px-16
        xl:px-24
      "
    >

      {/* Background Decorations */}

      <div
        className="
          absolute
          -top-40
          -right-40
          w-[500px]
          h-[500px]
          rounded-full
          bg-purple-200/40
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -bottom-40
          -left-40
          w-[500px]
          h-[500px]
          rounded-full
          bg-pink-200/40
          blur-3xl
        "
      />


      {/* Main Container */}

      <main
        className="
          relative
          z-10
          max-w-[1150px]
          mx-auto
        "
      >

        {/* Header */}

        <div
          className="
            flex
            flex-col
            sm:flex-row
            sm:items-end
            sm:justify-between
            gap-5
            mb-12
          "
        >

          <div>

            <p
              className="
                text-sm
                uppercase
                tracking-[0.25em]
                font-semibold
                text-purple-600
              "
            >
              Get to know me
            </p>

            <h1
              className="
                mt-3
                text-5xl
                sm:text-6xl
                lg:text-7xl
                font-black
                leading-none
                text-slate-900
              "
            >
              About

              <span className="text-purple-600">
                {" "}Me
              </span>
            </h1>

          </div>


          <div
            className="
              hidden
              sm:block
              w-40
              h-1
              rounded-full
              bg-purple-200
              mb-3
            "
          />

        </div>


        {/* Introduction Cards */}

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[1.4fr_0.6fr]
            gap-6
          "
        >

          {/* Main Introduction */}

          <div
            className="
              rounded-[2rem]
              bg-white
              border
              border-purple-100
              p-7
              sm:p-9
              shadow-[0_15px_40px_rgba(88,28,135,0.08)]
              hover:-translate-y-1
              hover:shadow-[0_20px_50px_rgba(88,28,135,0.12)]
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
                  w-12
                  h-12
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  bg-purple-100
                  text-purple-600
                  font-bold
                "
              >
                01
              </div>

              <div>

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-purple-500
                    font-semibold
                  "
                >
                  Introduction
                </p>

                <h2
                  className="
                    text-2xl
                    sm:text-3xl
                    font-bold
                    text-slate-900
                  "
                >
                  Who I Am
                </h2>

              </div>

            </div>


            <p
              className="
                text-base
                sm:text-lg
                leading-8
                text-slate-600
              "
            >
              Hello! My name is{" "}

              <b className="text-purple-600">
                Carms
              </b>

              . I am a{" "}

              <b className="text-slate-900">
                BSIT student
              </b>

              {" "}at{" "}

              <b className="text-purple-600">
                Cordova Public College
              </b>.
            </p>


            <p
              className="
                mt-5
                text-base
                sm:text-lg
                leading-8
                text-slate-500
              "
            >
              I enjoy learning about technology and creating
              websites. I like exploring different ideas and
              improving my skills through school projects and
              personal practice.
            </p>

          </div>


          {/* Focus Card */}

          <div
            className="
              rounded-[2rem]
              bg-purple-600
              p-7
              sm:p-9
              text-white
              shadow-[0_20px_50px_rgba(124,58,237,0.2)]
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
                  w-12
                  h-12
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  bg-white/15
                  border
                  border-white/20
                  font-bold
                "
              >
                02
              </div>

              <div>

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-purple-200
                    font-semibold
                  "
                >
                  Focus
                </p>

                <h2
                  className="
                    text-2xl
                    sm:text-3xl
                    font-bold
                  "
                >
                  What I Do
                </h2>

              </div>

            </div>


            <p
              className="
                text-base
                sm:text-lg
                leading-8
                text-purple-50
              "
            >
              I focus on web development and creating
              simple, responsive, and user-friendly
              websites. I also enjoy learning modern
              technologies and applying them to different
              projects.
            </p>

          </div>

        </div>


        {/* Skills */}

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
                  text-purple-600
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
                  text-slate-900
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
                from-purple-200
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

                  rounded-2xl

                  bg-white
                  border
                  border-purple-100

                  px-4
                  py-3

                  text-center
                  font-semibold
                  text-slate-600

                  shadow-sm

                  hover:bg-purple-600
                  hover:text-white
                  hover:border-purple-600
                  hover:-translate-y-1
                  hover:shadow-[0_15px_30px_rgba(124,58,237,0.15)]

                  transition-all
                  duration-300
                "
              >
                {s.skills}
              </div>

            ))}

          </div>

        </div>


        {/* Goal Section */}

        <div
          className="
            relative
            mt-14
            overflow-hidden
            rounded-[2rem]
            bg-white
            border
            border-purple-100
            p-7
            sm:p-10
            shadow-[0_15px_40px_rgba(88,28,135,0.08)]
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
              bg-purple-100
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
                text-purple-600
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
                text-slate-900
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
                text-slate-500
              "
            >
              My goal is to continue improving my programming
              and web development skills. I want to build
              websites that are useful, responsive, and easy
              to use while continuing to learn new technologies.
            </p>

          </div>

        </div>

      </main>

    </section>
  )
}