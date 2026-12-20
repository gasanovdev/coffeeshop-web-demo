  // React phone input. If the module fails to load, the plain input stays in place.
  try {
    const React = (await import("react")).default;
    const { createRoot } = await import("react-dom/client");
    const PhoneInput = (await import("https://cdn.jsdelivr.net/npm/react-phone-number-input@3.4.12/+esm")).default;
    createRoot(document.getElementById("phone-root")).render(
      React.createElement(PhoneInput, {
        name: "phone",
        defaultCountry: "RU",
        international: true,
        placeholder: "Номер телефона",
        className: "PhoneInput-wrap"
      })
    );
  } catch (e) {
    console.warn("Phone input fallback:", e);
  }
