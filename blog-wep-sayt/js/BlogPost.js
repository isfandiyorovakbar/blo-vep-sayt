export default class BlogPost {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.loader = document.getElementById("screenLoader");

    // MODAL
    this.modal = document.getElementById("postModal");
    this.modalTitle = document.getElementById("modalTitle");
    this.modalBody = document.getElementById("modalBody");
    this.closeModalBtn = document.getElementById("closeModal");

    if (!this.container || !this.modal || !this.closeModalBtn) {
      console.error("❌ Kerakli elementlar topilmadi");
      return;
    }

    this.api = "https://jsonplaceholder.typicode.com/posts";

    this.initModalEvents();
    this.loadPosts();
  }

  /* API  */
  async loadPosts() {
    try {
      this.showLoader(true);

      await this.delay(1200);

      const res = await fetch(this.api);
      if (!res.ok) throw new Error("API xato");

      const posts = await res.json();
      this.renderPosts(posts.slice(0, 8));

    } catch (err) {
      this.container.innerHTML = "<p>Xatolik yuz berdi ❌</p>";
      console.error(err);
    } finally {
      this.showLoader(false);
    }
  }

  renderPosts(posts) {
    this.container.innerHTML = "";

    posts.forEach(post => {
      const card = document.createElement("div");
      card.className = "post-card";

      card.innerHTML = `
        <h3>${post.title}</h3>
        <p>${post.body.slice(0, 120)}...</p>
        <button class="read-more">Batafsil</button>
      `;

      card.querySelector(".read-more").addEventListener("click", () => {
        this.openModal(post);
      });

      this.container.appendChild(card);
    });
  }

  /* MODAL  */
  openModal(post) {
    this.modalTitle.textContent = post.title;
    this.modalBody.textContent = post.body;

    this.modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  closeModal() {
    this.modal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  initModalEvents() {
    this.closeModalBtn.addEventListener("click", () => {
      this.closeModal();
    });

    this.modal.addEventListener("click", (e) => {
      if (e.target === this.modal) {
        this.closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !this.modal.classList.contains("hidden")) {
        this.closeModal();
      }
    });
  }

  /* ===== LOADER ===== */
  showLoader(show) {
    if (!this.loader) return;
    this.loader.classList.toggle("hidden", !show);
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
