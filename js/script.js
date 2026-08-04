const menuButton = document.querySelector("#menuButton");
const mobileMenu = document.querySelector("#mobileMenu");

if (menuButton && mobileMenu) {
  menuButton.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuButton.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuButton.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}

document.querySelectorAll(".feeling-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".feeling-button").forEach((item) => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");

    const output = document.querySelector("#feelingOutput");
    const feeling = button.dataset.feeling;

    const messages = {
      okay: "Everything is okay",
      unsure: "Something feels wrong",
      help: "I need help"
    };

    if (output) {
      output.textContent = messages[feeling] || "";
    }
  });
});

document.querySelectorAll(".accordion-heading").forEach((heading) => {
  heading.addEventListener("click", () => {
    const item = heading.closest(".accordion-item");
    const open = item.classList.toggle("open");
    heading.setAttribute("aria-expanded", String(open));
  });
});

document.querySelectorAll(".check-item input").forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    checkbox.closest(".check-item").classList.toggle("done", checkbox.checked);
  });
});

const quiz = document.querySelector("[data-quiz]");
if (quiz) {
  const answers = {};

  quiz.querySelectorAll(".quiz-option").forEach((button) => {
    button.addEventListener("click", () => {
      const question = button.dataset.question;
      answers[question] = button.dataset.value;

      quiz
        .querySelectorAll(`[data-question="${question}"]`)
        .forEach((option) => option.classList.remove("selected"));

      button.classList.add("selected");

      const totalQuestions = quiz.querySelectorAll(".quiz-question").length;
      const answered = Object.keys(answers).length;

      if (answered === totalQuestions) {
        const yesCount = Object.values(answers).filter((value) => value === "yes").length;
        const result = document.querySelector("#quizResult");
        const title = document.querySelector("#quizResultTitle");
        const text = document.querySelector("#quizResultText");

        result.classList.remove("safe", "warning");

        if (yesCount >= 2) {
          title.textContent = "This could be cyberbullying.";
          text.textContent =
            "If something online makes you feel unsafe or upset, talk to a trusted adult. You do not have to handle it alone.";
          result.classList.add("warning");
        } else {
          title.textContent = "This may not be cyberbullying.";
          text.textContent =
            "It may be a misunderstanding, but your feelings still matter. Talk to a trusted adult if you feel worried or uncomfortable.";
          result.classList.add("safe");
        }

        result.classList.add("show");
        result.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });
}


// Accessibility appearance controls
const accessibilityButton = document.querySelector('#accessibilityButton');
const accessibilityPanel = document.querySelector('#accessibilityPanel');
const accessibilityClose = document.querySelector('#accessibilityClose');
const contrastToggle = document.querySelector('#contrastToggle');
const motionToggle = document.querySelector('#motionToggle');
const resetAccessibility = document.querySelector('#resetAccessibility');
const textSizeButtons = document.querySelectorAll('[data-text-size]');

const accessibilitySettings = {
  textSize: localStorage.getItem('safeOnlineTextSize') || 'normal',
  highContrast: localStorage.getItem('safeOnlineContrast') === 'true',
  reduceMotion: localStorage.getItem('safeOnlineMotion') === 'true'
};

function applyAccessibilitySettings() {
  document.documentElement.classList.remove('text-small', 'text-large');
  if (accessibilitySettings.textSize !== 'normal') {
    document.documentElement.classList.add(`text-${accessibilitySettings.textSize}`);
  }
  document.body.classList.toggle('high-contrast', accessibilitySettings.highContrast);
  document.body.classList.toggle('reduce-motion', accessibilitySettings.reduceMotion);
  if (contrastToggle) contrastToggle.checked = accessibilitySettings.highContrast;
  if (motionToggle) motionToggle.checked = accessibilitySettings.reduceMotion;
  textSizeButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.textSize === accessibilitySettings.textSize);
    button.setAttribute('aria-pressed', String(button.dataset.textSize === accessibilitySettings.textSize));
  });
}

function saveAccessibilitySettings() {
  localStorage.setItem('safeOnlineTextSize', accessibilitySettings.textSize);
  localStorage.setItem('safeOnlineContrast', String(accessibilitySettings.highContrast));
  localStorage.setItem('safeOnlineMotion', String(accessibilitySettings.reduceMotion));
  applyAccessibilitySettings();
}

