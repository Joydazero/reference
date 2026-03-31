// 핵심 변경점: DOMContentLoaded가 아닌 'load' 이벤트 사용
// 외부 이미지가 모두 화면에 그려져 '진짜 높이'가 확보된 직후에 GSAP을 실행합니다.

// counting

// rendom counting
window.Counting = function (elems, options) {
    var _this = this;

    var opt = {
        type: 'text',
        unit: 'px',
        duration: 100,
        delay: 1000,
        interval: 5000,
        repeat: 0,
        loop: 1,
        diff: 100,
        min: 0,
        max: 10,
        slowFx: false,
        slowV: 10,
        anim: false,
        reverse: false
    };

    var numbers = [], repeatTimer = null, slotTimer = [], repeat = 0, turning, slowlyI = 0, animTl = [];

    var length, limit;

    this.initialize = function () {
        for (var prop in options) {
            opt[prop] = options[prop];
        }
        if (opt.reverse === true)
            elems = $(elems.get().reverse());
        turning = opt.max - opt.min;
        length = elems.length,
            limit = turning * opt.loop * length - 1;
        var numbers = [];
        for (var i = 0; i < length; i++) {
            numbers[i] = elems.eq(i).data('number');
        }
        this.setNumbers(numbers, opt.loop);
        if (opt.anim === true && opt.type === 'img') {
            this.setTimeline(opt.loop);
        }
    }
        ;

    this.setNumbers = function (num, loop) {
        for (var i = 0, start; i < length; i++) {
            numbers[i] = [];
            start = num[i] + 1;
            for (var j = 0; j < turning * loop; j++) {
                if (opt.anim === false && start === turning)
                    start = opt.min;
                numbers[i][j] = start;
                start++;
            }
        }
    }
        ;

    this.setTimeline = function (loop) {
        for (var i = 0; i < length; i++) {
            animTl[i] = new TimelineLite({
                paused: true,
                delay: i * (opt.delay / 1000),
                onCompleteParams: [i],
                onComplete: function (k) {
                    if (k === length - 1) {
                        if (opt.repeat === 1 || repeat < opt.repeat - 1) {
                            _this.setTimer();
                            repeat++;
                        } else {
                            typeof opt.callback === 'function' ? opt.callback() : null;
                        }
                    }
                }
            });
            for (var j = 0, val; j < turning * loop; j++) {
                if (opt.slowFx === true)
                    j - (turning * (loop - 1)) >= 0 ? slowlyI++ : slowlyI = 0;
                if (opt.unit === 'px') {
                    animTl[i].to(elems.eq(i), (opt.duration / 1000) + (Math.pow(slowlyI, 2) * (opt.slowV / 1000)), {
                        backgroundPositionY: numbers[i][j] * -opt.diff
                    });
                } else {
                    animTl[i].to(elems.eq(i), (opt.duration / 1000) + (Math.pow(slowlyI, 2) * (opt.slowV / 1000)), {
                        top: numbers[i][j] * -100 + '%'
                    });
                }
            }
        }
    }
        ;

    this.setTimer = function () {
        clearTimeout(repeatTimer);
        repeatTimer = setTimeout(function () {
            _this.play();
        }, 5000);
    }
        ;

    this.play = function () {
        if (opt.type === 'img' && opt.anim === true) {
            for (var i = 0; i < length; i++) {
                animTl[i].restart(true, false);
            }
        } else {
            for (var i = 0; i < length; i++) {
                for (var j = 0; j < turning * opt.loop; j++) {
                    this.queue(i, j);
                }
            }
        }
    }
        ;

    this.queue = function (i, j) {
        if (opt.slowFx === true)
            j - (turning * (opt.loop - 1)) >= 0 ? slowlyI++ : slowlyI = 0;
        var t = (j * opt.duration) + (i * opt.delay) + (Math.pow(slowlyI, 2) * opt.slowV);
        var k = turning * opt.loop * i + j;
        slotTimer[k] = setTimeout(function () {
            if (opt.type === 'text')
                elems.eq(i).text(numbers[i][j]);
            else {
                if (opt.unit === 'px') {
                    elems.eq(i).css({
                        backgroundPositionY: numbers[i][j] * -opt.diff
                    });
                } else {
                    elems.eq(i).css({
                        top: numbers[i][j] * -100 + '%'
                    });
                }
            }
            if (k === limit) {
                if (opt.repeat === 1 || repeat < opt.repeat - 1) {
                    _this.setTimer();
                    repeat++;
                } else {
                    typeof opt.callback === 'function' ? opt.callback() : null;
                }
            }
        }, t);
    }
        ;

    this.reset = function (e, o) {
        clearTimeout(repeatTimer);
        for (var i = 0; i < length; i++) {
            animTl[i].pause(0);
            animTl[i].kill();
        }
        if (typeof o === 'object')
            options = o;
        if (typeof e === 'object')
            elems = e;
        length = 0;
        limit = 0;
        this.initialize();
    }
        ;

    this.initialize();
};



