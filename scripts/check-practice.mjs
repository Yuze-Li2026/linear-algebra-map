import assert from 'node:assert/strict';
const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const mv = (A, x) => A.map(r => dot(r, x));
const transpose = A => A[0].map((_, i) => A.map(r => r[i]));
const minus = (a, b) => a.map((v, i) => v - b[i]);
const near = (a, b) => assert.ok(Math.abs(a-b) <= 1e-10, String(a)+' != '+String(b));
const vector = (a, b) => { assert.equal(a.length, b.length); a.forEach((v, i) => near(v, b[i])); };
{
  const A = [[1,2,3],[2,4,6]];
  vector(mv(A,[2,0,0]), [2,4]);
  vector(mv(A,[-2,1,0]), [0,0]);
  vector(mv(A,[-3,0,1]), [0,0]);
  vector(mv(transpose(A),[-2,1]), [0,0,0]);
  near(dot([-2,1],[1,3]), 1);
}
{
  const A = [[1,0],[1,1],[1,2]];
  const e = minus([1,2,4],mv(A,[5/6,3/2]));
  vector(e,[1/6,-1/3,1/6]);
  vector(mv(transpose(A),e),[0,0]);
}
{
  const A = [[0.8,0.3],[0.2,0.7]];
  vector(mv(A,[0.6,0.4]),[0.6,0.4]);
  vector(mv(A,[1,-1]),[0.5,-0.5]);
  vector(mv(A,mv(A,[1,0])),[0.7,0.3]);
  const B=[[0,1],[1,0]];
  vector(mv(B,[0.5,0.5]),[0.5,0.5]);
  vector(mv(B,[1,0]),[0,1]);
  vector(mv(B,mv(B,[1,0])),[1,0]);
}
{
  const A = [[4,0,0],[0,2,0],[0,0,0]];
  const x = [1,3,0];
  vector(mv([[1/4,0,0],[0,1/2,0],[0,0,0]],[4,6,7]),x);
  const e = minus([4,6,7],mv(A,x));
  vector(e,[0,0,7]);
  vector(mv(transpose(A),e),[0,0,0]);
  near(dot(x,x),10);
  for (const t of [-3,0,2]) {
    vector(mv(A,[1,3,t]),[4,6,0]);
    near(dot([1,3,t],[1,3,t]),10+t*t);
  }
  const residual=A.map((row,i)=>minus(row,[[4,0,0],[0,0,0],[0,0,0]][i]));
  near(Math.sqrt(residual.flat().reduce((s,v)=>s+v*v,0)),2);
  vector(mv(residual,[0,1,0]),[0,2,0]);
}
console.log('PASS: 4 original practice checkpoints (numerical identities).');
