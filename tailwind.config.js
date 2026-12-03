module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: { extend: {
    colors: {
      night: '#111217',   // obsidian black
      navy: '#1a1c23',
      panel: '#23262e',
      ink: '#111217',
      ice: '#DFE5EB',     // ice grey
      red: '#E10F1B',     // racing red (fills, white text on top)
      redhi: '#FF4D4F',   // racing red for text on dark backgrounds
      reddk: '#B80F17',   // racing red for text on light backgrounds
    },
    fontFamily: { display: ['var(--font-display)', 'system-ui', 'sans-serif'], body: ['var(--font-body)', 'system-ui', 'sans-serif'] },
  } },
  plugins: [],
};
