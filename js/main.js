/** ===============
Air Conditioner & HVAC Repair HTML Theme
 .. Preloader
 .. Menu
 .. Number rotator
 .. Skillbar
 .. Tab
 .. Accordion
 .. Isotope
 .. Prettyphoto
 .. Slick_slider 

 =============== */


jQuery(function($) {

  "use strict";

/*------------------------------------------------------------------------------*/
/* Preloader
/*------------------------------------------------------------------------------*/
   // makes sure the whole site is loaded
    $(window).on("load",function(){
        $(".loader-blob").fadeOut(),$("#preloader").delay(300).fadeOut("slow",function(){$(this).remove()});

    })
  
/*------------------------------------------------------------------------------*/
/* Menu
/*------------------------------------------------------------------------------*/




        var menu = {
        initialize: function() {
            this.Menuhover();
        },

        Menuhover : function(){
            var getNav = $("nav.main-menu"),
                getWindow = $(window).width(),
                getHeight = $(window).height(),
                getIn = getNav.find("ul.menu").data("in"),
                getOut = getNav.find("ul.menu").data("out");
            
            if ( matchMedia( 'only screen and (max-width: 1200px)' ).matches ) {
                                                     
                // Enable click event
                $("nav.main-menu ul.menu").each(function(){
                    
                    // Dropdown Fade Toggle
                    $("a.mega-menu-link", this).on('click', function (e) {
                        e.preventDefault();
                        var t = $(this);
                        t.toggleClass('active').next('ul').toggleClass('active');
                    });   

                    // Megamenu style
                    $(".megamenu-fw", this).each(function(){
                        $(".col-menu", this).each(function(){
                            $(".title", this).off("click");
                            $(".title", this).on("click", function(){
                                $(this).closest(".col-menu").find(".content").stop().toggleClass('active');
                                $(this).closest(".col-menu").toggleClass("active");
                                return false;
                                e.preventDefault();
                                
                            });

                        });
                    });  
                    
                }); 
            }
        },
    };

    
    $('.btn-show-menu-mobile').on('click', function(e){
        $(this).toggleClass('is-active'); 
        $('.menu-mobile').toggleClass('show'); 
        return false;
        e.preventDefault();  
    });


    $('ul li:has(ul)').addClass('has-submenu');
    $('ul li ul').addClass('sub-menu');

    $('ul.dropdown li').hover(function () {
        $(this).addClass('hover');

    }, 
    function () {
        $(this).removeClass('hover');
    });

    var $menu = $('#menu'), $menulink = $('#menu-toggle-form'), $menuTrigger = $('.has-submenu > a');
    $menulink.click(function (e) {

        $menulink.toggleClass('active');
        $menu.toggleClass('active');
    });

    $menuTrigger.click(function (e) {
        e.preventDefault();
        var t = $(this);
        t.toggleClass('active').next('ul').toggleClass('active');
    });

    $('ul li:has(ul)');

     

    // Initialize
    $(document).ready(function(){
        menu.initialize();

    });

    $(window).on('resize', function(){
        menu.initialize();
    });
 
/*------------------------------------------------------------------------------*/
/* Animation on scroll: Number rotator
/*------------------------------------------------------------------------------*/

     $("[data-appear-animation]").each(function () {
    var self = $(this);
    var animation = self.data("appear-animation");
    var delay = (self.data("appear-animation-delay") ? self.data("appear-animation-delay") : 0);

    if ($(window).width() > 300) {
      self.html('0');
      self.waypoint(function (direction) {
        if (!self.hasClass('completed')) {
          var from = self.data('from');
          var to = self.data('to');
          var interval = self.data('interval');
          self.numinate({
            format: '%counter%',
            from: from,
            to: to,
            runningInterval: 2000,
            stepUnit: interval,
            onComplete: function (elem) {
              self.addClass('completed');
            }
          });
        }
      }, { offset: '85%' });
    } else {
      if (animation == 'animateWidth') {
        self.css('width', self.data("width"));
      }
    }
  });
   
/*------------------------------------------------------------------------------*/
/* Skillbar
/*------------------------------------------------------------------------------*/
    
    $('.prt-progress-bar').each(function() {
        $(this).find('.progress-bar').width(0);
    });

    $('.prt-progress-bar').each(function() {

        $(this).find('.progress-bar').animate({
            width: $(this).attr('data-percent')
        }, 2000);
    });


    // Part of the code responsible for loading percentages:

   $('.progress-bar-percent[data-percentage]').each(function () {

        var progress = $(this);
        var percentage = Math.ceil($(this).attr('data-percentage'));

            $({countNum: 0}).animate({countNum: percentage}, {
                duration: 2000,
                easing:'linear',
                step: function() {
                // What todo on every count
                    var pct = '';
                    if(percentage === "0"){
                        pct = Math.floor(this.countNum) + '%';
                    }else{
                        pct = Math.floor(this.countNum+1) + '%';
                    }
                    progress.text(pct);
                }
            });
    });


/*------------------------------------------------------------------------------*/
/* Tab
/*------------------------------------------------------------------------------*/ 

     $(document).ready(function() {

        $('.prt-tabs > .tabs').children('li').on('click', function(e) {  

            var tab = $(this).closest('.prt-tabs > .tabs > .tab'), 

            index = $(this).closest('.prt-tabs > .tabs > li').index();

            $(this).parents('.prt-tabs').children(' .tabs').children('li.active ').removeClass('active'); 

            $(this).addClass('active'); 
            $(this).addClass('active').parents('.prt-tabs').children('.content-tab').find('.content-inner').not('.content-inner:eq(' + index + ')').slideUp();
            $(this).addClass('active').parents('.prt-tabs').children('.content-tab').find('.content-inner:eq(' + index + ')').slideDown();

            e.preventDefault();
        });
    });


     // team-tab

    $('.prt-tabs-team').each(function() {
    $(this).children('.content-tab').children().hide();
    $(this).children('.content-tab').children().first().show();
    $(this).find('.tabs').children('li').on('click', function(e) {  
        var liActive = $(this).index(),
            contentActive = $(this).siblings().removeClass('active').parents('.prt-tabs-team').children('.content-tab').children().eq(liActive);
        contentActive.addClass('active').fadeIn('slow');
        contentActive.siblings().removeClass('active');
        $(this).addClass('active').parents('.prt-tabs-team').children('.content-tab').children().eq(liActive).siblings().hide();
        e.preventDefault();
    });
});


/*------------------------------------------------------------------------------*/
/* Isotope
/*------------------------------------------------------------------------------*/

   
   $(function () {

        if ( $().isotope ) {           
            var $container = $('.isotope-project');
            $container.imagesLoaded(function(){
                $container.isotope({
                    itemSelector: '',
                    transitionDuration: '1s',
                });
            });

            $('.team-filter li').on('click',function() {                           
                var selector = $(this).find("a").attr('data-filter');
                $('.team-filter li').removeClass('active');
                $(this).addClass('active');
                $container.isotope({ filter: selector });
                return false;
            });
        };

   });

    
/*------------------------------------------------------------------------------*/
/* Prettyphoto
/*------------------------------------------------------------------------------*/
    $(function () {

        // Normal link
        jQuery('a[href*=".jpg"], a[href*=".jpeg"], a[href*=".png"], a[href*=".gif"]').each(function(){
            if( jQuery(this).attr('target')!='_blank' && !jQuery(this).hasClass('prettyphoto') ){
                var attr = $(this).attr('rel');
                if (typeof attr !== typeof undefined && attr !== false && attr!='prettyPhoto' ) {
                    jQuery(this).attr('data-rel','prettyPhoto');
                }
            }
        });    
        jQuery('a[data-rel^="prettyPhoto"]').prettyPhoto();
    });
    

    $(window).on('load', function(){

    function gridMasonry(){
        var grid = $(".masonry-grid")
        if( grid.length ){
            
          grid.isotope({
            itemSelector: '.masonry-grid-item',
            percentPosition: true,
            layoutMode: 'masonry',
            masonry: {
              columnWidth: '.grid-sizer',
            },
          });
            
        }
    }
    gridMasonry();
});


   


/*------------------------------------------------------------------------------*/
/* Slick_slider
/*------------------------------------------------------------------------------*/
    $(".hero-slider").slick({
        speed: 1000,
        infinite: true,
        arrows: false,
        dots:false,                   
        autoplay: true,
        slidesToShow: 1,
        slidesToScroll: 1,
    });

});

