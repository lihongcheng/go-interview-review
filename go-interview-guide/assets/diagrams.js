(function () {
  if (!window.mermaid) return;
  window.mermaid.initialize({
    startOnLoad: true,
    securityLevel: 'strict',
    theme: 'base',
    themeVariables: {
      primaryColor: '#FFFFFF',
      primaryTextColor: '#16242B',
      primaryBorderColor: '#D5DEE2',
      lineColor: '#8FA3AC',
      secondaryColor: '#F6F9FA',
      tertiaryColor: '#FFFFFF',
      fontFamily: 'PingFang SC, Microsoft YaHei, Noto Sans CJK SC, sans-serif',
      fontSize: '14px'
    },
    flowchart: { curve: 'basis', padding: 16, useMaxWidth: true },
    sequence: { mirrorActors: false, useMaxWidth: true }
  });
})();