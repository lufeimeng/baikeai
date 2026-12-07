"use strict";
const galleryTabs = [...document.querySelectorAll('[role="tab"]')];
const galleryPanels = [...document.querySelectorAll('[role="tabpanel"]')];
function selectQuestion(tab, focus = false) {
  galleryTabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  galleryPanels.forEach(panel => { panel.hidden = panel.id !== tab.getAttribute('aria-controls'); });
  if (focus) tab.focus();
}
galleryTabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectQuestion(tab));
  tab.addEventListener('keydown', event => {
    const targets = {ArrowRight:(index + 1) % galleryTabs.length, ArrowLeft:(index + galleryTabs.length - 1) % galleryTabs.length, Home:0, End:galleryTabs.length - 1};
    if (Object.hasOwn(targets, event.key)) {event.preventDefault();selectQuestion(galleryTabs[targets[event.key]], true);}
  });
});
