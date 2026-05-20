const form = document.getElementById("reviewForm");
const message = document.getElementById("message");

form.addEventListener("submit", function(e) {

  e.preventDefault();

  message.innerHTML = `
  
    <div class="card">
      <h3>Evaluare trimisă!</h3>

      <p>
        Mulțumim pentru feedback-ul constructiv.
      </p>
    </div>
  
  `;

  form.reset();

});