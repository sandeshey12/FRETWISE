const buttons = document.querySelectorAll(".filters button");
const lessons = document.querySelectorAll(".lesson");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        buttons.forEach(b => b.classList.remove("active"));
        button.classList.add("active");

        const filter = button.dataset.filter;
        lessons.forEach(lesson => {
            const show = filter === "all" || lesson.dataset.level === filter;
            lesson.style.display = show ? "flex" : "none";
        });
    });
});