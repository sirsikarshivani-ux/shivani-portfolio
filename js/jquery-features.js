/* ==========================================================================
   jquery-features.js - jQuery Interactive Features
   Handles:
   1. Responsive mobile navigation menu toggle
   2. Smooth scrolling for internal anchor links
   3. Scroll-to-top button show/hide and animated scroll
   4. Collapsible project detail cards on the Resume page
   5. Subtle interactive skill tag highlight on click
   ========================================================================== */

$(document).ready(function () {
  /* 1. Responsive Navigation Menu Toggle
     ------------------------------------------------------------------------ */
  const $navToggle = $("#navToggle");
  const $navLinks = $("#navLinks");

  $navToggle.on("click", function () {
    $navLinks.slideToggle(200, function () {
      // Keep flex/inline styles clean when resizing back to desktop
      if ($(window).width() > 720) {
        $navLinks.css("display", "");
      }
    });

    const isExpanded = $navToggle.attr("aria-expanded") === "true";
    $navToggle.attr("aria-expanded", String(!isExpanded));
  });

  // Close mobile menu when a navigation link is clicked
  $navLinks.find("a").on("click", function () {
    if ($(window).width() <= 720) {
      $navLinks.slideUp(180);
      $navToggle.attr("aria-expanded", "false");
    }
  });

  // Reset inline display property if window is resized to desktop width
  $(window).on("resize", function () {
    if ($(window).width() > 720) {
      $navLinks.css("display", "");
      $navToggle.attr("aria-expanded", "false");
    }
  });

  /* 2. Smooth Scrolling for In-Page Anchor Links
     ------------------------------------------------------------------------ */
  $('a[href^="#"]').on("click", function (event) {
    const targetId = $(this).attr("href");
    if (targetId && targetId.length > 1) {
      const $targetElement = $(targetId);
      if ($targetElement.length) {
        event.preventDefault();
        // Offset by 85px so the sticky header does not cover the section title
        $("html, body").animate(
          {
            scrollTop: $targetElement.offset().top - 85,
          },
          450
        );
      }
    }
  });

  /* 3. Scroll-to-Top Button
     ------------------------------------------------------------------------ */
  const $scrollTopBtn = $("#scrollTopBtn");
  let isScrollBtnVisible = false;

  $(window).on("scroll", function () {
    const shouldShow = $(this).scrollTop() > 240;
    if (shouldShow && !isScrollBtnVisible) {
      isScrollBtnVisible = true;
      $scrollTopBtn.stop(true, true).fadeIn(200).css("display", "flex");
    } else if (!shouldShow && isScrollBtnVisible) {
      isScrollBtnVisible = false;
      $scrollTopBtn.stop(true, true).fadeOut(200);
    }
  });

  $scrollTopBtn.on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 450);
  });

  /* 4. Interactive Project Details Toggle (resume.html)
     ------------------------------------------------------------------------ */
  $(".project-toggle-btn").on("click", function () {
    const $button = $(this);
    const $detailsList = $button.closest(".project-card").find(".project-points");
    const isExpanded = $button.attr("aria-expanded") === "true";

    $detailsList.slideToggle(220);
    $button.attr("aria-expanded", String(!isExpanded));
    $button.text(isExpanded ? "Show Details" : "Hide Details");
  });

  /* 5. Interactive Skill Tag Highlight
     ------------------------------------------------------------------------ */
  $(".tag").on("click", function () {
    const $clickedTag = $(this);
    $clickedTag.css("background-color", "#c7d2fe");
    setTimeout(function () {
      $clickedTag.css("background-color", "");
    }, 350);
  });
});
