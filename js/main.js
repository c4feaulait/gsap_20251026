// gsap.registerPlugin(SplitText);

// let sectionTitle = new SplitText('.hero__title-word',{type: 'chars'});
// let sectionTitleChars = sectionTitle.chars;

// let sectionTitleText = new SplitText('.section-title__text', {
//     type: 'chars',
// });
// let textChars = sectionTitleText.chars;

const loadingTL = gsap.timeline();
// loading
loadingTL.to('.loader__ghost',
    {
        scale: 20,
        duration: 2,
        ease: 'power4.inOut',
        delay: 1.5,
    }
)

loadingTL.to('.loader', {
    autoAlpha: 0,
    duration: 1,
    ease: 'power2.inOut'
}, '-=1')

loadingTL.from('.wave', {
    scale: 4,
    opacity: 0,
    transformOrigin: 'bottom',
    yPercent: 300,
    duration: 1.5,
    stagger: {
        each: .15,
        from: 'end',
    },
    ease: 'power2.inOut',
}, '-=.8')

// loadingTL.from(sectionTitleChars, {
//     opacity: 0,
//     yPercent: 20,
//     rotate: 25,
//     stagger: {
//         each: .15,
//         from: 'start'
//     },
//     ease: 'power4.out',
// })

loadingTL.from('.hero__title', {
    scale: 2,
    opacity: 0,
    duration: 1.5,
    ease: 'power4.inOut'
})
loadingTL.from('.hero__section-title', {
    scale: 2,
    opacity: 0,
    duration: 1.5,
    ease: 'power4.inOut'
}, '<')
loadingTL.from('.hero__witch', {
    opacity: 0,
    y: 100,
    x: 100,
    duration: 1,
    ease: 'power4.inOut'
})
loadingTL.from('.hero__bat', {
    opacity: 0,
    y: 100,
    x: -100,
    duration: 1,
    ease: 'power4.inOut'
}, '<')
loadingTL.from('.hero__pumpkin', {
    opacity: 0,
    y: -100,
    x: 100,
    duration: 1,
    ease: 'power4.inOut'
}, '<')
loadingTL.from('.hero__ghost', {
    opacity: 0,
    y: -100,
    x: -100,
    duration: 1,
    ease: 'power4.inOut'
}, '<')