const reveal = document.querySelectorAll("[data-reveal]");

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("active");
    }
  });
},{ threshold:0.15 });

reveal.forEach(el => observer.observe(el));


[data-reveal] {
  opacity:0;
  transform:translateY(30px);
  transition:0.6s ease;
}
[data-reveal].active {
  opacity:1;
  transform:none;
}
