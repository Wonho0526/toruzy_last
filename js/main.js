
$('#fullpage').fullpage({
    //options here
    responsiveWidth: 900, // breakpoint 900 px
    autoScrolling: true,
    scrollHorizontally: true,
    navigation: true, //좌우에 영역지정 메뉴
    navigationPosition: 'right',
    navigationTooltips: ['Home', 'App', '여행', '서비스', '파트너사'],
    showActiveTooltip: true,
    onLeave: function (origin, destination, direction, trigger) {
        const winWidth = $(window).width();
        if (destination === 3 || destination === 5) {
            $("#header,#fp-nav").addClass("active");
        } else {
            $("#header,#fp-nav").removeClass("active");
        }
        if (destination === 6) {
            $("#fp-nav,#header").fadeOut();
        } else {
            $("#fp-nav,#header").fadeIn();
        }
        if (winWidth <= 770 && (destination === 3 || destination === 4 || destination === 5)) {
            $("#header,#fp-nav").addClass("active");
        } else {

        }
        console.log('destination:', destination);
    },
    afterLoad: function (anchorLink, index) {
        // 모든 gnb li에서 .color 제거
        $('#header .gnb li').removeClass('color');

        // 현재 섹션 순서에 맞는 li에 .color 추가
        // index는 1부터 시작함
        $('#header .gnb li').eq(index - 1).addClass('color');
    },

});


$(".btn_ham").click(function () {
    $(this).toggleClass("active");

    if ($(this).hasClass("active")) {
        $(".m_gnb_menu").css("transform", "translateY(0)")
        $("body").css("overflow", "hidden")
    } else {
        $(".m_gnb_menu").css("transform", "translateY(-400px)")
        $("body").css("overflow", "auto")
    }
});




/* 협력사 슬라이드 */
const partner_list = new Swiper(".partner_list", {
    spaceBetween: 30,
    slidesPerView: 6,
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
    },
    speed: 6000,
    loop: true,
    allowTouchMove: false,
    simulateTouch: false,

});

const partner_list2 = new Swiper(".partner_list2", {
    spaceBetween: 30,
    slidesPerView: 6,
    autoplay: {
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: true,
    },
    speed: 6000,
    loop: true,
    allowTouchMove: false,
    simulateTouch: false,
});

/* 앱화면 슬라이드 */
const service_img = new Swiper(".service_img", {
    centeredSlides: true,
    slidesPerView: 1,
    spaceBetween: 50,
    navigation: {
        nextEl: ".service-next",
        prevEl: ".service-prev",
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },
});

const service_txt = new Swiper(".service_txt", {
    slidesPerView: 1,
    centeredSlides: true,
    effect: "fade",
    fadeEffect: {
        crossFade: true
    },
    pagination: {
        el: ".service-pagination",
        type: "bullets",
    },

});

/* 슬라이드 2개 연결 */
service_img.controller.control = service_txt
service_txt.controller.control = service_img


/* 모바일화면 서비스 섹션 슬라이드 */
const function_wrap = new Swiper(".function_wrap", {
    slidesPerView: 1,
    allowTouchMove: true,
    simulateTouch: true,
    breakpoints: {
        770: {
            slidesPerView: 4,
            allowTouchMove: false,
            simulateTouch: false,
        }
    },
    navigation: {
        nextEl: ".function-next",
        prevEl: ".function-prev",
    },
});

/* 코스 버튼 */

$(".app_img li").hide().eq(0).show()

$(".app_txt ul li").click(function () {
    $(this).addClass("active").siblings().removeClass("active");
    let cos_txt = $(".app_txt ul li").index(this);
    $(".app_img li").eq(cos_txt).stop().fadeIn().siblings(".app_img li").fadeOut();
}); 