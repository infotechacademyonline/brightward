/**
 * Applies the saved theme before the first paint.
 *
 * Without this the page renders in the system theme and then snaps to the
 * saved one, which is both ugly and a layout-stability risk. It has to be
 * inline and blocking for that reason. It only ever writes one attribute, and
 * reads one key, so a thrown exception (private mode, blocked storage) is
 * swallowed and the system preference wins.
 */
const script = `
(function(){try{
  var t=localStorage.getItem('bw-theme');
  if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);
}catch(e){}})();
`;

export function ThemeScript() {
  return (
    <script
      // The string is a literal defined above, never user input.
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
