import { SubmitButton } from "@/assets/submitbutton"

export function ContactSection() {

  const input = `
    w-full
    px-5
    py-3.5
    rounded-xl

    border
    border-purple-100

    bg-purple-50/50

    text-slate-800
    placeholder:text-slate-400

    outline-none

    focus:border-purple-500
    focus:ring-2
    focus:ring-purple-500/10
    focus:bg-white

    transition-all
    duration-300
  `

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
          -top-48
          -right-48
          w-[550px]
          h-[550px]
          rounded-full
          bg-purple-200/40
          blur-3xl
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
          bg-pink-200/40
          blur-3xl
        "
      />


      {/* Main Container */}

      <div
        className="
          relative
          z-10
          max-w-[1100px]
          mx-auto
        "
      >

        <div
          className="
            grid
            grid-cols-1
            lg:grid-cols-[40%_60%]

            overflow-hidden
            rounded-[2rem]

            bg-white

            border
            border-purple-100

            shadow-[0_20px_60px_rgba(88,28,135,0.1)]
          "
        >

          {/* LEFT INFORMATION */}

          <div
            className="
              relative

              px-7
              py-12

              sm:px-10

              lg:px-12
              lg:py-14

              bg-purple-600

              text-white
            "
          >

            <p
              className="
                text-sm
                uppercase
                tracking-[0.25em]
                font-semibold
                text-purple-200
              "
            >
              Contact
            </p>


            <h1
              className="
                mt-4
                text-5xl
                sm:text-6xl
                font-black
                leading-none
              "
            >
              Let's

              <span
                className="
                  block
                  mt-2
                  text-purple-200
                "
              >
                Connect
              </span>
            </h1>


            <p
              className="
                mt-7
                text-base
                sm:text-lg
                leading-8
                text-purple-50
              "
            >
              If you have a question, project idea, or
              simply want to get in touch, you can send
              me a message through the form.
            </p>


            {/* Information Cards */}

            <div
              className="
                mt-10
                space-y-4
              "
            >

              {/* Name */}

              <div
                className="
                  p-4
                  rounded-xl

                  bg-white/10

                  border
                  border-white/15

                  hover:bg-white/15

                  transition-all
                  duration-300
                "
              >

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.2em]
                    text-purple-200
                    font-semibold
                  "
                >
                  Name
                </p>

                <p
                  className="
                    mt-1
                    font-semibold
                  "
                >
                  Carms
                </p>

              </div>


              {/* Course */}

              <div
                className="
                  p-4
                  rounded-xl

                  bg-white/10

                  border
                  border-white/15

                  hover:bg-white/15

                  transition-all
                  duration-300
                "
              >

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.2em]
                    text-purple-200
                    font-semibold
                  "
                >
                  Course
                </p>

                <p
                  className="
                    mt-1
                    font-semibold
                  "
                >
                  BSIT 3-D
                </p>

              </div>


              {/* School */}

              <div
                className="
                  p-4
                  rounded-xl

                  bg-white/10

                  border
                  border-white/15

                  hover:bg-white/15

                  transition-all
                  duration-300
                "
              >

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.2em]
                    text-purple-200
                    font-semibold
                  "
                >
                  School
                </p>

                <p
                  className="
                    mt-1
                    font-semibold
                  "
                >
                  Cordova Public College
                </p>

              </div>

            </div>


            {/* Decoration */}

            <div
              className="
                absolute
                bottom-8
                left-12

                w-20
                h-1

                rounded-full

                bg-purple-300
              "
            />

          </div>


          {/* RIGHT FORM */}

          <div
            className="
              px-7
              py-12

              sm:px-10

              lg:px-14
              lg:py-14
            "
          >

            <div>

              <p
                className="
                  text-2xl
                  sm:text-3xl
                  font-bold
                  text-slate-900
                "
              >
                Send a Message
              </p>

              <p
                className="
                  mt-2
                  text-slate-500
                  text-sm
                  sm:text-base
                "
              >
                Fill out the form below and send me
                your message.
              </p>

            </div>


            {/* Form */}

            <form
              className="
                mt-8
                flex
                flex-col
                gap-5
              "
            >

              {/* Names */}

              <div
                className="
                  grid
                  grid-cols-1
                  sm:grid-cols-2
                  gap-5
                "
              >

                <div>

                  <label
                    className="
                      block
                      mb-2

                      text-sm
                      font-semibold

                      text-slate-700
                    "
                  >
                    First Name
                  </label>

                  <input
                    type="text"
                    placeholder="First name"
                    className={input}
                  />

                </div>


                <div>

                  <label
                    className="
                      block
                      mb-2

                      text-sm
                      font-semibold

                      text-slate-700
                    "
                  >
                    Last Name
                  </label>

                  <input
                    type="text"
                    placeholder="Last name"
                    className={input}
                  />

                </div>

              </div>


              {/* Email */}

              <div>

                <label
                  className="
                    block
                    mb-2

                    text-sm
                    font-semibold

                    text-slate-700
                  "
                >
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="example@email.com"
                  className={input}
                />

              </div>


              {/* Message */}

              <div>

                <label
                  className="
                    block
                    mb-2

                    text-sm
                    font-semibold

                    text-slate-700
                  "
                >
                  Message
                </label>

                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className={`${input} resize-none`}
                />

              </div>


              {/* Submit */}

              <div
                className="
                  flex
                  justify-start
                  pt-2
                "
              >

                <SubmitButton
                  buttontext="Send Message"
                />

              </div>

            </form>

          </div>

        </div>

      </div>

    </section>
  )
}