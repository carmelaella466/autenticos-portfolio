import { SubmitButton } from "@/assets/submitbutton"

export function ContactSection() {

  const input = `
    w-full
    px-5
    py-3.5
    rounded-xl
    border
    border-stone-700
    bg-[#21170e]/80
    text-white
    placeholder:text-stone-500
    outline-none

    focus:border-orange-400
    focus:ring-2
    focus:ring-orange-400/10
    focus:bg-[#25190e]

    transition-all
    duration-300
  `

  return (
    <section
      className="
        relative
        min-h-[calc(100vh-80px)]
        bg-[#120d08]
        px-5
        py-16
        pb-24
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
            lg:grid-cols-[42%_58%]
            rounded-[2rem]
            overflow-hidden

            border
            border-orange-950/50

            bg-[#1b130c]/80
            backdrop-blur-xl

            shadow-[0_30px_80px_rgba(0,0,0,0.45)]
          "
        >

          <div
            className="
              relative
              px-7
              py-12
              sm:px-10
              lg:px-12
              lg:py-14

              bg-[#1c140c]/80

              border-b
              lg:border-b-0
              lg:border-r

              border-orange-950/50
            "
          >

            <div
              className="
                flex
                items-center
                gap-3
              "
            >

              <span
                className="
                  w-8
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
                Get in touch
              </p>

            </div>

            <h1
              className="
                mt-5
                text-5xl
                sm:text-6xl
                font-black
                leading-none
                text-white
              "
            >
              Let's

              <span
                className="
                  block
                  mt-2
                  bg-gradient-to-r
                  from-orange-400
                  via-amber-400
                  to-yellow-300
                  bg-clip-text
                  text-transparent
                "
              >
                Talk.
              </span>
            </h1>

            <p
              className="
                mt-7
                text-base
                sm:text-lg
                leading-8
                text-stone-400
              "
            >
              Have a question, idea, or message?
              Feel free to reach out. I would be happy
              to hear from you.
            </p>

            <div
              className="
                mt-10
                space-y-4
              "
            >

              <div
                className="
                  group
                  p-4
                  rounded-xl

                  bg-[#24180e]/70
                  border
                  border-stone-800

                  hover:border-orange-400/40
                  hover:bg-[#2a1b0e]

                  transition-all
                  duration-300
                "
              >

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.2em]
                    text-orange-400
                    font-semibold
                  "
                >
                  Name
                </p>

                <p
                  className="
                    mt-1
                    text-white
                    font-semibold
                  "
                >
                  Jaina
                </p>

              </div>

              <div
                className="
                  group
                  p-4
                  rounded-xl

                  bg-[#24180e]/70
                  border
                  border-stone-800

                  hover:border-amber-400/40
                  hover:bg-[#2a1b0e]

                  transition-all
                  duration-300
                "
              >

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.2em]
                    text-amber-400
                    font-semibold
                  "
                >
                  Course
                </p>

                <p
                  className="
                    mt-1
                    text-white
                    font-semibold
                  "
                >
                  BSIT 3-D
                </p>

              </div>

              <div
                className="
                  group
                  p-4
                  rounded-xl

                  bg-[#24180e]/70
                  border
                  border-stone-800

                  hover:border-yellow-400/40
                  hover:bg-[#2a1b0e]

                  transition-all
                  duration-300
                "
              >

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.2em]
                    text-yellow-400
                    font-semibold
                  "
                >
                  School
                </p>

                <p
                  className="
                    mt-1
                    text-white
                    font-semibold
                  "
                >
                  Cordova Public College
                </p>

              </div>

            </div>

            <div
              className="
                absolute
                bottom-8
                left-12
                w-20
                h-px
                bg-gradient-to-r
                from-orange-400
                to-transparent
              "
            />

          </div>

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
                  text-white
                "
              >
                Send a Message
              </p>

              <p
                className="
                  mt-2
                  text-stone-500
                  text-sm
                  sm:text-base
                "
              >
                Fill in the form and send me a message.
              </p>

            </div>

            <form
              className="
                mt-8
                flex
                flex-col
                gap-5
              "
            >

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
                      font-medium
                      text-stone-300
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
                      font-medium
                      text-stone-300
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

              <div>

                <label
                  className="
                    block
                    mb-2
                    text-sm
                    font-medium
                    text-stone-300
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

              <div>

                <label
                  className="
                    block
                    mb-2
                    text-sm
                    font-medium
                    text-stone-300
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

              <div
                className="
                  flex
                  justify-start
                  pt-2
                "
              >

                <SubmitButton
                  buttontext="Send Message →"
                />

              </div>

            </form>

          </div>

        </div>

      </div>

    </section>
  )
}