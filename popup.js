document.getElementById('applyStyles').addEventListener('click', () => {
    const backgroundColor = document.getElementById('backgroundColor').value;
    const textColor = document.getElementById('textColor').value;
    const textContent = document.getElementById('textContent').value;
  
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: 'updateButtonStyle',
        styles: {
          backgroundColor,
          color: textColor,
          textContent
        }
      });
    });
  });