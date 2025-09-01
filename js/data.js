let allBlogs = [];

async function getAllBlogs() {
  try {
    const res = await fetch(" https://ewl-server.vercel.app/api/v1/blog/all");
    const data = await res.json();
    allBlogs = data.blogs;
  } catch (error) {
    console.log("a error", error);
  }
}

async function createBlogs(title, content, author) {
  try {
    const res = await fetch(
      "https://ewl-server.vercel.app/api/v1/blog/create",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          content: content,
          author: author,
        }),
      }
    );

    const data = await res.json();
    console.log("Response:", data);

    return data;
  } catch (error) {
    console.error("Error:", error);
  }
}

async function deleteBlogs(id) {
  try {
    const res = await fetch(
      " https://ewl-server.vercel.app/api/v1/blog/deleteById",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: id,
        }),
      }
    );

    const data = await res.json();
    console.log("Response:", data);

    return data;
  } catch (error) {
    console.error("Error:", error);
  }
}

async function editBlogs(title, content, id) {
  try {
    const res = await fetch(
      " https://ewl-server.vercel.app/api/v1/blog/updateById",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: id,
          title: title,
          content: content,
        }),
      }
    );

    const data = await res.json();
    console.log("Response:", data);

    return data; 
  } catch (error) {
    console.error("Error:", error);
  }
}
