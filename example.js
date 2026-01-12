import { createElement } from "./createElement.js";

// 예시1

// { type: 'h1', props: { children: [{ type: 'TEXT_ELEMENT', props: { nodeValue: 'hello', children: [] } ]  }
createElement("h1", null, "hello");
React.createElement("h1", null, "hello"); // 진짜 react
<h1 id="title">Hello</h1>; // jsx

// 예시 2
createElement("h1", { id: "title" }, "Hello");
React.createElement("h1", { id: "title" }, "Hello");
<h1 id="title">Hello</h1>;

// 예시 3
createElement("h1", { id: "title", className: "heading" }, "Hello");
React.createElement("h1", { id: "title", className: "heading" }, "Hello");
<h1 id="title" className="heading">
  Hello
</h1>;

// 예시4
createElement("button", { onClick: () => alert("clicked") }, "Click me");
React.createElement("button", { onClick: () => alert("clicked") }, "Click me");
<button onClick={() => alert("clicked")}>Click me</button>;

// 예시 5
createElement(
  "button",
  {
    id: "btn",
    className: "primary",
    disabled: false,
    onClick: handleClick,
  },
  "Click me"
);
React.createElement(
  "button",
  {
    id: "btn",
    className: "primary",
    disabled: false,
    onClick: handleClick,
  },
  "Click me"
);

<button id="btn" className="primary" disabled={false} onClick={handleClick}>
  Click me
</button>;
