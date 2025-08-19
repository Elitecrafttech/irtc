chrome.storage.local.get("formData", ({ formData }) => {
    if (!formData) return;
  
    const inputs = document.querySelectorAll('input.ui-autocomplete-input[role="searchbox"]');
    if (inputs.length >= 2) {
      const fromInput = inputs[0];
      const toInput = inputs[1];
  
      // Autofill 'From'
      fromInput.focus();
      fromInput.value = formData.from;
      fromInput.setAttribute("value", formData.from);
      fromInput.dispatchEvent(new Event("input", { bubbles: true }));
      fromInput.dispatchEvent(new Event("change", { bubbles: true }));
  
      // Autofill 'To'
      toInput.focus();
      toInput.value = formData.to;
      toInput.setAttribute("value", formData.to);
      toInput.dispatchEvent(new Event("input", { bubbles: true }));
      toInput.dispatchEvent(new Event("change", { bubbles: true }));
  
      console.log("From and To inputs autofilled");
    } else {
      console.log("Could not find From and To inputs");
    }
  
    // For date, find input by placeholder or name attribute (inspect to confirm)
    const dateInput = document.querySelector('input[placeholder="Journey Date(dd-mm-yyyy)*"]');
    if (dateInput) {
      dateInput.focus();
      dateInput.value = formData.date;
      dateInput.setAttribute("value", formData.date);
      dateInput.dispatchEvent(new Event("input", { bubbles: true }));
      dateInput.dispatchEvent(new Event("change", { bubbles: true }));
      console.log("Date input autofilled");
    } else {
      console.log("Date input not found");
    }
  });
  
async function simulateTyping(el, text) {
    el.focus();
    el.value = "";
    for (const char of text) {
      el.value += char;
      el.dispatchEvent(new KeyboardEvent("keydown", { key: char, bubbles: true }));
      el.dispatchEvent(new KeyboardEvent("keypress", { key: char, bubbles: true }));
      el.dispatchEvent(new KeyboardEvent("keyup", { key: char, bubbles: true }));
      el.dispatchEvent(new Event("input", { bubbles: true }));
      await new Promise(r => setTimeout(r, 50));
    }
    el.dispatchEvent(new Event("change", { bubbles: true }));
    el.dispatchEvent(new Event("blur", { bubbles: true }));
  }
  
  // Load data and run autofill
  chrome.storage.local.get("formData", async ({ formData }) => {
    if (!formData) return;
  
    const dateInput = document.querySelector('p-calendar#jDate input.ui-inputtext');
    if (dateInput) {
      await simulateTyping(dateInput, formData.date);
      console.log("Date input autofilled");
    } else {
      console.log("Date input not found");
    }
  });
  