/*------------------------------------------------------------------------------*/
/* pricing-plan
/*------------------------------------------------------------------------------*/
  jQuery(document).ready(function () {
    setTimeout(function () {
        // Empty for now
    }, 100);

    // Add "active" class to the first column
    jQuery('.prt-pricingbox-style1 .prt-boxes-row-wrapper .prt-box-col-wrapper:first')
        .addClass("active");

    // Use .on() instead of .hover()
    jQuery('.prt-pricingbox-style1 .prt-boxes-row-wrapper')
        .on('mouseenter', '.prt-box-col-wrapper', function () {
            jQuery('.prt-pricingbox-style1 .prt-boxes-row-wrapper .prt-box-col-wrapper').removeClass("active");
            jQuery(this).addClass("active");
        });
});



 
// left
   gsap.set(".animation .fadeleft-anim", { x: -100, opacity: 1 });
    gsap.to(".animation .fadeleft-anim", {
      scrollTrigger: {
        trigger: ".animation .fadeleft-anim",
        start: "top center+=300",
        markers: false
      },
      x: 0,
      opacity: 1,
      ease: "power2.out",
      duration: 1,
      stagger: {
        each: 0.1
      }
    })

// right
   gsap.set(".animation .faderight-anim", { x: 100, opacity: 1 });
    gsap.to(".animation .faderight-anim", {
      scrollTrigger: {
        trigger: ".animation .faderight-anim",
        start: "top center+=300",
        markers: false
      },
      x: 0,
      opacity: 1,
      ease: "power2.out",
      duration: 1,
      stagger: {
        each: 0.1
      }
    })

    // fade-up
   gsap.set(".animation .fadeup-amin", { y: 100, opacity: 1 });
    gsap.to(".animation .fadeup-amin", {
      scrollTrigger: {
        trigger: ".animation .fadeup-amin",
        start: "top center+=300",
        markers: false
      },
      y: 0,
      opacity: 1,
      ease: "power2.out",
      duration: 1,
      stagger: {
        each: 0.1
      }
    })

    // zoomin
    gsap.set(".animation .zoomin-anim", { opacity: 0, scale: 0.5 });

    gsap.to(".animation .zoomin-anim", {
        scrollTrigger: {
          trigger: ".animation ",
          start: "top center+=200",
          markers: false
        },
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: {
          each: 0.1
        }
    })

