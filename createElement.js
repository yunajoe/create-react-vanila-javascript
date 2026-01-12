/**
 *
 * @param {
 * } type // 어떤 엘리먼트인건가
 * @param {*} props // 속성 객체
 * @param  {...any} children // 자식들
 * @returns
 */
function createElement(type, props, ...children) {
  return {
    type,
    props: {
      ...props,
      children: children.map((child) =>
        typeof child === "object" ? child : createTextElement(child)
      ),
    },
  };
}
function createTextElement(text) {
  return {
    type: "TEXT_ELEMENT",
    props: {
      nodeValue: text,
      children: [],
    },
  };
}

export { createElement, createTextElement };
