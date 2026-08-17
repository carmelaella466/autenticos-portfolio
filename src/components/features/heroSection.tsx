import jaina from "@/components/images/jaina.jpg"
import instagram from "@/components/images/instagram.svg"
import facebook from "@/components/images/facebook.webp"
import tiktok from "@/components/images/tiktok.png"
import { Button } from "@/assets/button"

export function HomeSectiom() {

  const socialStyle = `
    flex
    items-center
    justify-center
    w-10
    h-10
    rounded-md
    border
    border-slate-700
    bg-slate-900
    text-slate-300
    hover:text-cyan-400
    hover:border-cyan-400
    hover:-translate-y-1
    transition-all
    duration-300
  `

  const buttonAbt = () => {
    window.location.href = "/about"
  }

  return (
    <section
      className="
        relative
        min-h-[calc(100vh-80px)]
        bg-[#06101d]
        overflow-hidden
        px-5
        py-14
        pb-24
        sm:px-8
        lg:px-14
      "
    >

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_80%_20%,rgba(34,211,238,0.08),transparent_30%),radial-gradient(circle_at_10%_80%,rgba(59,130,246,0.08),transparent_30%)]
        "
      />

      <div
        className="
          absolute
          inset-0
          opacity-[0.025]
          bg-[linear-gradient(#94a3b8_1px,transparent_1px),linear-gradient(90deg,#94a3b8_1px,transparent_1px)]
          bg-[size:45px_45px]
        "
      />

      <div
        className="
          relative
          z-10
          max-w-[1200px]
          mx-auto
          min-h-[650px]
          flex
          items-center
        "
      >

        <div
          className="
            w-full
            grid
            grid-cols-1
            lg:grid-cols-[58%_42%]
            items-center
            gap-12
            lg:gap-16
          "
        >

          <div
            className="
              order-2
              lg:order-1
              text-center
              lg:text-left
            "
          >

            <div
              className="
                inline-flex
                items-center
                gap-3
                px-4
                py-2
                rounded-full
                border
                border-cyan-400/20
                bg-cyan-400/5
              "
            >

              <span
                className="
                  w-2
                  h-2
                  rounded-full
                  bg-cyan-400
                  shadow-[0_0_12px_rgba(34,211,238,0.9)]
                "
              />

              <span
                className="
                  text-xs
                  sm:text-sm
                  font-medium
                  tracking-wide
                  text-cyan-300
                "
              >
                INFORMATION TECHNOLOGY STUDENT
              </span>

            </div>

            <h1
              className="
                mt-7
                text-5xl
                sm:text-6xl
                lg:text-7xl
                xl:text-8xl
                font-black
                leading-[0.9]
                tracking-tight
                text-white
              "
            >
              JAINA CLOUIE

              <span
                className="
                  block
                  text-cyan-400
                "
              >
                CANILIO
              </span>

            </h1>

            <div
              className="
                mt-7
                flex
                items-center
                justify-center
                lg:justify-start
                gap-3
              "
            >

              <span
                className="
                  w-16
                  h-1
                  rounded-full
                  bg-cyan-400
                "
              />

              <span
                className="
                  text-sm
                  sm:text-base
                  font-semibold
                  text-slate-400
                "
              >
                BSIT 3-D
              </span>

            </div>

            <p
              className="
                mt-7
                max-w-[650px]
                mx-auto
                lg:mx-0
                text-base
                sm:text-lg
                leading-8
                text-slate-400
              "
            >
              Welcome to my personal portfolio. I am Jaina Clouie, a BSIT student who is interested in
              technology, web development, and creating digital
              projects. I use this portfolio to showcase my
              progress, ideas, and work as I continue learning.
            </p>

            <div
              className="
                mt-8
                grid
                grid-cols-1
                sm:grid-cols-3
                gap-3
                max-w-[650px]
                mx-auto
                lg:mx-0
              "
            >

              <div
                className="
                  px-4
                  py-3
                  rounded-lg
                  border
                  border-slate-800
                  bg-slate-900/60
                "
              >
                <p
                  className="
                    text-xs
                    text-slate-500
                    uppercase
                    tracking-wider
                  "
                >
                  Focus
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-semibold
                    text-slate-200
                  "
                >
                  Web Development
                </p>
              </div>

              <div
                className="
                  px-4
                  py-3
                  rounded-lg
                  border
                  border-slate-800
                  bg-slate-900/60
                "
              >
                <p
                  className="
                    text-xs
                    text-slate-500
                    uppercase
                    tracking-wider
                  "
                >
                  Status
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-semibold
                    text-cyan-300
                  "
                >
                  Learning
                </p>
              </div>

              <div
                className="
                  px-4
                  py-3
                  rounded-lg
                  border
                  border-slate-800
                  bg-slate-900/60
                "
              >
                <p
                  className="
                    text-xs
                    text-slate-500
                    uppercase
                    tracking-wider
                  "
                >
                  School
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-semibold
                    text-slate-200
                  "
                >
                  CPC
                </p>
              </div>

            </div>

            <div
              className="
                mt-8
                flex
                flex-col
                sm:flex-row
                items-center
                justify-center
                lg:justify-start
                gap-5
              "
            >

              <Button
                onClick={buttonAbt}
                color="
                  px-7
                  py-3
                  rounded-lg
                  bg-cyan-400
                  text-slate-950
                  font-bold
                  shadow-[0_10px_30px_rgba(34,211,238,0.15)]
                  hover:bg-cyan-300
                  hover:-translate-y-1
                  hover:shadow-[0_15px_35px_rgba(34,211,238,0.3)]
                  transition-all
                  duration-300
                "
                buttontext="View My Profile →"
              />

              <div
                className="
                  flex
                  gap-2
                "
              >

                <a
                  href="https://www.instagram.com/clouiejai_?igsh=NjFtaXFkOWZ1bGp3&utm_source=ig_contact_invite"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialStyle}
                >
                  <img
                    src={instagram}
                    className="w-5 h-5"
                    alt="Instagram"
                  />
                </a>

                <a
                  href="https://www.facebook.com/jainaclouiecanillo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialStyle}
                >
                  <img
                    src={facebook}
                    className="w-5 h-5"
                    alt="Facebook"
                  />
                </a>

                <a
                  href="https://www.tiktok.com/@itsjaii19?_r=1&_t=ZS-98woVCheiyV"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={socialStyle}
                >
                  <img
                    src={tiktok}
                    className="w-5 h-5"
                    alt="TikTok"
                  />
                </a>

              </div>

            </div>

          </div>

          <div
            className="
              order-1
              lg:order-2
              flex
              justify-center
              lg:justify-end
            "
          >

            <div
              className="
                relative
                w-[280px]
                h-[360px]
                sm:w-[340px]
                sm:h-[430px]
                lg:w-[370px]
                lg:h-[470px]
              "
            >

              <div
                className="
                  absolute
                  inset-10
                  rounded-full
                  bg-cyan-400/15
                  blur-[90px]
                "
              />

              <div
                className="
                  absolute
                  inset-0
                  rounded-[2rem]
                  border
                  border-cyan-400/30
                  translate-x-3
                  translate-y-3
                "
              />

              <div
                className="
                  absolute
                  inset-0
                  overflow-hidden
                  rounded-[2rem]
                  border
                  border-slate-700
                  bg-slate-900
                  shadow-[0_30px_80px_rgba(0,0,0,0.5)]
                "
              >

                <img
                  src={jaina}
                  alt="Shan Degolacion"
                  className="
                    w-full
                    h-full
                    object-cover
                    hover:scale-105
                    transition-transform
                    duration-700
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-slate-950/70
                    via-transparent
                    to-transparent
                  "
                />

              </div>

              <div
                className="
                  absolute
                  -bottom-5
                  left-5
                  right-5
                  sm:left-8
                  sm:right-8
                  px-5
                  py-4
                  rounded-xl
                  border
                  border-slate-700
                  bg-slate-950/90
                  backdrop-blur-xl
                  shadow-xl
                "
              >

                <div
                  className="
                    flex
                    items-center
                    justify-between
                    gap-4
                  "
                >

                  <div>

                    <p
                      className="
                        text-xs
                        text-slate-500
                        uppercase
                        tracking-widest
                      "
                    >
                      Portfolio
                    </p>

                    <p
                      className="
                        mt-1
                        text-sm
                        font-bold
                        text-white
                      "
                    >
                      Jaina Clouie Canilio
                    </p>

                  </div>

                  <span
                    className="
                      flex
                      items-center
                      gap-2
                      text-xs
                      text-cyan-300
                    "
                  >

                    <span
                      className="
                        w-2
                        h-2
                        rounded-full
                        bg-cyan-400
                        shadow-[0_0_10px_rgba(34,211,238,0.9)]
                      "
                    />

                    Online

                  </span>

                </div>

              </div>

              <div
                className="
                  absolute
                  -top-5
                  -right-5
                  w-12
                  h-12
                  rounded-full
                  border
                  border-cyan-400/30
                "
              />

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}