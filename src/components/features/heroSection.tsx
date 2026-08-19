import carmela from "@/components/images/carmela.jpg"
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
    rounded-full
    bg-white
    border
    border-purple-200
    shadow-sm
    hover:bg-purple-600
    hover:border-purple-600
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
        overflow-hidden
        bg-[#faf8ff]
        px-5
        py-14
        sm:px-8
        lg:px-16
        xl:px-24
      "
    >

      {/* Background Shapes */}

      <div
        className="
          absolute
          -top-32
          -left-32
          w-[450px]
          h-[450px]
          rounded-full
          bg-purple-200/40
          blur-3xl
        "
      />

      <div
        className="
          absolute
          -bottom-40
          -right-40
          w-[500px]
          h-[500px]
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
          max-w-[1150px]
          min-h-[650px]
          mx-auto
          flex
          items-center
        "
      >

        <div
          className="
            w-full
            grid
            grid-cols-1
            lg:grid-cols-[45%_55%]
            gap-14
            lg:gap-20
            items-center
          "
        >

          {/* IMAGE */}

          <div
            className="
              order-1
              flex
              justify-center
              lg:justify-start
            "
          >

            <div
              className="
                relative
                w-[280px]
                h-[360px]
                sm:w-[340px]
                sm:h-[430px]
              "
            >

              <div
                className="
                  absolute
                  -top-5
                  -left-5
                  w-full
                  h-full
                  rounded-[2rem]
                  bg-purple-600
                  rotate-[-6deg]
                "
              />

              <div
                className="
                  relative
                  w-full
                  h-full
                  rounded-[2rem]
                  overflow-hidden
                  border-8
                  border-white
                  bg-white
                  shadow-[0_25px_60px_rgba(88,28,135,0.2)]
                  rotate-2
                "
              >

                <img
                  src={carmela}
                  alt="Carmela "
                  className="
                    w-full
                    h-full
                    object-cover
                    hover:scale-105
                    transition-transform
                    duration-700
                  "
                />

              </div>

              {/* Floating Card */}

              <div
                className="
                  absolute
                  -bottom-7
                  -right-8
                  sm:-right-12
                  px-5
                  py-4
                  rounded-2xl
                  bg-white
                  border
                  border-purple-100
                  shadow-xl
                "
              >

                <p
                  className="
                    text-xs
                    uppercase
                    tracking-widest
                    text-purple-500
                    font-semibold
                  "
                >
                  Currently
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-bold
                    text-slate-800
                  "
                >
                  Learning & Building
                </p>

              </div>

              {/* Decoration */}

              <div
                className="
                  absolute
                  -top-8
                  -right-8
                  w-16
                  h-16
                  rounded-full
                  border-[10px]
                  border-pink-300
                "
              />

            </div>

          </div>


          {/* CONTENT */}

          <div
            className="
              order-2
              text-center
              lg:text-left
            "
          >

            {/* Label */}

            <div
              className="
                inline-flex
                items-center
                gap-2
                px-4
                py-2
                rounded-full
                bg-purple-100
                text-purple-600
                text-sm
                font-semibold
              "
            >

              <span
                className="
                  w-2
                  h-2
                  rounded-full
                  bg-purple-600
                "
              />

              Welcome to my portfolio

            </div>


            {/* Heading */}

            <h1
              className="
                mt-6
                text-5xl
                sm:text-6xl
                lg:text-7xl
                font-black
                leading-[0.95]
                tracking-tight
                text-slate-900
              "
            >
              Hi, I'm

              <span
                className="
                  block
                  mt-3
                  text-purple-600
                "
              >
                Carmela Autentico
              </span>

            </h1>


            {/* Description */}

            <p
              className="
                mt-7
                max-w-[620px]
                mx-auto
                lg:mx-0
                text-base
                sm:text-lg
                leading-8
                text-slate-500
              "
            >
              I am a BSIT student who enjoys creating websites,
              learning new technologies, and turning simple ideas
              into useful digital experiences.
            </p>


            {/* Course */}

            <div
              className="
                mt-6
                flex
                flex-wrap
                items-center
                justify-center
                lg:justify-start
                gap-3
              "
            >

              <span
                className="
                  px-4
                  py-2
                  rounded-lg
                  bg-slate-900
                  text-white
                  text-sm
                  font-semibold
                "
              >
                BSIT 3-D
              </span>

              <span className="text-slate-400">
                /
              </span>

              <span
                className="
                  text-sm
                  font-medium
                  text-slate-500
                "
              >
                Web Development
              </span>

            </div>


            {/* Button and Social Links */}

            <div
              className="
                mt-9
                flex
                flex-col
                sm:flex-row
                items-center
                justify-center
                lg:justify-start
                gap-6
              "
            >

              <Button
                onClick={buttonAbt}
                color="
                  px-7
                  py-3
                  rounded-xl
                  bg-purple-600
                  text-white
                  font-bold
                  shadow-[0_10px_30px_rgba(124,58,237,0.25)]
                  hover:bg-purple-700
                  hover:-translate-y-1
                  hover:shadow-[0_15px_35px_rgba(124,58,237,0.35)]
                  transition-all
                  duration-300
                "
                buttontext="View My Work"
              />

              <div
                className="
                  flex
                  gap-3
                "
              >

                <a
                  href="https://www.instagram.com/wths_ella?igsh=ZHZwMDkxd213M2x4"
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
                  href="https://www.facebook.com/carmelaauthentico"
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
                  href="https://www.tiktok.com/@carmelaellasix?_r=1&_d=secCgYIASAHKAESPgo8YbrMXzzOWJ8NDtbDZeXlA2RKNt9EL6j4DXIUFTd8eBvZZAVbnZB6pU8xM98u3opcSQmIJvTHqQNLm%2FVSGgA%3D&_svg=1&checksum=43454bd26718a2c0c2251ed3597fb5f715975d25352f026d772636f2a68130a6&item_author_type=2&panel_source_v2=share_panel&reflow_sign_scene=7&rgssign=8.1.azURjurhLa32wmx-eyUQpA&sec_uid=MS4wLjABAAAA8Bdntcwz3dIUy9m3SoJJ82RQfEn4ThfJATa-7B9XIeJsPr8RLXnHS9B_FjRtdsJ0&sec_user_id=MS4wLjABAAAAySRQRrWaGOja7dTm2MqNvOD87RpWyL2PEfMZnISA6Eok6FJ--vPEcTOxUI3BS-mm&share_app_id=1180&share_author_id=7146425600605324289&share_enter_from=others_homepage&share_link_id=A8BE4F2B-59A6-4591-ADEF-BBD05E6B0ED4&share_region=PH&share_scene=1&sharer_language=en&social_share_type=5&source=h5_t&timestamp=1787111328&tt_from=copy&u_code=die5lmk43di31b&ug_btm=b0%2Cb5836&user_id=6960522029876691970&utm_campaign=client_share&utm_medium=ios&utm_source=copy"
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


            {/* Bottom Information */}

            <div
              className="
                mt-10
                pt-6
                border-t
                border-purple-100
                flex
                flex-wrap
                justify-center
                lg:justify-start
                gap-x-8
                gap-y-3
                text-sm
                text-slate-400
              "
            >

              <span>
                Cordova Public College
              </span>

              <span>
                Aspiring Web Developer
              </span>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}