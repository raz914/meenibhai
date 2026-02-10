'use client'

import { useRef, useEffect, useCallback } from 'react'

const services = [
  {
    title: 'Photography',
    color: 'bg-orange-500',
    description: 'High-quality photography services',
    image: '/images/services/photography.png'
  },
  {
    title: 'Motion graphics',
    color: 'bg-yellow-400',
    description: 'Dynamic motion graphics creation',
    image: '/images/services/motion-graphics.png'
  },
  {
    title: 'Presentations',
    color: 'bg-yellow-700',
    description: 'Professional presentations',
    image: '/images/services/presentations.png'
  },
  {
    title: 'Social media creative',
    color: 'bg-purple-500',
    description: 'Engaging social content',
    image: '/images/services/social-media.png'
  },
  {
    title: 'Illustration',
    color: 'bg-green-500',
    description: 'Custom illustrations',
    image: '/images/services/illustration.png'
  },
  {
    title: 'Digital reports',
    color: 'bg-orange-900',
    description: 'Digital reporting solutions',
    image: '/images/services/digital-reports.png'
  },
]

// Triple items for seamless infinite scroll
const loopedServices = [...services, ...services, ...services]

export function Services() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const isPausedRef = useRef(false)
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const pauseAutoScroll = useCallback(() => {
    isPausedRef.current = true
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
    resumeTimerRef.current = setTimeout(() => {
      isPausedRef.current = false
    }, 2000)
  }, [])

  useEffect(() => {
    const el = scrollContainerRef.current
    if (!el) return

    // Each "set" of items is 1/3 of total scrollWidth
    const getSetWidth = () => el.scrollWidth / 3

    // Start at the beginning of the second set for seamless wrapping
    el.scrollLeft = getSetWidth()

    const speed = 1
    let animationFrameId: number

    const handleWrapAround = () => {
      const setWidth = getSetWidth()
      // If scrolled past second set, jump back to first set boundary
      if (el.scrollLeft >= setWidth * 2) {
        el.scrollLeft -= setWidth
      }
      // If scrolled before first set, jump forward
      if (el.scrollLeft <= 0) {
        el.scrollLeft += setWidth
      }
    }

    const animate = () => {
      // If paused or element missing, just keep requesting frames until unpaused
      if (!isPausedRef.current && el) {
        el.scrollLeft += speed
        handleWrapAround()
      }
      animationFrameId = requestAnimationFrame(animate)
    }

    // Start animation loop
    animationFrameId = requestAnimationFrame(animate)

    // Also wrap around on manual scroll
    const onScroll = () => {
      // Only wrap around if we are paused (manual interaction), otherwise the loop handles it
      // basic wrap check is cheap anyway
      handleWrapAround()
    }

    // Only pause during active manual scroll (wheel or touch)
    const onWheel = () => pauseAutoScroll()
    const onTouchStart = () => pauseAutoScroll()

    el.addEventListener('wheel', onWheel, { passive: true })
    el.addEventListener('touchstart', onTouchStart, { passive: true })
    el.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      cancelAnimationFrame(animationFrameId)
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current)
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('touchstart', onTouchStart)
      el.removeEventListener('scroll', onScroll)
    }
  }, [pauseAutoScroll])


  return (
    <section className="bg-white py-16">
      <div className="relative px-20">

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          className="flex gap-6 overflow-x-auto pb-4 hide-scrollbar -mx-20 px-20"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {loopedServices.map((service, index) => (
            <div
              key={index}
              className={`${service.color} rounded-3xl w-96 h-96 flex-shrink-0 flex flex-col items-center justify-center p-8 text-white relative overflow-hidden group cursor-pointer transition hover:shadow-2xl`}
            >
              <img
                src={service.image}
                alt={service.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition duration-500 mix-blend-overlay"
              />
              <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition" />

              <div className="relative z-10 text-center">
                <h3 className="text-3xl font-bold mb-4">{service.title}</h3>
                <p className="text-sm opacity-90">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}
