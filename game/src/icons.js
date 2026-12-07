const wrap=body=>`<svg viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg" fill="none" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
export const ICONS={
  key:wrap('<g stroke="#e7c387" stroke-width="3" transform="rotate(-35 22 22)"><circle cx="15" cy="15" r="7"/><circle cx="15" cy="15" r="2" stroke-width="1"/><path d="M15 23V38H22V33H18V29H23"/></g>'),
  chart:wrap('<path d="M6 9L17 6L28 10L38 7V34L28 38L17 34L6 38Z" fill="#91afa0" stroke="#c0c9a1"/><path d="M17 7V34M28 11V37" stroke="#436a66"/><path d="M11 29Q16 17 22 24T33 16" stroke="#3e716c" stroke-dasharray="2 3"/><path d="M23 14L25 19L30 20L25 22L24 27L22 22L18 21L22 19Z" fill="#dfc481" stroke="none"/>'),
  biscuit:wrap('<path d="M10 9Q18 4 29 8L29 13L34 15L33 21L38 24Q36 36 24 38Q7 37 6 24Q4 17 10 9" fill="#c79c5f" stroke="#f0ca8a" stroke-width="2"/><path d="M13 15L14 16M21 12L22 13M11 25L12 26M22 23L23 24M20 32L21 32M31 29L31 30" stroke="#80663f" stroke-width="3"/>'),
  fuse:wrap('<g transform="rotate(33 22 22)"><rect x="15" y="6" width="14" height="32" rx="5" fill="#b7c8ac" stroke="#e4ce93"/><path d="M15 12H29M15 32H29" stroke="#bb8d59" stroke-width="6"/><path d="M20 17L25 22L20 27" stroke="#a67643" stroke-width="2"/></g>'),
  winder:wrap('<path d="M8 11H22V25H33V35" stroke="#d3bb81" stroke-width="5"/><path d="M7 8V16" stroke="#f0d393" stroke-width="6"/><rect x="28" y="31" width="10" height="9" rx="3" fill="#7f9a83" stroke="#bdbe8e"/>'),
};
