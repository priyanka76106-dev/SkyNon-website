
  // ----------- Highlight Active Navbar Link ----------- 
window.addEventListener('DOMContentLoaded', () => {
    const currentPath = window.location.pathname.split("/").pop(); 
    const navLinks = document.querySelectorAll(".header ul li a");

    navLinks.forEach(link => {
        let linkPath = link.getAttribute("href");
        
        // If current page is root, treat it as index.html
        const page = currentPath === "" ? "index.html" : currentPath;

        if(linkPath === page){
            link.classList.add("active");
        }
    });
});

document.getElementById("year").textContent = new Date().getFullYear();
