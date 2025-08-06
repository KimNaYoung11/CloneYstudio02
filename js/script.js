// a의 기본속성인 "클릭시 위로 튕김현상" 제거)
$(document).on('click', 'a[href= "#"]', function(e){
    e.preventDefault();
})
// click시 e의 모든 속성값을 제거한다는 뜻 (a로 감싼 이미지를 클릭해도 웹페이지 맨 상단으로 올라나는 튕김 현상이 일어나지 않음)

// slick.js
$(function(){
    $('.visual .slide').slick({
        arrow: true,
        dots: false,
        fade: true,
        autoplay: true,
        autoplaySpeed:4000,
        pauseOnHover:false,
        pauseOnFocus:false
    });
});
// 비주얼슬라이드에 슬릭이 붙게 하라는 명령어


// splitting.js
$(function(){
    Splitting(); // 맨 앞글자는 대문자로 쓴다
});

// scrolla
$(function() {
	$('.animate').scrolla({
		mobile: true, //모바일버전시 활성화
		once: false //스크롤시 딱 한번만 하고싶을땐 true
	});    
      }); 


      // FixHeader
      var scrollTop=0;
    //   등호의 의미: 0을 scrollTop에 저장하겠다는 뜻
    // console.log(scrollTop);

    scrollTop=$(document).scrollTop();
    fixHeader();

    $(window).on('scroll resize', function(){
        scrollTop=$(document).scrollTop();
        fixHeader();
    })

    function fixHeader() {
        if(scrollTop > 150){
            $('header').addClass('on');
        } else{
            $('header').removeClass('on');
        }
    }

// gnbMenu
$(function(){
    $('.menuOpen').on('click', function(){
        $('.gnb').addClass('on');
    });
    $('.close').on('click', function(){
        $('.gnb').removeClass('on');
    });
});

// -한테 -이벤트로 어떻게 처리하겠다는 구조로 기억하기
// .on은 바꿀 수 없는 매소드임. 괄호 안의 'on'은 on이든 abc든 뭐든 상관이 없음. 근데 실무에서는 on으로 이름을 설정하기 때문에 그냥 on으로 쓴 거임.
// 개발자도구 들어가서 console을 보면 몇 번째 줄에 오류가 있는지 알 수 있음. 오류가 없을 경우에는 console에 아무것도 안 뜸.


// top버튼 상단으로 부드럽게 이동
$(function(){
    $('.goTop').on('click', function(){
    const top = $('body').offset().top;
    // offset()함수는 원하는 선택자의 위치값을 .top .left...형식으로 반환
    $('html, body').animate({scrollTop : (top)},800);
    })
});
// body top의 위치값을 변수 top의 값에 대입(=)하겠다는 뜻

