// this is a tiny little thing to yoink the hash if someone shares
// this page with the hash on.
// it's just a QOL thing so when people open the link it doesn't
// instantly jump to the carousel

if (window.location.hash) {
  window.location.hash = "";
  window.location.reload();
}
