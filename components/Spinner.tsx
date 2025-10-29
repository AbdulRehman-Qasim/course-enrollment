export default function Spinner() {
  return (
    <div style={{ display:'inline-block', width:18, height:18, border:'3px solid rgba(255,255,255,0.2)', borderTopColor:'#6c8cff', borderRadius:'50%', animation:'spin 0.8s linear infinite' }} />
  );
}

// global CSS animation keyframes
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `@keyframes spin { from { transform: rotate(0deg);} to { transform: rotate(360deg);} }`;
  document.head.appendChild(style);
}
