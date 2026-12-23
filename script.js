(() => {
  const PRINT_TITLE = "Resume_AdityaChandra";
  const originalTitle = document.title;
  const printButton = document.getElementById("print-button");

  // Chromium uses document.title as the default filename for "Save as PDF".
  const setPrintTitle = () => { document.title = PRINT_TITLE; };
  const restoreTitle = () => { document.title = originalTitle; };

  printButton.addEventListener("click", () => {
    setPrintTitle();
    window.print();
  });

  // Covers Ctrl+P / Cmd+P as well as the floating button.
  window.addEventListener("beforeprint", setPrintTitle);
  window.addEventListener("afterprint", restoreTitle);

  const printMedia = window.matchMedia("print");
  if (printMedia.addEventListener) {
    printMedia.addEventListener("change", (event) => {
      if (!event.matches) restoreTitle();
    });
  }
})();
