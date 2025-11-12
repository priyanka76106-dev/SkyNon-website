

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
document.getElementById("contactForm").addEventListener("submit", function(e) {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email || !message) {
        alert("Please fill in all fields before submitting.");
        return;
      }

      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
      if (!email.match(emailPattern)) {
        alert("Please enter a valid email address.");
        return;
      }

      alert("Thank you for contacting us! We’ll get back to you soon.");
      document.getElementById("contactForm").reset();
    });