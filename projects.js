const projects = [
  {
    title: "Portofoliu Digital",
    author: "Ana Popescu",
    category: "CV / Portofoliu",
    description: "Website de prezentare personală.",
    image: "https://picsum.photos/500/300?1",
    link: "https://username.github.io/proiect1/"
  },

  {
    title: "Website Educațional",
    author: "Ion Ionescu",
    category: "Educație",
    description: "Platformă pentru învățarea HTML și CSS.",
    image: "https://picsum.photos/500/300?2",
    link: "https://username.github.io/proiect2/"
  },

  {
    title: "Mini Joc Browser",
    author: "Maria Rusu",
    category: "Joc Browser",
    description: "Mini joc realizat în JavaScript.",
    image: "https://picsum.photos/500/300?3",
    link: "https://username.github.io/proiect3/"
  }
];

const grid = document.getElementById("projectsGrid");

projects.forEach(project => {

  grid.innerHTML += `
  
    <div class="project-card">

      <img src="${project.image}" alt="${project.title}">

      <div class="project-content">

        <h3>${project.title}</h3>

        <p>
          <strong>Autor:</strong>
          ${project.author}
        </p>

        <p>
          <strong>Categorie:</strong>
          ${project.category}
        </p>

        <p>${project.description}</p>

        <br>

        <a href="${project.link}" class="btn" target="_blank">
          Deschide website
        </a>

      </div>

    </div>

  `;
});