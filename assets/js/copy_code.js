// create element for copy button in code blocks
var codeBlocks = document.querySelectorAll("pre");
codeBlocks.forEach(function (codeBlock) {
  if (
    (codeBlock.querySelector("pre:not(.lineno)") || codeBlock.querySelector("code")) &&
    codeBlock.querySelector("code:not(.language-chartjs)") &&
    codeBlock.querySelector("code:not(.language-diff2html)") &&
    codeBlock.querySelector("code:not(.language-echarts)") &&
    codeBlock.querySelector("code:not(.language-geojson)") &&
    codeBlock.querySelector("code:not(.language-mermaid)") &&
    codeBlock.querySelector("code:not(.language-vega_lite)")
  ) {
    // create copy button
    var copyButton = document.createElement("button");
    copyButton.className = "copy";
    copyButton.type = "button";
    copyButton.ariaLabel = "Copy code to clipboard";
    copyButton.innerText = "Copy";
    copyButton.innerHTML = '<i class="fa-solid fa-clipboard"></i>';

    // get code from code block and copy to clipboard
    copyButton.addEventListener("click", function () {
      // check if code block has line numbers
      // i.e. `kramdown.syntax_highlighter_opts.block.line_numbers` set to true in _config.yml
      // or using `jekyll highlight` liquid tag with `linenos` option
      if (codeBlock.querySelector("pre:not(.lineno)")) {
        // get code from code block ignoring line numbers
        var code = codeBlock.querySelector("pre:not(.lineno)").innerText.trim();
      } else {
        // if (codeBlock.querySelector('code')) {
        // get code from code block when line numbers are not displayed
        var code = codeBlock.querySelector("code").innerText.trim();
      }
      window.navigator.clipboard.writeText(code);
      copyButton.innerText = "Copied";
      copyButton.innerHTML = '<i class="fa-solid fa-clipboard-check"></i>';
      var waitFor = 3000;

      setTimeout(function () {
        copyButton.innerText = "Copy";
        copyButton.innerHTML = '<i class="fa-solid fa-clipboard"></i>';
      }, waitFor);
    });

    // create wrapper div
    var wrapper = document.createElement("div");
    wrapper.className = "code-display-wrapper";

    // add copy button and code block to wrapper div
    const parent = codeBlock.parentElement;
    parent.insertBefore(wrapper, codeBlock);
    wrapper.append(codeBlock);
    wrapper.append(copyButton);
  }
});

// create element for copy button in blockquotes
var blockquotes = document.querySelectorAll("blockquote");
blockquotes.forEach(function (blockquote) {
  if (blockquote.parentElement && !blockquote.parentElement.closest("blockquote") && !blockquote.closest(".code-display-wrapper")) {
    var copyButton = document.createElement("button");
    copyButton.className = "copy";
    copyButton.type = "button";
    copyButton.ariaLabel = "Copy quote to clipboard";
    copyButton.title = "Copy quote";
    copyButton.innerHTML = '<i class="fa-solid fa-clipboard"></i>';

    copyButton.addEventListener("click", function () {
      var text = blockquote.innerText.trim();
      var canonical = document.querySelector('link[rel="canonical"]');
      var sourceUrl = canonical && canonical.href ? canonical.href : window.location.origin + window.location.pathname;
      var sourceTitle = document.title.trim();
      var plainAttribution = sourceTitle ? "\n\n— " + sourceTitle + " (" + sourceUrl + ")" : "\n\n— " + sourceUrl;
      var plainPayload = text + plainAttribution;

      var escapeHtml = function (str) {
        return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
      };
      var htmlLabel = escapeHtml(sourceTitle || sourceUrl);
      var htmlPayload =
        "<blockquote>" + blockquote.innerHTML.trim() + '</blockquote><p>— <a href="' + escapeHtml(sourceUrl) + '">' + htmlLabel + "</a></p>";

      var copyPromise;
      if (window.ClipboardItem && window.navigator.clipboard && window.navigator.clipboard.write) {
        copyPromise = window.navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": new Blob([plainPayload], { type: "text/plain" }),
            "text/html": new Blob([htmlPayload], { type: "text/html" }),
          }),
        ]);
      } else {
        copyPromise = window.navigator.clipboard.writeText(plainPayload);
      }

      Promise.resolve(copyPromise).catch(function () {
        return window.navigator.clipboard.writeText(plainPayload);
      });

      copyButton.innerHTML = '<i class="fa-solid fa-clipboard-check"></i>';
      var waitFor = 3000;

      setTimeout(function () {
        copyButton.innerHTML = '<i class="fa-solid fa-clipboard"></i>';
      }, waitFor);
    });

    var wrapper = document.createElement("div");
    wrapper.className = "code-display-wrapper";

    const parent = blockquote.parentElement;
    parent.insertBefore(wrapper, blockquote);
    wrapper.append(blockquote);
    wrapper.append(copyButton);
  }
});
