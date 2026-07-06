const projects = {
    magarbo: {
        title: "Magarbo Events",
        category: "AI-Powered Event Management System",
        description: "A complete catering and event decorations management system with booking, online payment, admin dashboard, AI assistant, and analytics.",
        cover: "MG1.png",
        tags: ["Booking System", "PayMongo", "AI Assistant", "Admin Dashboard", "Analytics"],
        overview: "Magarbo Events is a full-stack business system designed to manage event bookings, packages, payments, clients, reports, and business operations in one platform.",
        tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "PayMongo API", "OpenAI API"],
        features: [
            "User booking flow",
            "Admin dashboard",
            "Package management",
            "Online payment integration",
            "AI virtual assistant",
            "Reports and analytics",
            "Notification system"
        ],
        role: "Full-stack developer responsible for the user interface, admin panel, database structure, booking flow, payment integration, and AI features.",
        gallery: [
            "MG1.png",
            "MG2.png",
            "MG3.png",
            "MG4.png",
            "MG5.png",
            "MG6.png",
            "MG7.png"
        ]
    },

    lolas: {
        title: "Lola's Bistro",
        category: "Restaurant Reservation & Booking System",
        description: "A restaurant system with table reservations, event bookings, AI meal suggestions, SMS notifications, branch admin control, and dashboard management.",
        cover: "LB1.png",
        tags: ["Reservations", "Event Booking", "AI Meal Suggestion", "SMS Notification", "Branch Admin"],
        overview: "Lola's Bistro helps restaurant staff manage reservations, event bookings, branches, menu items, notifications, and customer updates efficiently.",
        tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "OpenAI API", "Semaphore SMS API"],
        features: [
            "Reservation management",
            "Event booking management",
            "AI meal suggestion system",
            "SMS notification for approvals and rejections",
            "Branch-based admin access",
            "Menu management",
            "User profile and booking history"
        ],
        role: "Full-stack developer responsible for designing and developing the user side, admin side, database, AI endpoint, notification system, and SMS integration.",
        gallery: [
            "LB1.png",
            "LB2.png",
            "LB3.png",
            "LB4.png",
            "LB5.png",
            "LB6.png",
            "LB7.png"

        ]
    },

    jayo: {
        title: "Jayo Studio",
        category: "Photography Booking Management System",
        description: "A photography studio booking system with service packages, appointment scheduling, gallery management, payment flow, and admin dashboard.",
        cover: "JY1.png",
        tags: ["Online Booking", "Gallery", "Packages", "Payment Page", "Admin Panel"],
        overview: "Jayo Studio is a booking management system for photography services, allowing users to browse packages, schedule appointments, view galleries, and manage bookings.",
        tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "PayMongo"],
        features: [
            "Service package browsing",
            "Appointment booking",
            "Admin dashboard",
            "Gallery and portfolio management",
            "Payment method selection",
            "Booking history",
            "Responsive design"
        ],
        role: "Full-stack developer responsible for the booking system, package management, gallery flow, payment page, admin dashboard, and responsive UI.",
        gallery: [
            "JY1.png",
            "JY2.png",
            "JY3.png",
            "JY4.png",
            "JY5.png",
            "JY6.png",
            "JY7.png"
        ]
    }
};

const params = new URLSearchParams(window.location.search);
const projectKey = params.get("project") || "magarbo";
const project = projects[projectKey] || projects.magarbo;

document.title = project.title + " | Ronie.Dev";

document.getElementById("projectCategory").textContent = project.category;
document.getElementById("projectTitle").textContent = project.title;
document.getElementById("projectDescription").textContent = project.description;
const projectCover = document.getElementById("projectCover");

projectCover.src = project.cover;

projectCover.onerror = function () {
    this.src = project.gallery[0];
};
document.getElementById("projectOverview").textContent = project.overview;
document.getElementById("projectRole").textContent = project.role;

const tagsContainer = document.getElementById("projectTags");
project.tags.forEach(tag => {
    const span = document.createElement("span");
    span.textContent = tag;
    tagsContainer.appendChild(span);
});

const techList = document.getElementById("projectTech");
project.tech.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    techList.appendChild(li);
});

const featuresList = document.getElementById("projectFeaturesList");
project.features.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    featuresList.appendChild(li);
});

const gallery = document.getElementById("projectGallery");

project.gallery.forEach((image,index)=>{

    const div=document.createElement("div");
    div.className="gallery-item";

    div.innerHTML=`
        <img src="${image}" alt="${project.title}">
        <div class="gallery-view">View</div>
    `;

    div.addEventListener("click",()=>{
        currentIndex=index;
        showImage();
    });

    gallery.appendChild(div);

});

const lightbox = document.createElement("div");
lightbox.className = "lightbox";

lightbox.innerHTML = `
    <span class="lightbox-close">&times;</span>

    <button class="lightbox-prev">
        <i class="fa-solid fa-chevron-left"></i>
    </button>

    <img class="lightbox-img" src="" alt="Preview">

    <button class="lightbox-next">
        <i class="fa-solid fa-chevron-right"></i>
    </button>
`;

document.body.appendChild(lightbox);

const lightboxImg = lightbox.querySelector(".lightbox-img");
const lightboxClose = lightbox.querySelector(".lightbox-close");
const prevBtn = lightbox.querySelector(".lightbox-prev");
const nextBtn = lightbox.querySelector(".lightbox-next");

let currentIndex = 0;

function showImage(){
    lightboxImg.src=project.gallery[currentIndex];
    lightbox.classList.add("show");
}

prevBtn.addEventListener("click",()=>{

    currentIndex--;

    if(currentIndex<0){
        currentIndex=project.gallery.length-1;
    }

    showImage();

});

nextBtn.addEventListener("click",()=>{

    currentIndex++;

    if(currentIndex>=project.gallery.length){
        currentIndex=0;
    }

    showImage();

});

lightboxClose.addEventListener("click",()=>{
    lightbox.classList.remove("show");
});

lightbox.addEventListener("click",e=>{
    if(e.target===lightbox){
        lightbox.classList.remove("show");
    }
});

document.addEventListener("keydown",(e)=>{

    if(!lightbox.classList.contains("show")) return;

    if(e.key==="ArrowRight"){
        nextBtn.click();
    }

    if(e.key==="ArrowLeft"){
        prevBtn.click();
    }

    if(e.key==="Escape"){
        lightbox.classList.remove("show");
    }

});