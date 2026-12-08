export function SetLetters(name) {
  return /^\p{L}+(?: \p{L}+)*$/u.test(name);
}
export function SetNumbers(quantity) {
  return /^\d+$/.test(quantity);
}

export function SetPrice(price) {
  return /^\d+(\.\d{1,2})?$/.test(price);
}

export function SetUrl(url) {
  return /^https?:\/\/(?:[\w-]+\.)+[\w-]{2,}(?::\d+)?(?:[/?#][^\s]*)?$/i.test(url);
}

const name = document.getElementById("plantName");
const scientificName = document.getElementById("plantScientificName");
const category = document.getElementById("plantCategory");
const exposition = document.getElementById("plantExposure");
const watering = document.getElementById("plantWatering");  




export function plantTextValidator() {
  const msg = document.getElementById("plantFormMsg");

  try {
    msg.textContent = "";

    name.style.outline = "";
    scientificName.style.outline = "";
    category.style.outline = "";
    exposition.style.outline = "";
    watering.style.outline = "";

    if (
      !name.value.trim() ||
      !scientificName.value.trim() ||
      !category.value.trim() ||
      !exposition.value.trim() ||
      !watering.value.trim()
    ) {
      throw new Error("All text fields are required.");
    }

    if (!SetLetters(name.value.trim())) {
      name.style.outline = "solid 1px red";
      throw new Error("Invalid plant name.");
    }

    if (!SetLetters(scientificName.value.trim())) {
      scientificName.style.outline = "solid 1px red";
      throw new Error("Invalid scientific name.");
    }

    if (!SetLetters(category.value.trim())) {
      category.style.outline = "solid 1px red";
      throw new Error("Invalid category.");
    }

    if (!SetLetters(exposition.value.trim())) {
      exposition.style.outline = "solid 1px red";
      throw new Error("Invalid exposition.");
    }

    if (!SetLetters(watering.value.trim())) {
      watering.style.outline = "solid 1px red";
      throw new Error("Invalid watering information.")
    }

    return true;
  } catch (error) {
    msg.textContent = error.message;
    return false;
  }
}

const quantity = document.getElementById("plantQuantity")
const price = document.getElementById("plantPrice")


export function plantNumbersValidator() {
  const msg = document.getElementById("plantFormMsg")

  try {
    msg.textContent = "";

    quantity.style.outline = "";
    price.style.outline = "";

    if (!quantity.value.trim() || !price.value.trim()) {
      throw new Error("Quantity and price are required.")
    }

    if (!SetNumbers(quantity.value)) {
      quantity.style.outline = "solid 1px red";
      throw new Error("Quantity must be a positive whole number or zero.")
    }

    if (!SetPrice(price.value)) {
      price.style.outline = "solid 1px red";
      throw new Error("Price must be a valid number with up to 2 decimals.")
    }

    return true;
  } catch (error) {
    msg.textContent = error.message;
    return false;
  }
}


export function plantImageValidator() {
  const image = document.getElementById('plantImage');
  const msg = document.getElementById('plantFormMsg');

  image.style.outline = '';

  if (image.value.trim() && !SetUrl(image.value.trim())) {
    image.style.outline = 'solid 1px red';
    msg.textContent = 'Please enter a valid image URL.';
    return false;
  }

  return true;
}