/*------------------------------------------------------------------------------*/
    /* side-men
    /*------------------------------------------------------------------------------*/

    $(".side-menu-container").each(function(){  
        $(".side-menu > a", this).on("click", function(e){
            e.preventDefault();
            $(".side-overlay").toggleClass("on");
            $("body").toggleClass("on-side");
        });
    });
    $(".side .close-side").on("click", function(e){
        e.preventDefault();
        $(".side-overlay").removeClass("on");
        $("body").removeClass("on-side");
    });  

/*------------------------------------------------------------------------------*/
    /*service-section
    /*------------------------------------------------------------------------------*/
 jQuery(document).ready(function() {
    // Add 'active' class to the first box initially
    jQuery('.sevice-section .prt-boxes-row-wrapper .prt-box-col-wrapper:first')
        .addClass("active");

    // Use `.on()` to handle mouseenter event
    jQuery('.sevice-section .prt-boxes-row-wrapper')
        .on('mouseenter', '.prt-box-col-wrapper', function() {
            jQuery('.sevice-section .prt-boxes-row-wrapper .prt-box-col-wrapper')
                .removeClass("active");
            jQuery(this).addClass("active");
        });
});

/*------------------------------------------------------------------------------*/
/* Slick_slider
/*------------------------------------------------------------------------------*/
    $(".slick_slider").slick({
        speed: 1000,
        infinite: true,
        arrows: true,
        dots: false,                   
        autoplay: false,
        centerMode : false,

        responsive: [{

            breakpoint: 1360,
            settings: {
            slidesToShow: 3,
            slidesToScroll: 3
            }
        },
        {
            breakpoint: 1024,
            settings: {
            slidesToShow: 3,
            slidesToScroll: 3
            }
        },
        {
            breakpoint: 680,
            settings: {
                slidesToShow: 2,
                slidesToScroll: 2
            }
        },
        {
            breakpoint: 575,
            settings: {
                slidesToShow: 1,
                slidesToScroll: 1
            }
        }]
    });


