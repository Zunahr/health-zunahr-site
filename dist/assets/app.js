const formatNumber = (value) => new Intl.NumberFormat(
  document.documentElement.lang === "bn" ? "bn-BD" : "en-BD",
  { maximumFractionDigits: 1 },
).format(value);

const patients = document.querySelector("#patients-range");
const missed = document.querySelector("#missed-range");
const fee = document.querySelector("#fee-range");

function updateCalculator() {
  const patientCount = Number(patients.value);
  missed.max = String(patientCount);
  if (Number(missed.value) > patientCount) missed.value = String(patientCount);

  const missedPerMonth = Number(missed.value) * 4.3;
  const visitFee = Number(fee.value);
  document.querySelector("#patients-output").textContent = formatNumber(patientCount);
  document.querySelector("#missed-output").textContent = formatNumber(Number(missed.value));
  document.querySelector("#fee-output").textContent = formatNumber(visitFee);
  document.querySelector("#monthly-calculation").textContent =
    `${formatNumber(missedPerMonth)} × ${formatNumber(visitFee)}`;
  document.querySelector("#monthly-total").textContent = formatNumber(missedPerMonth * visitFee);
}

[patients, missed, fee].forEach((slider) => slider.addEventListener("input", updateCalculator));
updateCalculator();

const modal = document.querySelector("#contact-modal");
const form = document.querySelector("#contact-form");
const errorMessage = document.querySelector("#modal-error");

document.querySelectorAll("[data-open-modal]").forEach((button) => {
  button.addEventListener("click", () => {
    errorMessage.hidden = true;
    modal.showModal();
  });
});
document.querySelector("[data-close-modal]").addEventListener("click", () => modal.close());
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const whatsapp = document.body.dataset.whatsapp;
  if (!/^\d{8,15}$/.test(whatsapp)) {
    errorMessage.hidden = false;
    return;
  }

  const values = new FormData(form);
  const message = [
    `Name: ${values.get("name")}`,
    `Phone or WhatsApp: ${values.get("phone")}`,
    `Specialty: ${values.get("specialty")}`,
    `Biggest headache: ${values.get("headache")}`,
  ].join("\n");
  const url = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;
  const opened = window.open(url, "_blank");
  if (opened) opened.opener = null;
  else window.location.assign(url);
});
