function f(t,i){let e=/\bposition (\d+)\b/i.exec(t.message);if(e&&+e[1]<=i.length)return+e[1];let n=/\bline (\d+) column (\d+)/i.exec(t.message);if(n){let s=i.split(`
`),o=+n[1]-1,c=+n[2]-1;if(o>=0&&s[o]!==void 0&&c>=0&&c<=s[o].length)return s.slice(0,o).reduce((l,u)=>l+u.length+1,0)+c}if(/unexpected end of JSON input/i.test(t.message))return i.length}function d(t,i){let e=t.slice(0,i).split(`
`),n=e.length-1,s=e[n].length;return{row:n,column:s,label:"\u7B2C "+(n+1)+" \u884C\uFF0C\u7B2C "+(s+1)+" \u5217"}}export{f as a,d as b};
