/** Syntax tree for the C++ subset. `start`/`end` are source offsets used for narration. */

export type BaseType =
  | 'int' | 'll' | 'uint' | 'ull' | 'short' | 'double' | 'float' | 'char' | 'bool'
  | 'string' | 'void' | 'auto' | 'vector'
  /** pair<A, B> and user structs (a pair is a struct named "pair" with fields first/second) */
  | 'struct'
  /** an iterator such as v.begin() */
  | 'iter'
  /** a lambda, a function name, or greater<int>() */
  | 'func'
  /** map<K, V> / unordered_map<K, V> (key in `key`, mapped type in `elem`) */
  | 'map'
  /** set<T> / unordered_set<T> (element type in `elem`) */
  | 'set'
  /** stringstream / istringstream / ostringstream */
  | 'sstream';

export interface FieldDecl {
  name: string;
  type: TypeSpec;
  /** default member initializer: int qty = 0; */
  init: Expr | null;
}

export interface TypeSpec {
  base: BaseType;
  /** element type for vector<T> / set<T>, mapped type for map<K, V> */
  elem?: TypeSpec;
  /** key type for map<K, V> */
  key?: TypeSpec;
  /** map / set: true for the sorted kind, false for unordered_* */
  ordered?: boolean;
  /** struct name ("pair" for pair<A, B>) */
  name?: string;
  /** struct members, in declaration order */
  fields?: FieldDecl[];
  isConst?: boolean;
  isRef?: boolean;
}

interface NodeBase {
  line: number;
  start: number;
  end: number;
}

export type Expr =
  | (NodeBase & { type: 'Num'; value: number; isFloat: boolean; isLong: boolean })
  | (NodeBase & { type: 'Str'; value: string })
  | (NodeBase & { type: 'Char'; value: string })
  | (NodeBase & { type: 'Bool'; value: boolean })
  | (NodeBase & { type: 'Ident'; name: string })
  | (NodeBase & { type: 'Binary'; op: string; left: Expr; right: Expr })
  | (NodeBase & { type: 'Assign'; op: string; target: Expr; value: Expr })
  | (NodeBase & { type: 'Unary'; op: string; arg: Expr })
  | (NodeBase & { type: 'Update'; op: '++' | '--'; prefix: boolean; arg: Expr })
  | (NodeBase & { type: 'Ternary'; test: Expr; then: Expr; else: Expr })
  | (NodeBase & { type: 'Call'; callee: string; args: Expr[] })
  | (NodeBase & { type: 'Method'; obj: Expr; name: string; args: Expr[] })
  | (NodeBase & { type: 'Member'; obj: Expr; name: string })
  | (NodeBase & { type: 'Lambda'; fn: FuncDecl; capture: Capture })
  | (NodeBase & { type: 'Functor'; name: 'greater' | 'less' })
  | (NodeBase & { type: 'Index'; obj: Expr; index: Expr })
  | (NodeBase & { type: 'Cast'; to: TypeSpec; arg: Expr })
  /** a nameless value built from a type: vector<int>(n, 0), vector<string>(), Point{1, 2} */
  | (NodeBase & { type: 'Construct'; to: TypeSpec; args: Expr[]; braces: boolean })
  | (NodeBase & { type: 'Sizeof'; of: TypeSpec | null; arg: Expr | null })
  | (NodeBase & { type: 'InitList'; items: Expr[] })
  | (NodeBase & { type: 'Seq'; items: Expr[] });

export interface Declarator {
  name: string;
  dims: (Expr | null)[];
  init: Expr | null;
  /** constructor-style args: vector<int> v(5, 0) */
  ctorArgs: Expr[] | null;
  /** structured binding: auto [a, b] = p; */
  bind?: string[];
  line: number;
  start: number;
  end: number;
}

export type Stmt =
  | (NodeBase & { type: 'Block'; body: Stmt[] })
  | (NodeBase & { type: 'Decl'; varType: TypeSpec; decls: Declarator[] })
  | (NodeBase & { type: 'ExprStmt'; expr: Expr })
  | (NodeBase & { type: 'If'; test: Expr; then: Stmt; else: Stmt | null; elseLine: number })
  | (NodeBase & { type: 'For'; init: Stmt | null; test: Expr | null; update: Expr | null; body: Stmt; id: number })
  | (NodeBase & { type: 'ForRange'; varType: TypeSpec; name: string; bind?: string[]; range: Expr; body: Stmt; id: number })
  | (NodeBase & { type: 'While'; test: Expr; body: Stmt; id: number })
  | (NodeBase & { type: 'DoWhile'; test: Expr; body: Stmt; id: number; testLine: number })
  | (NodeBase & { type: 'Switch'; disc: Expr; body: Stmt[]; labels: SwitchLabel[] })
  | (NodeBase & { type: 'Break' })
  | (NodeBase & { type: 'Continue' })
  | (NodeBase & { type: 'Return'; value: Expr | null })
  | (NodeBase & { type: 'Empty' });

export interface SwitchLabel {
  /** null = default */
  test: Expr | null;
  /** index into the switch body where this label points */
  index: number;
  line: number;
}

export interface Param {
  type: TypeSpec;
  name: string;
  isArray: boolean;
  /** default argument: int power(int b, int e = 2) */
  def: Expr | null;
}

export interface FuncDecl {
  name: string;
  ret: TypeSpec;
  params: Param[];
  body: Stmt & { type: 'Block' };
  line: number;
}

/** what a lambda captures: [] / [&] / [=] / [&x, y] */
export interface Capture {
  all: 'ref' | 'val' | null;
  names: { name: string; byRef: boolean }[];
}

export interface Program {
  functions: Map<string, FuncDecl>;
  globals: (Stmt & { type: 'Decl' })[];
  src: string;
}
