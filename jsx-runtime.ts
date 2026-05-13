export type Child =
  | Node
  | string
  | number
  | boolean
  | null
  | undefined
  | Child[];

export type Props = {
  style?: Partial<CSSStyleDeclaration>;
  children?: Child;
  [key: string]: unknown;
};

/**
 * JSX 単一子要素の生成時に呼ばれるエントリポイントです。
 */
export function jsx(type: string | Function, props: Props) {
  return createElement(type, props);
}

/**
 * JSX 複数子要素の生成時に呼ばれるエントリポイントです。
 */
export function jsxs(type: string | Function, props: Props) {
  return createElement(type, props);
}

/**
 * タグ名または関数コンポーネントから DOM 要素を構築します。
 */
function createElement(type: string | Function, props: Props = {}) {
  if (typeof type === 'function') {
    return type(props);
  }

  const el = document.createElement(type);

  for (const [key, value] of Object.entries(props)) {
    if (key === 'children') {
      appendChildren(el, value);
    } else if (key.startsWith('on') && typeof value === 'function') {
      const eventName = key.slice(2).toLowerCase();
      el.addEventListener(eventName, value as EventListener);
    } else if (key === 'style' && typeof value === 'object') {
      Object.assign(el.style, value);
    } else if (key === 'className') {
      el.setAttribute('class', value as string);
    } else if (value != null && value !== false) {
      el.setAttribute(key, String(value));
    }
  }

  return el;
}

/**
 * 子要素を再帰的にたどって親ノードへ追加します。
 */
function appendChildren(parent: Node, children: any) {
  if (Array.isArray(children)) {
    children.forEach((child) => appendChildren(parent, child));
    return;
  }

  if (children == null || children === false || children === true) {
    return;
  }

  if (children instanceof Node) {
    parent.appendChild(children);
    return;
  }

  parent.appendChild(document.createTextNode(String(children)));
}
