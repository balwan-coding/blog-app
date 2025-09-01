
const blogCardContainer = document.querySelector(".blogCardContainer");
const formBody = document.querySelector(".form-body");
const form = document.querySelector("#createBlogForm");
const inputs = form.querySelectorAll("input, textarea");
let formData = {};
let editBlogId = null; 

const addFromData = (obj, key, value) => {
  obj[key] = value;
  return obj;
};

const handleInputChange = (event) => {
  const value = event.target.value;
  const name = event.target.name;
  addFromData(formData, name, value);
};

Array.from(inputs).forEach((input) => {
  input.addEventListener("input", handleInputChange);
});

const displayBlogs = async () => {
  blogCardContainer.innerHTML = '<span id="loader" class="loader"></span>';
  await getAllBlogs();
  blogCardContainer.innerHTML = "";
  allBlogs.forEach((blog) => {
    const isoString = `${blog.createdAt}`;
    const [datePart, timePart] = isoString.split("T");
    const time = timePart.replace("Z", "").split(".")[0];

    const div = document.createElement("div");
    div.setAttribute("class", "card");
    div.innerHTML = `
      <h2>${blog.title}</h2>
      <div class="meta">${blog.author} | ${datePart} | ${time}</div>
      <p>${blog.content}</p>
      <div class="actions">
        <button onclick="handleEdit('${blog._id}', '${blog.title}', '${blog.content}', '${blog.author}')" class="edit-btn">Edit</button>
        <button onclick="handleDeleteBlog('${blog._id}')" class="delete-btn">Delete</button>
      </div>
    `;

    blogCardContainer.appendChild(div);
  });
};


const handleDeleteBlog = async (id) => {
  blogCardContainer.innerHTML = '<span id="loader" class="loader"></span>';
  await deleteBlogs(id);
  displayBlogs();
};


const handleEdit = (id, title, content, author) => {
  editBlogId = id;
  formData = { title, content, author };


  form.querySelector("[name='title']").value = title;
  form.querySelector("[name='content']").value = content;
  form.querySelector("[name='author']").value = author;


  form.querySelector("button[type='submit']").textContent = "Update Blog";

  showPage("form");
};


const handleCreateOrUpdateBlogs = async (event) => {
  event.preventDefault();
  blogCardContainer.innerHTML = '<span id="loader" class="loader"></span>';
  const { title, content, author } = formData;

  if (editBlogId) {
   i
    await editBlogs(title, content, editBlogId);
    editBlogId = null;
    form.querySelector("button[type='submit']").textContent = "Create Blog";
  } else {
    await createBlogs(title, content, author);
  }

  form.reset();
  formData = {};
  showPage("blogs");
};


const showPage = (page) => {
  if (page === "blogs") {
    displayBlogs();
    blogCardContainer.classList.remove("hidden");
    formBody.classList.add("hidden");
  } else if (page === "form") {
    formBody.classList.remove("hidden");
    blogCardContainer.classList.add("hidden");
  }
};

form.addEventListener("submit", handleCreateOrUpdateBlogs);

displayBlogs();
