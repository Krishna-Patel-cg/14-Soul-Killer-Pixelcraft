const form = document.getElementById("signupForm");
const message = document.getElementById("signupMessage");
async function hashPassword(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.className = "message";
  message.textContent = "";
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const type = document.getElementById("accountType").value;
  const password = document.getElementById("password").value;
  const confirm = document.getElementById("confirmPassword").value;
  if (name.length < 2) {
    message.textContent = "Please enter your full name.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    message.textContent = "Please enter a valid email address.";
    return;
  }
  if (password.length < 8) {
    message.textContent = "Your password must contain at least 8 characters.";
    return;
  }
  if (password !== confirm) {
    message.textContent = "The passwords do not match.";
    return;
  }
  if (!document.getElementById("agree").checked) {
    message.textContent = "Please confirm the responsible-use statement.";
    return;
  }
  try {
    const users = JSON.parse(localStorage.getItem("cg_accounts") || "[]");
    if (users.some((user) => user.email === email)) {
      message.textContent =
        "An account with this email already exists on this browser. Try Official Login or use another email.";
      return;
    }
    const passwordHash = await hashPassword(password);
    users.push({
      name,
      email,
      type,
      passwordHash,
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("cg_accounts", JSON.stringify(users));
    localStorage.setItem(
      "cg_current_user",
      JSON.stringify({ name, email, type }),
    );
    message.className = "message success";
    message.textContent =
      "Your account has been created successfully. Opening your dashboard…";
    form.reset();
    setTimeout(() => {
      window.location.href = "../dashboard/dashboard.html";
    }, 1000);
  } catch (error) {
    message.textContent =
      "Account creation could not be completed in this browser. Please try again.";
  }
});