function setAccessibilityPanel(open) {
  if (!accessibilityPanel || !accessibilityButton) return;
  accessibilityPanel.hidden = !open;
  accessibilityButton.setAttribute('aria-expanded', String(open));
  if (open) accessibilityClose?.focus();
}

accessibilityButton?.addEventListener('click', () => setAccessibilityPanel(accessibilityPanel.hidden));
accessibilityClose?.addEventListener('click', () => {
  setAccessibilityPanel(false);
  accessibilityButton?.focus();
});
textSizeButtons.forEach((button) => button.addEventListener('click', () => {
  accessibilitySettings.textSize = button.dataset.textSize;
  saveAccessibilitySettings();
}));
contrastToggle?.addEventListener('change', () => {
  accessibilitySettings.highContrast = contrastToggle.checked;
  saveAccessibilitySettings();
});
motionToggle?.addEventListener('change', () => {
  accessibilitySettings.reduceMotion = motionToggle.checked;
  saveAccessibilitySettings();
});
resetAccessibility?.addEventListener('click', () => {
  accessibilitySettings.textSize = 'normal';
  accessibilitySettings.highContrast = false;
  accessibilitySettings.reduceMotion = false;
  saveAccessibilitySettings();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && accessibilityPanel && !accessibilityPanel.hidden) {
    setAccessibilityPanel(false);
    accessibilityButton?.focus();
  }
});
applyAccessibilitySettings();

// Adult warning-sign conceal and reveal
const revealHeadings = document.querySelectorAll('.reveal-heading');
revealHeadings.forEach((heading) => {
  heading.addEventListener('click', () => {
    const card = heading.closest('.reveal-card');
    const willOpen = !card.classList.contains('open');
    document.querySelectorAll('.reveal-card.open').forEach((openCard) => {
      openCard.classList.remove('open');
      openCard.querySelector('.reveal-heading')?.setAttribute('aria-expanded', 'false');
    });
    card.classList.toggle('open', willOpen);
    heading.setAttribute('aria-expanded', String(willOpen));
  });
});

// Adult information slider
const infoSlider = document.querySelector('[data-info-slider]');
if (infoSlider) {
  const track = infoSlider.querySelector('.slider-track');
  const tabs = [...infoSlider.querySelectorAll('.slider-tab')];
  const panels = [...infoSlider.querySelectorAll('.slider-panel')];
  const currentLabel = infoSlider.querySelector('[data-current-slide]');
  let currentSlide = 0;

  function showSlide(index) {
    currentSlide = (index + panels.length) % panels.length;
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    tabs.forEach((tab, i) => {
      const selected = i === currentSlide;
      tab.classList.toggle('selected', selected);
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel, i) => panel.setAttribute('aria-hidden', String(i !== currentSlide)));
    if (currentLabel) currentLabel.textContent = String(currentSlide + 1);
  }

  tabs.forEach((tab) => tab.addEventListener('click', () => showSlide(Number(tab.dataset.slide))));
  infoSlider.querySelector('[data-slider-prev]')?.addEventListener('click', () => showSlide(currentSlide - 1));
  infoSlider.querySelector('[data-slider-next]')?.addEventListener('click', () => showSlide(currentSlide + 1));
  showSlide(0);
}

// Checklist progress feedback
const checklistBoxes = [...document.querySelectorAll('.check-item input')];
const checklistCount = document.querySelector('#checklistCount');
const checklistProgressBar = document.querySelector('#checklistProgressBar');
const checklistComplete = document.querySelector('#checklistComplete');
const resetChecklist = document.querySelector('#resetChecklist');

function updateChecklistProgress() {
  if (!checklistBoxes.length) return;
  const completed = checklistBoxes.filter((box) => box.checked).length;
  const percent = (completed / checklistBoxes.length) * 100;
  if (checklistCount) checklistCount.textContent = `${completed} of ${checklistBoxes.length} completed`;
  if (checklistProgressBar) checklistProgressBar.style.width = `${percent}%`;
  checklistComplete?.classList.toggle('show', completed === checklistBoxes.length);
}
checklistBoxes.forEach((box) => box.addEventListener('change', updateChecklistProgress));
resetChecklist?.addEventListener('click', () => {
  checklistBoxes.forEach((box) => {
    box.checked = false;
    box.closest('.check-item')?.classList.remove('done');
  });
  updateChecklistProgress();
});
updateChecklistProgress();
