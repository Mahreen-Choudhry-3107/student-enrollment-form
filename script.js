const form = document.getElementById("enrollment-form");
const tableBody = document.querySelector("#enrollment-info tbody");
const searchInput = document.getElementById("search");
const darkToggle = document.getElementById("dark-mode-toggle");
const skillsTagsDiv = document.getElementById("skills-tags");
const previewCard = document.getElementById("preview-card");

let enrollments = []; 

function renderTable(data) {
  tableBody.innerHTML = "";
  data.forEach(student => {
    const row = tableBody.insertRow();
    row.classList.add("enrollment-info-row");

    row.insertCell(0).textContent = student.name;
    row.insertCell(1).textContent = student.email;
    row.insertCell(2).textContent = student.website;

    const imgCell = row.insertCell(3);
    const img = document.createElement("img");
    img.src = student.image;
    img.classList.add("enrollment-image");
    imgCell.appendChild(img);

    row.insertCell(4).textContent = student.gender;
    row.insertCell(5).textContent = student.skills.join(", ");
  });
}

function validateForm(name, email, website, image) {
  let valid = true;

  if(name.length < 3){
    document.getElementById("name-error").textContent = "Name min 3 chars";
    valid = false;
  } else document.getElementById("name-error").textContent = "";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!emailRegex.test(email)){
    document.getElementById("email-error").textContent = "Invalid email";
    valid = false;
  } else document.getElementById("email-error").textContent = "";

  if(website && !website.startsWith("http")){
    document.getElementById("website-error").textContent = "URL must start with http";
    valid = false;
  } else document.getElementById("website-error").textContent = "";

  if(image && image.size > 1024*1024){
    document.getElementById("image-error").textContent = "Max 1MB";
    valid = false;
  } else document.getElementById("image-error").textContent = "";

  return valid;
}

function updateSkillsTags() {
  const selected = [...document.querySelectorAll('input[name="skills"]:checked')].map(el => el.value);
  skillsTagsDiv.innerHTML = selected.map(s => `<span class="skill-tag">${s} ×</span>`).join("");
  document.querySelectorAll(".skill-tag").forEach((tag, i) => {
    tag.addEventListener("click", () => {
      document.querySelectorAll('input[name="skills"]:checked')[i].checked = false;
      updateSkillsTags();
    });
  });
}

document.querySelectorAll('input[name="skills"]').forEach(cb => cb.addEventListener("change", updateSkillsTags));

function updatePreview(name, email, website, gender, skills, imgSrc){
  previewCard.classList.remove("hidden");
  document.getElementById("preview-name").textContent = "Name: " + name;
  document.getElementById("preview-email").textContent = "Email: " + email;
  document.getElementById("preview-website").textContent = "Website: " + website;
  document.getElementById("preview-gender").textContent = "Gender: " + gender;
  document.getElementById("preview-skills").textContent = "Skills: " + skills.join(", ");
  document.getElementById("preview-image").src = imgSrc;
}

form.addEventListener("submit", function(e){
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const website = document.getElementById("website").value.trim();
  const imageInput = document.getElementById("image");
  const imageFile = imageInput.files[0];
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const skills = [...document.querySelectorAll('input[name="skills"]:checked')].map(el => el.value);

  if(!validateForm(name,email,website,imageFile)) return;

  const reader = new FileReader();
  reader.onload = function(){
    const imgSrc = reader.result;

    const student = { name, email, website, gender, skills, image: imgSrc };
    enrollments.push(student);

    renderTable(enrollments);
    updatePreview(name,email,website,gender,skills,imgSrc);
    form.reset();
    skillsTagsDiv.innerHTML = "";
  }
  if(imageFile) reader.readAsDataURL(imageFile);
  else reader.onload();
});

document.getElementById("clear-button").addEventListener("click", function(){
  form.reset();
  skillsTagsDiv.innerHTML = "";
  previewCard.classList.add("hidden");
  tableBody.innerHTML = "";
  enrollments = [];
});

searchInput.addEventListener("input", function(){
  const query = searchInput.value.toLowerCase();
  const filtered = enrollments.filter(student =>
    student.name.toLowerCase().includes(query) ||
    student.skills.some(skill => skill.toLowerCase().includes(query))
  );
  renderTable(filtered);
});

darkToggle.addEventListener("change", function(){
  document.body.classList.toggle("dark-mode", darkToggle.checked);
});
