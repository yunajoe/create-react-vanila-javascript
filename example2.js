// JSX 코드
<div id="root">
  <h1>Hello</h1>
  <p>World</p>
</div>;

//Babel과 같은 컴파일러가 JSX를 React.createElement 호출로 변환한다.
React.createElement("div", { id: "root" }),
  React.createElement("h1", null, "Hello"),
  React.createElement("p", null, "World");

// createElement 를 실행하면은 아래와 같이 가상돔이 만들어진다.
const virtualDom = {
  type: "div",
  props: {
    id: "root",
    children: [
      { type: "h1", props: { children: ["Hello"] } },
      { type: "p", props: { children: ["World"] } },
    ],
  },
};
