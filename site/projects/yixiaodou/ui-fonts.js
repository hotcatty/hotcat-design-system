// Typography is resolved per glyph by the shared Google Sans Flex / MiSans stack.
// Keep the refresh API for existing callers; no text mutation or per-field font switching.
(()=>{
 const refresh=()=>document.querySelectorAll('[data-ui-font]').forEach(el=>el.removeAttribute('data-ui-font'));
 window.YxdTypography={refresh};refresh();
})();
