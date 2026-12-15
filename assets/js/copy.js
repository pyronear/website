// Get involved: copy the ready-to-send message of "Spread the word" (the button stays hidden without a clipboard).
// If the browser refuses, the message is selected instead, ready for a manual copy.
document.querySelectorAll(".way__copy").forEach(function (button) {
  if (!navigator.clipboard) return;
  var quote = button.previousElementSibling;
  button.hidden = false;
  button.addEventListener("click", function () {
    navigator.clipboard.writeText(quote.textContent.trim()).then(function () {
      button.textContent = button.dataset.done;
    }, function () {
      var range = document.createRange();
      range.selectNodeContents(quote);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
    });
  });
});
