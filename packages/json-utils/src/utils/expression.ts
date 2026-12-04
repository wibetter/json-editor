import { parse, type Expression } from 'acorn';

type Evaluate = (scope: any) => any;
const cache = new Map<string, Evaluate>();
const invalid = () => '';
const reserved = new Set(['__proto__', 'prototype', 'constructor']);

function field(object: any, key: any) {
  if (typeof key !== 'string' && typeof key !== 'number') throw Error('field');
  if (
    reserved.has(String(key)) ||
    object == null ||
    !Object.prototype.hasOwnProperty.call(object, key)
  )
    throw Error('field');
  const value = object[key];
  if (typeof value === 'function') throw Error('field');
  return value;
}

function primitive(value: any) {
  if (value !== null && typeof value === 'object') throw Error('operand');
  return value;
}

const binary = new Map<string, (a: any, b: any) => any>([
  ['===', (a, b) => a === b],
  ['!==', (a, b) => a !== b],
  ['==', (a, b) => primitive(a) == primitive(b)],
  ['!=', (a, b) => primitive(a) != primitive(b)],
  ['<', (a, b) => primitive(a) < primitive(b)],
  ['<=', (a, b) => primitive(a) <= primitive(b)],
  ['>', (a, b) => primitive(a) > primitive(b)],
  ['>=', (a, b) => primitive(a) >= primitive(b)],
  ['+', (a, b) => primitive(a) + primitive(b)],
  ['-', (a, b) => primitive(a) - primitive(b)],
  ['*', (a, b) => primitive(a) * primitive(b)],
  ['/', (a, b) => primitive(a) / primitive(b)],
  ['%', (a, b) => primitive(a) % primitive(b)],
]);

function compile(node: Expression, depth = 0): Evaluate {
  if (depth > 64) throw Error('depth');
  const child = (n: Expression) => compile(n, depth + 1);
  switch (node.type) {
    case 'Literal':
      if (
        node.value !== null &&
        !['string', 'boolean', 'number'].includes(typeof node.value)
      )
        break;
      return () => node.value;
    case 'Identifier':
      return (scope) =>
        node.name === 'undefined' ? undefined : field(scope, node.name);
    case 'MemberExpression': {
      const base = child(node.object as Expression);
      const property = node.property;
      const key =
        !node.computed && property.type === 'Identifier'
          ? () => property.name
          : child(property as Expression);
      return (scope) => field(base(scope), key(scope));
    }
    case 'UnaryExpression': {
      const arg = child(node.argument);
      if (node.operator === '!') return (scope) => !arg(scope);
      if (node.operator === '-') return (scope) => -primitive(arg(scope));
      if (node.operator === '+') return (scope) => +primitive(arg(scope));
      break;
    }
    case 'BinaryExpression': {
      const op = binary.get(node.operator);
      if (!op) break;
      const left = child(node.left as Expression),
        right = child(node.right);
      return (scope) => op(left(scope), right(scope));
    }
    case 'LogicalExpression': {
      const left = child(node.left),
        right = child(node.right);
      if (node.operator === '&&') return (scope) => left(scope) && right(scope);
      if (node.operator === '||') return (scope) => left(scope) || right(scope);
      if (node.operator === '??') return (scope) => left(scope) ?? right(scope);
      break;
    }
    case 'ConditionalExpression': {
      const condition = child(node.test),
        yes = child(node.consequent),
        no = child(node.alternate);
      return (scope) => (condition(scope) ? yes(scope) : no(scope));
    }
  }
  throw Error('syntax');
}

export function evalExpression(expression: string, data: any) {
  if (!expression) return false;
  if (typeof expression !== 'string' || expression.length > 4096) return '';
  let evaluate = cache.get(expression);
  if (!evaluate) {
    try {
      const program = parse('(' + expression + '\n)', { ecmaVersion: 2020 });
      const statement = program.body[0];
      if (program.body.length !== 1 || statement.type !== 'ExpressionStatement')
        throw Error('expression');
      evaluate = compile(statement.expression);
    } catch {
      evaluate = invalid;
    }
    if (cache.size >= 256) cache.delete(cache.keys().next().value!);
    cache.set(expression, evaluate);
  }
  try {
    return evaluate(data);
  } catch {
    return '';
  }
}
