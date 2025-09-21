const description = document.querySelector('.js-comment-container');
const mergeControls = document.querySelector('.merge-pr')

const isPRPage = window.location.pathname.includes('/pull/');

if (isPRPage && description && mergeControls) {
  description.after(mergeControls);
  
  const computedStyle = window.getComputedStyle(mergeControls);
  const border = computedStyle.borderTop;
  const paddingTop = computedStyle.paddingTop;
  
  mergeControls.style.borderTop = 'none';
  mergeControls.style.borderBottom = border;
  mergeControls.style.padding = `${paddingTop} 0`;
  mergeControls.style.margin = '0';
}
