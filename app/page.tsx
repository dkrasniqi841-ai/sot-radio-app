"use client"

import { Exo } from "next/font/google"

import {
  useEffect,
  useRef,
  useState,
} from "react"

import {
  Settings,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  X,
} from "lucide-react"

import {
  requestNotificationPermission,
  listenNotifications,
} from "../lib/firebase"

const exo = Exo({
  subsets: ["latin"],
})

export default function Home() {

  const audioRef =
    useRef<HTMLAudioElement | null>(null)

  const [playing, setPlaying] =
    useState(false)

  const [articles, setArticles] =
    useState<any[]>([])

  const [current, setCurrent] =
    useState(0)

  const [showSettings, setShowSettings] =
    useState(false)

  const [darkMode, setDarkMode] =
    useState(true)

  const [notificationsEnabled, setNotificationsEnabled] =
    useState(false)

  const [cookiesEnabled, setCookiesEnabled] =
    useState(true)

  /* THEME */
  useEffect(() => {

    const savedTheme =
      localStorage.getItem("theme")

    if (savedTheme === "light") {

      setDarkMode(false)

    } else {

      setDarkMode(true)

    }

  }, [])

  useEffect(() => {

    localStorage.setItem(
      "theme",
      darkMode ? "dark" : "light"
    )

  }, [darkMode])

  /* FIREBASE */
  useEffect(() => {

    listenNotifications()

  }, [])

  /* AUDIO */
  useEffect(() => {

    audioRef.current = new Audio(
      "https://a5.asurahosting.com:8450/radio.mp3"
    )

  }, [])

  /* NEWS */
  useEffect(() => {

    fetch("/api/news")
      .then((res) => res.json())
      .then((data) => {

        setArticles(data)

      })
      .catch((err) => console.log(err))

  }, [])

  /* SLIDER */
  useEffect(() => {

    if (!articles.length) return

    const interval = setInterval(() => {

      setCurrent((prev) =>
        prev === articles.length - 1
          ? 0
          : prev + 1
      )

    }, 4000)

    return () => clearInterval(interval)

  }, [articles])

  const nextSlide = () => {

    setCurrent((prev) =>
      prev === articles.length - 1
        ? 0
        : prev + 1
    )

  }

  const prevSlide = () => {

    setCurrent((prev) =>
      prev === 0
        ? articles.length - 1
        : prev - 1
    )

  }

  /* RADIO */
  const toggleRadio = async () => {

    const audio = audioRef.current

    if (!audio) return

    try {

      if (playing) {

        audio.pause()

        setPlaying(false)

      } else {

        await audio.play()

        setPlaying(true)

      }

    } catch (err) {

      console.log(err)

    }

  }

  /* NOTIFICATIONS */
  const toggleNotifications = async () => {

    if (!notificationsEnabled) {

      const token =
        await requestNotificationPermission()

      if (token) {

        setNotificationsEnabled(true)

      }

    } else {

      setNotificationsEnabled(false)

    }

  }

  return (

    <main
      className={
        exo.className +
        (
          darkMode
            ? " bg-[#010101] text-white"
            : " bg-[#F4F4F4] text-black"
        ) +
        " min-h-screen flex justify-center transition-all duration-300"
      }
    >

      <div className="w-full max-w-[430px] px-3 py-7">

        {/* HEADER */}
        <div className="flex items-center justify-between">

          <img
            src={
              darkMode
                ? "/logo.png"
                : "/logodark.png"
            }
            alt="logo"
            className="w-[120px]"
          />

          <button
            onClick={() =>
              setShowSettings(true)
            }
            className={
              "w-12 h-12 rounded-full border flex items-center justify-center transition-all " +
              (
                darkMode
                  ? "bg-[#161616] border-white/10"
                  : "bg-white border-black/10 shadow-[0_0_20px_rgba(0,0,0,0.06)]"
              )
            }
          >

            <Settings
              className={
                darkMode
                  ? "w-5 h-5 text-white"
                  : "w-5 h-5 text-black"
              }
            />

          </button>

        </div>

        {/* TITLE */}
        <div className="mt-12 flex items-center gap-3">

          <div className="relative flex items-center justify-center">

            <div className="absolute w-3 h-3 rounded-full bg-[#33D6A5] animate-ping opacity-75" />

            <div className="relative w-3 h-3 rounded-full bg-[#33D6A5]" />

          </div>

          <h2 className="text-[20px] font-bold">
            Lajmet e Fundit
          </h2>

        </div>

        {/* SLIDER */}
        <div className="mt-6">

          {articles.length > 0 ? (

            <div className="relative">

              <a
                href={articles[current]?.link}
                target="_blank"
                className="block relative overflow-hidden rounded-[10px] w-[405px] h-[200px]"
              >

                <img
                  src={articles[current]?.image}
                  alt=""
                  className="w-full h-full object-cover scale-[1.02]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/10" />

                <div className="absolute bottom-0 left-0 w-full p-6">

                  <h1 className="text-[13pt] font-bold leading-[1.2] max-w-[260px] drop-shadow-xl text-white">
                    {articles[current]?.title}
                  </h1>

                  <div className="flex items-center gap-5 mt-5">

                    <div className="flex items-center gap-2">

                      <BookOpen className="w-4 h-4 text-white/80" />

                      <span className="text-[10pt] font-normal text-white/80">
                        Lexo artikullin
                      </span>

                    </div>

                    <div className="flex items-center gap-2">

                      <img
                        src="/fav.png"
                        alt="SOT Post"
                        className="w-5 h-5 rounded-full object-cover"
                      />

                      <span className="text-[10pt] font-normal text-white/80">
                        SOT Post
                      </span>

                    </div>

                  </div>

                </div>

              </a>

              {/* ARROWS */}
              <div className="absolute bottom-5 right-5 flex items-center gap-2">

                <button
                  onClick={prevSlide}
                  className="w-7 h-7 rounded-full bg-black/35 backdrop-blur-md border border-white/10 flex items-center justify-center"
                >
                  <ChevronLeft className="w-4 h-4 text-white" />
                </button>

                <button
                  onClick={nextSlide}
                  className="w-7 h-7 rounded-full bg-black/35 backdrop-blur-md border border-white/10 flex items-center justify-center"
                >
                  <ChevronRight className="w-4 h-4 text-white" />
                </button>

              </div>

            </div>

          ) : (

            <div className="w-[405px] h-[200px] rounded-[10px] bg-[#161616] animate-pulse" />

          )}

          {/* DOTS */}
          <div className="flex items-center justify-center gap-[5px] mt-5">

            {articles.map((_, index) => (

              <div
                key={index}
                className={
                  "rounded-full transition-all duration-300 " +
                  (
                    current === index
                      ? "w-10 h-[5px] bg-[#33D6A5]"
                      : darkMode
                        ? "w-[6px] h-[6px] bg-white"
                        : "w-[6px] h-[6px] bg-black"
                  )
                }
              />

            ))}

          </div>

        </div>

        {/* TEXT */}
        <div className="mt-20 text-center">

          <h1 className="text-[22px] italic font-semibold leading-tight">
            Dëgjo SOT Radio kudo në botë...
          </h1>

        </div>

        {/* STATUS */}
        <div className="flex justify-center mt-10">

          <div
            className={
              "px-4 py-1 rounded-md text-sm font-bold " +
              (
                playing
                  ? "bg-red-500 text-white"
                  : darkMode
                    ? "bg-[#4a4a4a] text-white"
                    : "bg-[#DADADA] text-black"
              )
            }
          >
            {playing ? "LIVE" : "OFFLINE"}
          </div>

        </div>

        {/* PLAYER */}
        <div className="flex justify-center mt-10">

          <div className="relative flex items-center justify-center">

            <div className="absolute w-[170px] h-[170px] rounded-full border border-[#33D6A5]" />

            <div className="absolute w-[140px] h-[140px] rounded-full border border-[#33D6A5]" />

            {playing && (
              <div className="absolute w-[170px] h-[170px] rounded-full border border-[#33D6A5] animate-ping opacity-30" />
            )}

            <button
              onClick={toggleRadio}
              className="relative z-10 w-[170px] h-[170px] rounded-full flex items-center justify-center"
            >

              <div className="w-[95px] h-[95px] rounded-full bg-[#33D6A5] flex items-center justify-center shadow-[0_0_40px_rgba(51,214,165,0.5)]">

                {playing ? (

                  <Pause
                    className="w-12 h-12 text-black fill-black"
                  />

                ) : (

                  <Play
                    className="w-12 h-12 text-black fill-black ml-1"
                  />

                )}

              </div>

            </button>

          </div>

        </div>

        {/* SOCIAL ICONS */}
        <div className="flex items-center justify-center gap-8 mt-24">

          <a
            href="https://www.instagram.com/sot_post/"
            target="_blank"
            rel="noopener noreferrer"
            className={
              "w-[58px] h-[58px] rounded-full border flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.20)] " +
              (
                darkMode
                  ? "bg-[#1A1A1A] border-white/10"
                  : "bg-white border-black/10"
              )
            }
          >
            <img
              src="/instagram.png"
              className="w-[30px] h-[30px] object-contain"
            />
          </a>

          <a
            href="https://www.facebook.com/profile.php?id=61580409317113"
            target="_blank"
            rel="noopener noreferrer"
            className={
              "w-[58px] h-[58px] rounded-full border flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.20)] " +
              (
                darkMode
                  ? "bg-[#1A1A1A] border-white/10"
                  : "bg-white border-black/10"
              )
            }
          >
            <img
              src="/facebook.png"
              className="w-[30px] h-[30px] object-contain"
            />
          </a>

          <a
            href="https://www.tiktok.com/@sotpost_"
            target="_blank"
            rel="noopener noreferrer"
            className={
              "w-[58px] h-[58px] rounded-full border flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.20)] " +
              (
                darkMode
                  ? "bg-[#1A1A1A] border-white/10"
                  : "bg-white border-black/10"
              )
            }
          >
            <img
              src="/tiktok.png"
              className="w-[28px] h-[28px] object-contain"
            />
          </a>

          <a
            href="https://www.youtube.com/@sotpost"
            target="_blank"
            rel="noopener noreferrer"
            className={
              "w-[58px] h-[58px] rounded-full border flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.20)] " +
              (
                darkMode
                  ? "bg-[#1A1A1A] border-white/10"
                  : "bg-white border-black/10"
              )
            }
          >
            <img
              src="/youtube.png"
              className="w-[30px] h-[30px] object-contain"
            />
          </a>

        </div>

        {/* FOOTER */}
        <div className="text-center mt-14 pb-10">

          <div className="text-[#33D6A5] text-xs">
            Privacy Policy
          </div>

          <div className="text-[10px] opacity-50 mt-2">
            All Rights Reserved © 2026 SOT Post
          </div>

          <div className="text-[10px] opacity-50 mt-1">
            SOT Radio v1.0
          </div>

        </div>

      </div>

      {/* SETTINGS MODAL */}
      {showSettings && (

        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center px-4">

          <div className="w-full max-w-[390px] bg-[#ECECEC] rounded-[24px] px-7 py-8 relative text-black">

            <button
              onClick={() => setShowSettings(false)}
              className="absolute top-6 right-6"
            >
              <X className="w-7 h-7 text-black" />
            </button>

            <div className="flex justify-center">

              <img
                src="/logodark.png"
                className="w-[150px]"
              />

            </div>

            {/* APPEARANCE */}
            <div className="mt-10">

              <h2 className="text-[18px] font-semibold">
                Appearance
              </h2>

              <div className="flex justify-center gap-4 mt-6">

                {/* LIGHT */}
                <div
                  onClick={() => setDarkMode(false)}
                  className="flex flex-col items-center cursor-pointer"
                >

                  <span className="text-[#666] text-[13px] mb-3">
                    Light Mode
                  </span>

                  <img
                    src="/light.png"
                    className="w-[110px] rounded-[12px]"
                  />

                  <div
                    className={
                      "w-5 h-5 rounded-full mt-4 border transition-all duration-300 " +
                      (
                        !darkMode
                          ? "bg-[#33D6A5] border-white border-[4px]"
                          : "bg-white border-gray-300"
                      )
                    }
                  />

                </div>

                {/* DARK */}
                <div
                  onClick={() => setDarkMode(true)}
                  className="flex flex-col items-center cursor-pointer"
                >

                  <span className="text-[#666] text-[13px] mb-3">
                    Dark Mode
                  </span>

                  <img
                    src="/dark.png"
                    className="w-[110px] rounded-[12px]"
                  />

                  <div
                    className={
                      "w-5 h-5 rounded-full mt-4 border transition-all duration-300 " +
                      (
                        darkMode
                          ? "bg-[#33D6A5] border-white border-[4px]"
                          : "bg-white border-gray-300"
                      )
                    }
                  />

                </div>

              </div>

            </div>

            {/* LINE */}
            <div className="w-full h-[1px] bg-[#D6D6D6] mt-8" />

            {/* SETTINGS */}
            <div className="mt-8 space-y-6">

              {/* NOTIFICATIONS */}
              <div className="flex items-center justify-between">

                <span className="text-[16px] font-semibold">
                  Notifications
                </span>

                <button
                  onClick={toggleNotifications}
                  className={
                    "w-[52px] h-[30px] rounded-full p-1 flex items-center transition-all duration-300 " +
                    (
                      notificationsEnabled
                        ? "bg-[#33D6A5] justify-end"
                        : "bg-[#CFCFCF] justify-start"
                    )
                  }
                >

                  <div className="w-5 h-5 bg-white rounded-full shadow-md" />

                </button>

              </div>

              {/* COOKIES */}
              <div className="flex items-center justify-between">

                <span className="text-[16px] font-semibold">
                  Accept Cookies
                </span>

                <button
                  onClick={() =>
                    setCookiesEnabled(!cookiesEnabled)
                  }
                  className={
                    "w-[52px] h-[30px] rounded-full p-1 flex items-center transition-all duration-300 " +
                    (
                      cookiesEnabled
                        ? "bg-[#33D6A5] justify-end"
                        : "bg-[#CFCFCF] justify-start"
                    )
                  }
                >

                  <div className="w-5 h-5 bg-white rounded-full shadow-md" />

                </button>

              </div>

            </div>

            {/* CONTACT */}
            <div className="mt-24 text-center">

              <p className="text-[14px]">
                info@sotpost.com
              </p>

              <p className="text-[14px]">
                +383 45 848 206
              </p>

            </div>

            {/* SOCIALS */}
            <div className="flex items-center justify-center gap-7 mt-14">

              <a
                href="https://www.instagram.com/sot_post/"
                target="_blank"
                className="w-[58px] h-[58px] rounded-full bg-[#E8E8E8] border border-[#D5D5D5] flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.08)]"
              >
                <img src="/instagram.png" className="w-[30px]" />
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61580409317113"
                target="_blank"
                className="w-[58px] h-[58px] rounded-full bg-[#E8E8E8] border border-[#D5D5D5] flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.08)]"
              >
                <img src="/facebook.png" className="w-[30px]" />
              </a>

              <a
                href="https://www.tiktok.com/@sotpost_"
                target="_blank"
                className="w-[58px] h-[58px] rounded-full bg-[#E8E8E8] border border-[#D5D5D5] flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.08)]"
              >
                <img src="/tiktok.png" className="w-[28px]" />
              </a>

              <a
                href="https://www.youtube.com/@sotpost"
                target="_blank"
                className="w-[58px] h-[58px] rounded-full bg-[#E8E8E8] border border-[#D5D5D5] flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.08)]"
              >
                <img src="/youtube.png" className="w-[30px]" />
              </a>

            </div>

          </div>

        </div>

      )}

    </main>

  )

}