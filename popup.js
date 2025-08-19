document.getElementById("save").onclick = () => {
    const data = {
      from: document.getElementById("from").value,
      to: document.getElementById("to").value,
      date: document.getElementById("date").value,
    //   class: document.getElementById("class").value,
    //   passenger: document.getElementById("passenger").value,
    //   age: document.getElementById("age").value,
    //   gender: document.getElementById("gender").value,
    };
    document.getElementById("clear").onclick = () => {
        chrome.storage.local.remove("formData", () => {
          alert("Saved form data cleared!");
          location.reload(); // optional: reset inputs
        });
      };
      
    chrome.storage.local.set({ formData: data }, () => {
      alert("Details saved!");
    });
  };
  