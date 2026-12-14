(() => {
  "use strict";

  const form = document.getElementById("beta-ai");
  const age = form.elements.namedItem("age");
  const consent = form.elements.namedItem("consent");
  const next = form.querySelector("[data-ai-next]");
  const authStep = form.querySelector("[data-ai-auth]");
  const verify = form.querySelector("[data-ai-verify]");
  const send = form.querySelector("[data-ai-send]");
  const status = form.querySelector("[role=status]");
  const result = document.getElementById("tarotResult");
  const tarotForm = document.getElementById("tarotForm");

  // This review build has no network transport or production feature toggle.
  const mock = { remaining: 1, authenticated: false };
  let reading = null;
  let step = "eligibility";

  function eligibility() {
    return age.value === "adult" && consent.checked;
  }

  function activeReading() {
    return reading && reading === LunaTarotUI.getCurrentReading();
  }

  function render() {
    next.disabled = !eligibility() || !activeReading();
    authStep.hidden = step === "eligibility" || !eligibility() || !activeReading();
    verify.disabled = !eligibility() || !activeReading() || mock.authenticated;
    send.disabled = !eligibility() || !activeReading() ||
      step !== "ready" || !mock.authenticated || mock.remaining < 1;
  }

  function reset() {
    age.value = "";
    consent.checked = false;
    consent.disabled = true;
    step = "eligibility";
    mock.authenticated = false;
    status.textContent = "";
    render();
  }

  window.addEventListener("pageshow", reset);
  tarotForm.addEventListener("submit", () => {
    reading = null;
    reset();
  }, { capture: true });
  result.addEventListener("tarot-ready", () => {
    reading = LunaTarotUI.getCurrentReading();
    reset();
  });
  age.addEventListener("change", () => {
    if (age.value !== "adult") consent.checked = false;
    consent.disabled = age.value !== "adult";
  });
  form.addEventListener("change", () => {
    if (!eligibility()) {
      step = "eligibility";
      mock.authenticated = false;
      status.textContent = age.value === "minor" ? "AI鑑定は18歳以上の方が対象です。" : "";
    }
    render();
  });

  next.addEventListener("click", () => {
    if (!eligibility() || !activeReading()) return;
    step = "authentication";
    status.textContent = "認証とCAPTCHAを模擬確認する画面です。実際の認証情報は入力しません。";
    render();
    verify.focus();
  });

  verify.addEventListener("click", () => {
    if (!eligibility() || !activeReading() || step !== "authentication") return;
    mock.authenticated = true;
    step = "ready";
    status.textContent = "模擬ログイン・CAPTCHA確認済み。模擬利用枠 残り" + mock.remaining + "回。";
    render();
    if (!send.disabled) send.focus();
  });

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!eligibility() || !activeReading() || step !== "ready" ||
        !mock.authenticated || mock.remaining < 1) return;
    mock.remaining -= 1;
    status.textContent = "模擬送信を確認しました。相談文とカードは外部へ送信していません。模擬利用枠 残り0回。";
    render();
  });

  reset();
})();

