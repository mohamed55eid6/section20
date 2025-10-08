 function extractEmails() {
      const text = document.getElementById("emailInput").value;
      const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
      const emails = text.match(emailRegex) || [];
      const domains = {};
      const invalid = [];

      text.split(/\s+/).forEach(word => {
        if (word.includes("@") && !emailRegex.test(word)) {
          invalid.push(word);
        }
      });

      emails.forEach(email => {
        const domain = email.split("@")[1];
        domains[domain] = (domains[domain] || 0) + 1;
      });

      let output = "✅ Valid Emails Grouped by Domain:\n";
      for (let domain in domains) {
        output += `- ${domain}: ${domains[domain]} emails\n`;
      }

      if (invalid.length) {
        output += "\n❌ Invalid Emails:\n" + invalid.join("\n");
      }

      document.getElementById("output").textContent = output;
    }