/*------------------------------------------------------------------------------*/
/* Accordion
/*------------------------------------------------------------------------------*/

    var allPanels = $('.accordion > .toggle').children('.toggle-content').hide();

    $('.toggle-title').on('click',function(e) {

        e.preventDefault();
        var $this = $(this);
            $this.parent().parent().find('.toggle .toggle-title a').removeClass('active');

        if ($this.next().hasClass('show')) {

            $this.next().removeClass('show');   
            $this.next().slideUp('easeInExpo');

        } else {
            $this.parent().parent().find('.toggle .toggle-content').removeClass('show');
            $this.parent().parent().find('.toggle .toggle-content').slideUp('easeInExpo');
            $this.next().toggleClass('show');
            $this.next().removeClass('show');
            $this.next().slideToggle('easeInExpo');
           $this.next().parent().children().children().addClass('active');

        }

    });

/*------------------------------------------------------------------------------*/
/* circle-progress
/*------------------------------------------------------------------------------*/

        $('.prt-progress-bar').each(function() {
        $(this).find('.progress-bar').width(0);
    });

    $('.prt-progress-bar').each(function() {

        $(this).find('.progress-bar').animate({
            width: $(this).attr('data-percent')
        }, 2000);
    });


    // Part of the code responsible for loading percentages:

    $('.progress-bar-percent[data-percentage]').each(function () {

        var progress = $(this);
        var percentage = Math.ceil($(this).attr('data-percentage'));

            $({countNum: 0}).animate({countNum: percentage}, {
                duration: 2000,
                easing:'linear',
                step: function() {
                // What todo on every count
                    var pct = '';
                    if(percentage === "0"){
                        pct = Math.floor(this.countNum) + '%';
                    }else{
                        pct = Math.floor(this.countNum+1) + '%';
                    }
                    progress.text(pct);
                }
            });
    });

jQuery(".prt-circle-box").each(function () {

        var circle_box = jQuery(this);
        var fill_val = circle_box.data("fill");
        var emptyFill_val = circle_box.data("emptyfill");
        var thickness_val = circle_box.data("thickness");
        var linecap_val = circle_box.data("linecap")
        var fill_gradient = circle_box.data("gradient");
        var startangle_val = (-Math.PI / 4) * 1.5;
        if (fill_gradient != "") {
            fill_gradient = fill_gradient.split("|");
            fill_val = { gradient: [fill_gradient[0], fill_gradient[1]] };
        }
        if (typeof jQuery.fn.circleProgress == "function") {
            var digit = circle_box.data("digit");
            var before = circle_box.data("before");
            var after = circle_box.data("after");
            var digit = Number(digit);
            var short_digit = digit / 100;
            var size_val = circle_box.data("size");
            jQuery(".prt-circle", circle_box)
                .circleProgress({ value: 0, duration: 8000, size: size_val, startAngle: startangle_val, 
                    thickness: thickness_val, linecap:linecap_val, emptyFill: emptyFill_val, fill: fill_val })
                .on("circle-animation-progress", function (event, progress, stepValue) {
                    
                    circle_box.find(".prt-fid-number").html(before + Math.round(stepValue * 100) + after);
                });
        }
        circle_box.waypoint(
            function (direction) {

                if (!circle_box.hasClass("completed")) {
                    if (typeof jQuery.fn.circleProgress == "function") {
                        jQuery(".prt-circle", circle_box).circleProgress({ value: short_digit });
                    }
                    circle_box.addClass("completed");
                }
            },
            { offset: "90%" }
        );
    });

/*------------------------------------------------------------------------------*/
    /*team-member-section
/*------------------------------------------------------------------------------*/
function tm_pfbox_animation() {
    const tmPfItem = gsap.utils.toArray(".featured-imagebox-team.style1");
    tmPfItem.forEach( (target) => {
        const tm_fimg = target.querySelector('.tm-animation-hover-img');
        const t1 = gsap.timeline();
        t1.to(tm_fimg, {
            opacity: 1,
            duration: 0.4,
            scale: 1,
            ease: "Power2.easeOut"
        })
        target.tmpf_hover = t1.play().reversed(true);
        target.addEventListener("mouseenter", tmpfitem);
        target.addEventListener("mouseleave", tmpfitem);
        target.addEventListener("mousemove", (e) => {
            let xpos = e.offsetX;
            let ypos = e.offsetY;
            const t1 = gsap.timeline();
            t1.to(tm_fimg, {
                x: xpos,
                y: ypos
            });
            stagger: 5000
        }
        );
    }
    );

    function tmpfitem() {
        this.tmpf_hover.reversed(!this.tmpf_hover.reversed());
    }
}