window.addEventListener("load", () => {



    const header = document.querySelector('#header');
    let headerHeight = 0;

    // 헤더 고정 처리
    if (header) {
        headerHeight = header.offsetHeight;
        window.addEventListener('scroll', () => {
            if (window.scrollY > 0) {
                header.classList.add('fixed');
            } else {
                header.classList.remove('fixed');
            }
        });
    }

    // 스무스 스크롤 이동
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // GSAP 초기화 및 적용 (작성해주신 완벽한 로직 그대로)
    gsap.registerPlugin(ScrollTrigger);

    let mm = gsap.matchMedia();

    mm.add({
        isDesktop: "(min-width: 769px)",
        isMobile: "(max-width: 768px)"
    }, (context) => {

        let { isDesktop, isMobile } = context.conditions;

        let introTl = gsap.timeline({
            scrollTrigger: {
                trigger: '#intro',
                start: isDesktop ? 'top top' : 'top 50%',
                end: isDesktop ? 'bottom top-=300px' : undefined,
                scrub: isDesktop ? 2 : false,
                pin: isDesktop ? '#intro' : false,
                toggleActions: isMobile ? "play none none reverse" : undefined
            }
        });

        introTl.addLabel('introLabel01');

        if (isDesktop) {
            introTl.fromTo('.main_move .main_txt',
                { opacity: 1 },
                { opacity: 0, duration: 0.5 }, 'introLabel01'
            );
        }

        introTl.fromTo('.main_move .main_stone',
            isDesktop ? { scale: 4.2, filter: 'brightness(0.25)' } : { opacity: 0, y: -200 },
            isDesktop
                ? { scale: 1, filter: 'brightness(1)', duration: 0.8 }
                : { opacity: 1, y: 0, duration: 0.8, stagger: { each: 0.15 }, ease: 'bounce.out' },
            'introLabel01'
        );


        let section01Tl = gsap.timeline({
            scrollTrigger: {
                trigger: '#section02',
                start: 'top 50%',
                end: isDesktop ? 'bottom top-=300px' : undefined,
                toggleActions: "play none none reverse",
                onEnter: () => resetNumbers(),       // 섹션 진입 시 초기화
                onLeaveBack: () => resetNumbers()    // 뒤로 스크롤 시 초기화
            }
        });

        section01Tl
            .fromTo('#section02 .content_txt_wrap p', {
                opacity: 0, y: 100, stagger: { each: 0.15 }, ease: 'expo.easeInOut'
            }, {
                opacity: 1, y: 0, stagger: { each: 0.15 }, ease: 'expo.easeInOut'
            }, '-=0.5')

            .addLabel('section02Label')

        section01Tl.call(function () {
            $('.s02_price_num .num').each(function () {
                new Counting($(this), {
                    duration: 20, // 애니메이션 지속 시간
                    delay: 100,    // 시작 전 대기 시간
                    loop: 2,       // 반복 횟수
                    slowFx: true,  // 서서히 느려지는 효과 사용 여부
                    slowV: 4,      // 감속 속도 조절
                }).play();
            });
        }, null, 'section02Label')

        // 숫자 초기화 함수
        function resetNumbers() {
            $('.s02_price_num .num').text('0');
        }

    });

    let marqueeSlideSwiper = new Swiper(".text_slide", {
        speed: 20000,
        loop: true,
        spaceBetween: 0,
        slidesPerView: "auto",
        allowTouchMove: false,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: {
                slidesPerView: 'auto',
                spaceBetween: 0,
                loop: true,
                allowTouchMove: false,
                speed: 20000
            }
        }
    });

    //section 04 


    // swiper4
    let s4_swiper = new Swiper("#s4_swiper", {
        slidesPerView: 1, // 가로갯수
        navigation: {
            nextEl: ".s4_swiper_next",
            prevEl: ".s4_swiper_prev",
        },
        loop: true,
        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
            waitForTransition: false,
        },
    });

    //section 11
    let section11Sec = gsap.timeline({
        scrollTrigger: {
            trigger: '#section11',
            start: 'top 50%',
            toggleActions: "play none none reverse",
        }
    });
    section11Sec.addLabel('ganziLabel01')
        .fromTo('#section11 .content_txt_wrap p', {
            opacity: 0, y: 100, stagger: { each: 0.15 }, ease: 'expo.easeInOut'
        }, {
            opacity: 1, y: 0, stagger: { each: 0.15 }, ease: 'expo.easeInOut'
        }, 'ganziLabel01')

        .addLabel('ganziLabel02')
        .fromTo('#section11 .s11_list', {
            opacity: 0, y: 100, stagger: { each: 0.15 }, ease: 'expo.easeInOut'
        }, {
            opacity: 1, y: 0, stagger: { each: 0.15 }, ease: 'expo.easeInOut'
        }, 'ganziLabel02')

    // AOS 초기화
    AOS.init();

    return () => {

    };
});

