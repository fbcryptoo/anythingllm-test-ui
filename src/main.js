
document.querySelector("#app").innerHTML = `
  <h1>AnythingLLM Test UI</h1>
  <button id="test">Test Auth</button>
  <pre id="output"></pre>
`;

document.getElementById("test").onclick = async () => {
  const res = await fetch("/api/anythingllm/v1/auth");
  const data = await res.json();
  document.getElementById("output").textContent = JSON.stringify(data, null, 2);
};
