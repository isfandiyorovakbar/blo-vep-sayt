import BlogPost from "./BlogPost.js";

export default class BlogApp {
  constructor(containerId) {
    this.container = document.getElementById(containerId);

    this.apiUrl = "https://jsonplaceholder.typicode.com/posts";
  }

  async fetchPosts() {
    try {
      const response = await fetch(this.apiUrl);
      const posts = await response.json();

      this.container.innerHTML = "";

      posts.slice(0, 8).forEach(post => {
        const blogPost = new BlogPost(post.title, post.body);
        this.container.appendChild(blogPost.render());
      });

    } catch (error) {
      console.error("API xatosi:", error);
      this.container.innerHTML = "<p>Postlarni yuklab bo‘lmadi</p>";
    }
  }
}
