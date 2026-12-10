const COLORS = [
  '#e17076', '#7bc862', '#6ec9cb', '#65aadd', '#ee7aae', 
  '#a695e7', '#faa774', '#e5b95c', '#91cc75', '#5470c6'
];

export function getAvatarColor(name) {
  if (!name) return COLORS[0];
  
  const char = name.trim().charAt(0).toUpperCase();
  const charCode = char.charCodeAt(0);
  const index = charCode % COLORS.length;
  
  return COLORS[index];
}