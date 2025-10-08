  const password = document.getElementById("password");
    const strengthText = document.getElementById("strengthText");

    password.addEventListener("input", () => {
      const val = password.value;
      const len = val.length >= 8;
      const upper = /[A-Z]/.test(val);
      const lower = /[a-z]/.test(val);
      const num = /[0-9]/.test(val);
      const special = /[^A-Za-z0-9]/.test(val);

      updateCriteria("len", len);
      updateCriteria("upper", upper);
      updateCriteria("lower", lower);
      updateCriteria("num", num);
      updateCriteria("special", special);

      const met = [len, upper, lower, num, special].filter(Boolean).length;
      let strength = "Weak";

      if (met === 3) strength = "Fair";
      if (met === 4) strength = "Good";
      if (met === 5 && val.length >= 12) strength = "Strong";

      strengthText.textContent = `Strength: ${strength}`;
    });

    function updateCriteria(id, condition) {
      const el = document.getElementById(id);
      el.textContent = `${condition ? "✅" : "❌"} ${el.textContent.slice(2)}`;
      el.className = condition ? "valid" : "invalid";
    }