const nameForm = document.getElementById("name-form");
const nameInput = document.getElementById("visitor-name");
const formError = document.getElementById("form-error");
const resultSection = document.getElementById("result-section");
const cardName = document.getElementById("card-name");
const greetingCard = document.getElementById("greeting-card");
const downloadButton = document.getElementById("download-button");
const whatsappButton = document.getElementById("whatsapp-button");
const anotherButton = document.getElementById("another-button");
const actionStatus = document.getElementById("action-status");

let currentVisitorName = "";

// Create a personalized greeting card when the visitor submits their name.
nameForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const enteredName = nameInput.value.trim();

  if (!enteredName) {
    formError.textContent = "Please enter your name to create your card.";
    nameInput.focus();
    return;
  }

  // Limit unusual whitespace while preserving the visitor's entered name.
  currentVisitorName = enteredName.replace(/\s+/g, " ");
  cardName.textContent = currentVisitorName;
  formError.textContent = "";
  actionStatus.textContent = "";

  resultSection.hidden = false;
  resultSection.scrollIntoView({ behavior: "smooth", block: "start" });
});

// Download only the greeting card element as a PNG image.
downloadButton.addEventListener("click", async () => {
  if (typeof html2canvas === "undefined") {
    actionStatus.textContent = "Card download library did not load. Check your internet connection and refresh.";
    return;
  }

  downloadButton.disabled = true;
  downloadButton.textContent = "Preparing card...";

  try {
    const canvas = await html2canvas(greetingCard, {
      backgroundColor: "#080705",
      scale: 2,
      useCORS: true
    });

    const imageUrl = canvas.toDataURL("image/png");
    const downloadLink = document.createElement("a");
    const safeName = currentVisitorName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "friend";

    downloadLink.href = imageUrl;
    downloadLink.download = `new-year-2027-${safeName}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();

    actionStatus.textContent = "Your personalized greeting card has been downloaded.";
  } catch (error) {
    console.error("Card download failed:", error);
    actionStatus.textContent = "Could not download the card. Please try again.";
  } finally {
    downloadButton.disabled = false;
    downloadButton.innerHTML = 'Download card <span>↓</span>';
  }
});

// Open WhatsApp with the visitor's personalized greeting text.
whatsappButton.addEventListener("click", () => {
  const message =
    `Dear ${currentVisitorName},\n\n` +
    "Wishing you a Very Happy New Year 2027!\n\n" +
    "May this New Year bring you endless happiness, success, good health, new opportunities and beautiful memories.\n\n" +
    "May all your dreams come true!\n\n" +
    "With Best Wishes,\nHappy New Year 2027!";

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

// Let the visitor create another card with a different name.
anotherButton.addEventListener("click", () => {
  resultSection.hidden = true;
  nameInput.value = "";
  currentVisitorName = "";
  actionStatus.textContent = "";
  formError.textContent = "";
  nameInput.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
