test("DOM test", () => {
  document.body.innerHTML = "<h1>Hello</h1>";
  expect(document.querySelector("h1")).toBeInTheDocument();
});
