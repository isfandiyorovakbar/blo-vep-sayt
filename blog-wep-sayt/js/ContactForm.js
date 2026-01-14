export default class ContactForm {
  constructor(formId) {
    this.form = document.getElementById(formId);
    this.button = this.form.querySelector("button");
    this.messageBox = document.getElementById("formMessage");

    //  TOKEN va CHAT_ID
    this.BOT_TOKEN = "8330203952:AAEXJceO0XrlPJeHPsuk8wyiC4lZtCRb7Do";
    this.CHAT_ID = "5809214884";

    this.API_URL = `https://api.telegram.org/bot${this.BOT_TOKEN}/sendMessage`;

    this.form.addEventListener("submit", (e) => this.handleSubmit(e));
  }

  validate(name, email, message) {
    if (name.length < 2) return "Ism juda qisqa";
    if (!email.includes("@")) return "Email noto‘g‘ri";
    if (message.length < 5) return "Xabar juda qisqa";
    return null;
  }

  showMessage(text, type) {
    this.messageBox.textContent = text;
    this.messageBox.className = `form-message ${type}`;
  }

  async handleSubmit(e) {
    e.preventDefault();

    const name = this.form.querySelector("#name").value.trim();
    const email = this.form.querySelector("#email").value.trim();
    const message = this.form.querySelector("#message").value.trim();

    const error = this.validate(name, email, message);
    if (error) {
      this.showMessage(error, "error");
      return;
    }

    this.button.disabled = true;
    this.button.textContent = "Yuborilmoqda...";

    const text = `
📩 Yangi xabar:

👤 Ism: ${name}
📧 Email: ${email}
📝 Xabar:
${message}
    `;

    try {
      const res = await fetch(this.API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          chat_id: this.CHAT_ID,
          text
        })
      });

      if (!res.ok) throw new Error("Telegram xatosi");

      this.showMessage("Xabar Telegramga yuborildi ✅", "success");
      this.form.reset();
    } catch (err) {
      console.error(err);
      this.showMessage("Xatolik yuz berdi ❌", "error");
    } finally {
      this.button.disabled = false;
      this.button.textContent = "Yuborish";
    }
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const screenLoader = document.getElementById("screenLoader");

  if (!form || !screenLoader) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    screenLoader.classList.remove("hidden");

    setTimeout(() => {

      screenLoader.classList.add("hidden");

      form.reset();

      alert("Xabar yuborildi ✅");
    }, 2000); 
  });
});
