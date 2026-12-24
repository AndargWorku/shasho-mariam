export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | null = null

  function showAll() {
    document.querySelectorAll('.reveal').forEach((el) => {
      el.classList.add('reveal-visible')
    })
  }

  function observeAll() {
    if (!observer) return
    document.querySelectorAll('.reveal:not(.reveal-visible)').forEach((el) => {
      observer?.observe(el)
    })
  }

  nuxtApp.hook('app:mounted', () => {
    if (
      !('IntersectionObserver' in window)
      || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      showAll()
      return
    }

    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible')
          observer?.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })

    observeAll()
    nuxtApp.hook('page:finish', () => {
      requestAnimationFrame(observeAll)
    })
  })

  window.addEventListener('beforeunload', () => {
    observer?.disconnect()
  })
})