jQuery(window).on("load", function() {
    tm_pfbox_animation();
    gsap.delayedCall(1, () => ScrollTrigger.getAll().forEach( (t) => {
        t.refresh();
    }
    ));
});


window.Drupal = {
    behaviors: {},
    locale: {}
};

          
        
   jQuery(document).ready(function () {
    jQuery('.row').on('mouseenter', '.featured-procedure-style1', function () {
        jQuery('.row .featured-procedure-style1').removeClass("active");
        jQuery(this).addClass("active");
    });
});

    jQuery(".prt-circle-box").each(function () {

        var circle_box = jQuery(this);
        var fill_val = circle_box.data("fill");
        var emptyFill_val = circle_box.data("emptyfill");
        var thickness_val = circle_box.data("thickness");
        var linecap_val = circle_box.data("linecap")
        var fill_gradient = circle_box.data("gradient");
        var startangle_val = (-Math.PI / 4) * 1.5;
        if (fill_gradient != "") {
            fill_gradient = fill_gradient.split("|");
            fill_val = { gradient: [fill_gradient[0], fill_gradient[1]] };
        }
        if (typeof jQuery.fn.circleProgress == "function") {
            var digit = circle_box.data("digit");
            var before = circle_box.data("before");
            var after = circle_box.data("after");
            var digit = Number(digit);
            var short_digit = digit / 100;
            var size_val = circle_box.data("size");
            jQuery(".prt-circle", circle_box)
                .circleProgress({ value: 0, duration: 8000, size: size_val, startAngle: startangle_val, 
                    thickness: thickness_val, linecap:linecap_val, emptyFill: emptyFill_val, fill: fill_val })
                .on("circle-animation-progress", function (event, progress, stepValue) {
                    
                    circle_box.find(".prt-fid-number").html(before + Math.round(stepValue * 100) + after);
                });
        }
        circle_box.waypoint(
            function (direction) {

                if (!circle_box.hasClass("completed")) {
                    if (typeof jQuery.fn.circleProgress == "function") {
                        jQuery(".prt-circle", circle_box).circleProgress({ value: short_digit });
                    }
                    circle_box.addClass("completed");
                }
            },
            { offset: "90%" }
        );
    });
    jQuery(document).ready(function () {
    const $cursor = $("#cursor");
    const $follower = $("#follower");

    // Mouse move tracking
    $(document).on("mousemove", function (e) {
        const x = e.clientX;
        const y = e.clientY;

        $cursor.css({ left: x + "px", top: y + "px" });
        $follower.css({ left: x + "px", top: y + "px" });
    });

    // Add/remove hover effect on links
    $("a, button, .hover-target").hover(
        function () {
            $follower.addClass("active");
        },
        function () {
            $follower.removeClass("active");
        }
    );
});

  document.addEventListener("DOMContentLoaded", () => {
  const tabs = document.querySelectorAll(".tabs .tab");
  const cards = document.querySelectorAll(".team-card");

  // Function to filter cards based on a tab's data-filter value
  function filterCards(filter) {
    if (filter === "all" || filter === "*") {
      cards.forEach(card => {
        card.style.display = "";
      });
    } else {
      cards.forEach(card => {
        if (card.classList.contains(filter)) {
          card.style.display = "";
        } else {
          card.style.display = "none";
        }
      });
    }
  }

  // Add event listeners to each tab
  tabs.forEach(tab => {
    tab.addEventListener("click", e => {
      e.preventDefault();

      const filter = tab.getAttribute("data-filter");

      // Update active tab styling
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      // Filter the cards
      filterCards(filter);
    });
  });

  // ✅ Automatically trigger the first tab on page load
  const firstTab = tabs[0];
  if (firstTab) {
    firstTab.classList.add("active");
    const initialFilter = firstTab.getAttribute("data-filter");
    filterCards(initialFilter);
  }
});

