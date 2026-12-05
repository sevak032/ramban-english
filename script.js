document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.textContent = open ? "✕" : "☰";
    });
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  document.querySelectorAll("#year").forEach(el => el.textContent = new Date().getFullYear());

  const filterButtons = document.querySelectorAll("[data-filter]");
  const courseCards = document.querySelectorAll("[data-category]");
  filterButtons.forEach(button => button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    courseCards.forEach(card => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden-card", !show);
    });
  }));

  const form = document.getElementById("enquiryForm");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const phone = String(data.get("phone") || "").trim();
      const course = String(data.get("course") || "");
      const mode = String(data.get("mode") || "");
      const message = String(data.get("message") || "").trim();
      // Replace this demo number with the coaching centre's WhatsApp number, including country code.
      const whatsappNumber = "91XXXXXXXXXX";
      const text = `Hello SSS Academic Coaching!%0A%0AMy name: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0ACourse: ${encodeURIComponent(course)}%0APreferred mode: ${encodeURIComponent(mode)}%0AMessage: ${encodeURIComponent(message || "I would like to know more about admission.")}`;
      const feedback = document.getElementById("formFeedback");
      if (whatsappNumber.includes("X")) {
        feedback.textContent = "Demo form validated. To enable WhatsApp, replace 91XXXXXXXXXX in assets/script.js with your coaching centre's WhatsApp number.";
        return;
      }
      window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank", "noopener,noreferrer");
      feedback.textContent = "Your WhatsApp enquiry is ready to send.";
    });
  }

  // Frontend-only review system. Reviews persist in this browser using localStorage.
  const reviewForm = document.getElementById("reviewForm");
  const reviewList = document.getElementById("reviewList");
  const reviewStorageKey = "sssAcademicCoachingReviewsV1";

  function readReviews() {
    try {
      const stored = JSON.parse(localStorage.getItem(reviewStorageKey) || "[]");
      return Array.isArray(stored) ? stored : [];
    } catch (error) {
      return [];
    }
  }

  function renderReviews() {
    if (!reviewList) return;
    const reviews = readReviews();
    const count = reviews.length;
    const average = count ? reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / count : 0;
    const averageEl = document.getElementById("averageRating");
    const summaryStars = document.getElementById("summaryStars");
    const countEl = document.getElementById("reviewCount");
    const listCount = document.getElementById("reviewListCount");
    if (averageEl) averageEl.textContent = count ? average.toFixed(1) : "—";
    if (summaryStars) {
      const rounded = Math.round(average);
      summaryStars.textContent = "★".repeat(rounded) + "☆".repeat(5 - rounded);
    }
    if (countEl) countEl.textContent = count === 1 ? "1 student review" : `${count} student reviews`;
    if (listCount) listCount.textContent = `${count} ${count === 1 ? "review" : "reviews"}`;

    if (!count) {
      reviewList.innerHTML = '<div class="review-empty"><span>✎</span><b>Be the first to review SSS!</b><p>Your feedback can help another student take their next step.</p></div>';
      return;
    }

    reviewList.replaceChildren();
    reviews.slice().reverse().forEach(review => {
      const card = document.createElement("article");
      card.className = "review-card";
      const top = document.createElement("div");
      top.className = "review-card-top";
      const person = document.createElement("div");
      person.className = "review-person";
      const avatar = document.createElement("span");
      avatar.className = "review-avatar";
      avatar.textContent = (review.name || "S").trim().charAt(0).toUpperCase();
      const personInfo = document.createElement("div");
      const name = document.createElement("b");
      name.textContent = review.name || "Student";
      const course = document.createElement("small");
      course.textContent = review.course || "Student";
      personInfo.append(name, course);
      person.append(avatar, personInfo);
      const date = document.createElement("small");
      date.className = "review-date";
      date.textContent = review.date || "";
      top.append(person, date);
      const stars = document.createElement("div");
      stars.className = "stars review-card-stars";
      stars.textContent = "★".repeat(Number(review.rating)) + "☆".repeat(5 - Number(review.rating));
      const body = document.createElement("p");
      body.className = "review-text";
      body.textContent = review.text || "";
      card.append(top, stars, body);
      reviewList.append(card);
    });
  }

  if (reviewForm) {
    reviewForm.addEventListener("submit", event => {
      event.preventDefault();
      const formData = new FormData(reviewForm);
      const rating = Number(formData.get("rating"));
      const name = String(formData.get("reviewName") || "").trim();
      const course = String(formData.get("reviewCourse") || "").trim();
      const text = String(formData.get("reviewText") || "").trim();
      const feedback = document.getElementById("reviewFeedback");
      if (!name || !course || !text || rating < 1 || rating > 5) {
        feedback.textContent = "Please complete all fields and choose a star rating.";
        return;
      }
      const reviews = readReviews();
      reviews.push({
        name: name.slice(0, 50),
        course,
        rating,
        text: text.slice(0, 500),
        date: new Date().toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
      });
      try {
        localStorage.setItem(reviewStorageKey, JSON.stringify(reviews));
        reviewForm.reset();
        feedback.textContent = "Thank you! Your review has been added on this browser.";
        renderReviews();
      } catch (error) {
        feedback.textContent = "Your browser could not save this review. Please check browser storage settings.";
      }
    });
  }
  renderReviews();

});