document.addEventListener('DOMContentLoaded', () => {
  const flipContainer4 = document.querySelector('.flip-container4');
  flipContainer4.addEventListener('click', () => {
    flipContainer4.classList.toggle('flipped');
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const flipContainer3 = document.querySelector('.flip-container3');
  flipContainer3.addEventListener('click', () => {
    flipContainer3.classList.toggle('flipped');
  });
});
document.addEventListener('DOMContentLoaded', () => {
  const flipContainer = document.querySelector('.flip-container');
  flipContainer.addEventListener('click', () => {
    flipContainer.classList.toggle('flipped');
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const flipContainer1 = document.querySelector('.flip-container1');
  flipContainer1.addEventListener('click', () => {
    flipContainer1.classList.toggle('flipped');
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const flipContainer2 = document.querySelector('.flip-container2');
  flipContainer2.addEventListener('click', () => {
    flipContainer2.classList.toggle('flipped');
  });
});


document.addEventListener('DOMContentLoaded', () => {
  const flipContainer3 = document.querySelector('.flip-container3');
  flipContainer3.addEventListener('click', () => {
    flipContainer3.classList.toggle('flipped');
  });
});


const tabs = document.querySelectorAll('[role="tab"]');
const panels = document.querySelectorAll('[role="tabpanel"]');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    // Deselect all tabs
    tabs.forEach((t) => {
      t.setAttribute('aria-selected', 'false');
    });

    // Hide all panels
    panels.forEach((panel) => {
      panel.hidden = true;
    });

    // Select the clicked tab
    tab.setAttribute('aria-selected', 'true');

    // Show the associated panel
    const panelId = tab.getAttribute('aria-controls');
    document.getElementById(panelId).hidden = false;
  });
});
