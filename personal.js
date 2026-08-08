   function closeOffcanvas() {
      const offcanvasElement = document.getElementById('offcanvasNavbar');
      const bsOffcanvas = bootstrap.Offcanvas.getInstance(offcanvasElement);
      if (bsOffcanvas) {
        bsOffcanvas.hide();
      }
    }

    const roles = [
      "Front-End Developer",
      "Presentation Specialist",
      "Logo Designer"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typedTextSpan = document.getElementById("typed-text");

    function typeEffect() {
      if (!typedTextSpan) return;
      const currentRole = roles[roleIndex];
      
      if (isDeleting) {
        typedTextSpan.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typedTextSpan.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentRole.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
      }

      setTimeout(typeEffect, typeSpeed);
    }

    function createProjectCardHTML(title, imageUrl, linkUrl = "#") {
      const fallbackImage = `https://placehold.co/600x400/131a26/00f2fe?text=${encodeURIComponent(title)}`;
      return `
        <div class="col-md-6 col-lg-4">
          <div class="project-card">
            <div class="project-img-wrapper" style="height: 200px; overflow: hidden; background-color: #1a2332;">
              <img src="${imageUrl}" alt="${title}" class="w-100 h-100" style="object-fit: cover;" onerror="this.onerror=null; this.src='${fallbackImage}';">
            </div>
            <div class="p-3 d-flex align-items-center justify-content-between">
              <h6 class="fw-bold mb-0 text-white">${title}</h6>
              <a href="${linkUrl}" target="_blank" class="btn btn-sm btn-outline-info rounded-circle" style="width:36px; height:36px; display:inline-flex; align-items:center; justify-content:center;" title="View Project">
                <i class="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            </div>
          </div>
        </div>
      `;
    }

 function renderProjects() {
  const frontendProjects = [
    { title: "Eissa Motores", image: "photo/web cover/eissa motores.png", link: "https://mahmoudeissa712.github.io/Eissa-Motores/" },
    { title: "Eissa Laiberary", image: "photo/web cover/eissa laiberary.png", link: "https://mahmoudeissa712.github.io/Eissa-laiberary/" },
    { title: "Eissa Store", image: "photo/web cover/eissa store.png", link: "https://mahmoudeissa712.github.io/M-E-Store/" },
    { title: "Rehletak", image: "photo/web cover/rehletk.png", link: "https://mahmoudeissa712.github.io/travel-bus/" },
    { title: "Safar", image: "photo/web cover/safar.png", link: "https://mahmoudeissa712.github.io/hotel-safer/" },
    { title: "Azkar", image: "photo/web cover/sdka garia.png", link: "https://mahmoudeissa712.github.io/Sdka-Garia/" },
    { title: "Eissa Hospital", image: "photo/web cover/eissa hospital.png", link: "https://mahmoudeissa712.github.io/eissa-hospital/" },
    { title: "Eissa Resturant & Cafe", image: "photo/web cover/eissa resturant.png", link: "https://mahmoudeissa712.github.io/eissa-resturant-cafe/" },
    { title: "Voltix Store", image: "photo/web cover/voltix store.png", link: "https://voltix-ai-store--siramr.replit.app/home.html" }
  ];

  const presentationProjects = [
    { title: "Voltix Presentation", image: "photo/presentation/voltix photo.png", link: "photo/presentation/voltix presentation.mp4" },
    { title: "Courses Presentation", image: "photo/presentation/courses photo.png", link: "photo/presentation/بور بوينت مختصر لمشروع الكورسات.mp4" },
    { title: "Medi Time Presentation", image: "photo/presentation/medi time photo.png", link: "photo/presentation/بوربوينت مختصر لمشروع العيادات.mp4" },
    { title: "E-Commerce", image: "photo/presentation/e commerce photo.png", link: "photo/presentation/برزنتيشن مختصر لمشروع التجاره الالكترونيه.mp4" },
    ];

  const logoProjects = [
    { title: "Black Voltix Logo", image: "photo/logo design/voltix logo 2.jpg", link: "photo/logo design/voltix logo 2.jpg" },
    { title: "White Voltix Logo", image: "photo/logo design/voltix logo 3.jpg", link: "photo/logo design/voltix logo 3.jpg" },
    { title: "Seka Hadid Tanta", image: "photo/logo design/seka hadid tanta logo.png", link: "photo/logo design/seka hadid tanta logo.png" },
    { title: "Mr Bio Logo", image: "photo/logo design/mr bio logo4.png", link: "photo/logo design/mr bio logo4.png" },
    { title: "Personal Logo", image: "photo/logo design/personal logo 4.png", link: "photo/logo design/personal logo 4.png" },
    { title: "El Bagraweia Company Logo", image: "photo/logo design/el bagraweia logo 2.png", link: "photo/logo design/el bagraweia logo 2.png" },
    { title: "El Bagraweia Company Logo", image: "photo/logo design/el bagraweia logo 3.png", link: "photo/logo design/el bagraweia logo 3.png" }

  ];

  const feContainer = document.getElementById("frontend-container");
  const presContainer = document.getElementById("presentation-container");
  const logoContainer = document.getElementById("logo-container");

  if (feContainer) feContainer.innerHTML = frontendProjects.map(p => createProjectCardHTML(p.title, p.image, p.link)).join('');
  if (presContainer) presContainer.innerHTML = presentationProjects.map(p => createProjectCardHTML(p.title, p.image, p.link)).join('');
  if (logoContainer) logoContainer.innerHTML = logoProjects.map(p => createProjectCardHTML(p.title, p.image, p.link)).join('');
}

    document.addEventListener("DOMContentLoaded", () => {
      typeEffect();
      renderProjects();
    });