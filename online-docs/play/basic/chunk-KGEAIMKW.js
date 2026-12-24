import{a as p}from"./chunk-BTWWAC7Q.js";var x=p((v,_)=>{ace.define("ace/mode/json_highlight_rules",["require","exports","module","ace/lib/oop","ace/mode/text_highlight_rules"],function(i,g,f){"use strict";var h=i("../lib/oop"),u=i("./text_highlight_rules").TextHighlightRules,l=function(){this.$rules={start:[{token:"variable",regex:'["](?:(?:\\\\.)|(?:[^"\\\\]))*?["]\\s*(?=:)'},{token:"string",regex:'"',next:"string"},{token:"constant.numeric",regex:"0[xX][0-9a-fA-F]+\\b"},{token:"constant.numeric",regex:"[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?\\b"},{token:"constant.language.boolean",regex:"(?:true|false)\\b"},{token:"text",regex:"['](?:(?:\\\\.)|(?:[^'\\\\]))*?[']"},{token:"comment",regex:"\\/\\/.*$"},{token:"comment.start",regex:"\\/\\*",next:"comment"},{token:"paren.lparen",regex:"[[({]"},{token:"paren.rparen",regex:"[\\])}]"},{token:"punctuation.operator",regex:/[,]/},{token:"text",regex:"\\s+"}],string:[{token:"constant.language.escape",regex:/\\(?:x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|["\\\/bfnrt])/},{token:"string",regex:'"|$',next:"start"},{defaultToken:"string"}],comment:[{token:"comment.end",regex:"\\*\\/",next:"start"},{defaultToken:"comment"}]}};h.inherits(l,u),g.JsonHighlightRules=l});ace.define("ace/mode/matching_brace_outdent",["require","exports","module","ace/range"],function(i,g,f){"use strict";var h=i("../range").Range,u=function(){};(function(){this.checkOutdent=function(l,d){return/^\s+$/.test(l)?/^\s*\}/.test(d):!1},this.autoOutdent=function(l,d){var e=l.getLine(d),a=e.match(/^(\s*\})/);if(!a)return 0;var t=a[1].length,r=l.findMatchingBracket({row:d,column:t});if(!r||r.row==d)return 0;var n=this.$getIndent(l.getLine(r.row));l.replace(new h(d,0,d,t-1),n)},this.$getIndent=function(l){return l.match(/^\s*/)[0]}}).call(u.prototype),g.MatchingBraceOutdent=u});ace.define("ace/mode/folding/cstyle",["require","exports","module","ace/lib/oop","ace/range","ace/mode/folding/fold_mode"],function(i,g,f){"use strict";var h=i("../../lib/oop"),u=i("../../range").Range,l=i("./fold_mode").FoldMode,d=g.FoldMode=function(e){e&&(this.foldingStartMarker=new RegExp(this.foldingStartMarker.source.replace(/\|[^|]*?$/,"|"+e.start)),this.foldingStopMarker=new RegExp(this.foldingStopMarker.source.replace(/\|[^|]*?$/,"|"+e.end)))};h.inherits(d,l),function(){this.foldingStartMarker=/([\{\[\(])[^\}\]\)]*$|^\s*(\/\*)/,this.foldingStopMarker=/^[^\[\{\(]*([\}\]\)])|^[\s\*]*(\*\/)/,this.singleLineBlockCommentRe=/^\s*(\/\*).*\*\/\s*$/,this.tripleStarBlockCommentRe=/^\s*(\/\*\*\*).*\*\/\s*$/,this.startRegionRe=/^\s*(\/\*|\/\/)#?region\b/,this._getFoldWidgetBase=this.getFoldWidget,this.getFoldWidget=function(e,a,t){var r=e.getLine(t);if(this.singleLineBlockCommentRe.test(r)&&!this.startRegionRe.test(r)&&!this.tripleStarBlockCommentRe.test(r))return"";var n=this._getFoldWidgetBase(e,a,t);return!n&&this.startRegionRe.test(r)?"start":n},this.getFoldWidgetRange=function(e,a,t,r){var n=e.getLine(t);if(this.startRegionRe.test(n))return this.getCommentRegionBlock(e,n,t);var o=n.match(this.foldingStartMarker);if(o){var c=o.index;if(o[1])return this.openingBracketBlock(e,o[1],t,c);var s=e.getCommentFoldRange(t,c+o[0].length,1);return s&&!s.isMultiLine()&&(r?s=this.getSectionRange(e,t):a!="all"&&(s=null)),s}if(a!=="markbegin"){var o=n.match(this.foldingStopMarker);if(o){var c=o.index+o[0].length;return o[1]?this.closingBracketBlock(e,o[1],t,c):e.getCommentFoldRange(t,c,-1)}}},this.getSectionRange=function(e,a){var t=e.getLine(a),r=t.search(/\S/),n=a,c=t.length;a=a+1;for(var s=a,o=e.getLength();++a<o;){t=e.getLine(a);var A=t.search(/\S/);if(A!==-1){if(r>A)break;var m=this.getFoldWidgetRange(e,"all",a);if(m){if(m.start.row<=n)break;if(m.isMultiLine())a=m.end.row;else if(r==A)break}s=a}}return new u(n,c,s,e.getLine(s).length)},this.getCommentRegionBlock=function(e,a,t){for(var r=a.search(/\s*$/),n=e.getLength(),c=t,s=/^\s*(?:\/\*|\/\/|--)#?(end)?region\b/,o=1;++t<n;){a=e.getLine(t);var A=s.exec(a);if(A&&(A[1]?o--:o++,!o))break}var m=t;if(m>c)return new u(c,r,m,a.length)}}.call(d.prototype)});ace.define("ace/mode/json",["require","exports","module","ace/lib/oop","ace/mode/text","ace/mode/json_highlight_rules","ace/mode/matching_brace_outdent","ace/mode/folding/cstyle","ace/worker/worker_client"],function(i,g,f){"use strict";var h=i("../lib/oop"),u=i("./text").Mode,l=i("./json_highlight_rules").JsonHighlightRules,d=i("./matching_brace_outdent").MatchingBraceOutdent,e=i("./folding/cstyle").FoldMode,a=i("../worker/worker_client").WorkerClient,t=function(){this.HighlightRules=l,this.$outdent=new d,this.$behaviour=this.$defaultBehaviour,this.foldingRules=new e};h.inherits(t,u),function(){this.lineCommentStart="//",this.blockComment={start:"/*",end:"*/"},this.getNextLineIndent=function(r,n,c){var s=this.$getIndent(n);if(r=="start"){var o=n.match(/^.*[\{\(\[]\s*$/);o&&(s+=c)}return s},this.checkOutdent=function(r,n,c){return this.$outdent.checkOutdent(n,c)},this.autoOutdent=function(r,n,c){this.$outdent.autoOutdent(n,c)},this.createWorker=function(r){var n=new a(["ace"],"ace/mode/json_worker","JsonWorker");return n.attachToDocument(r.getDocument()),n.on("annotate",function(c){r.setAnnotations(c.data)}),n.on("terminate",function(){r.clearAnnotations()}),n},this.$id="ace/mode/json"}.call(t.prototype),g.Mode=t});(function(){ace.require(["ace/mode/json"],function(i){typeof _=="object"&&typeof v=="object"&&_&&(_.exports=i)})})()});var z=p((b,k)=>{ace.define("ace/theme/solarized_light-css",["require","exports","module"],function(i,g,f){f.exports=`.ace-solarized-light .ace_gutter {
  background: #fbf1d3;
  color: #333
}

.ace-solarized-light .ace_print-margin {
  width: 1px;
  background: #e8e8e8
}

.ace-solarized-light {
  background-color: #FDF6E3;
  color: #586E75
}

.ace-solarized-light .ace_cursor {
  color: #000000
}

.ace-solarized-light .ace_marker-layer .ace_selection {
  background: rgba(7, 54, 67, 0.09)
}

.ace-solarized-light.ace_multiselect .ace_selection.ace_start {
  box-shadow: 0 0 3px 0px #FDF6E3;
}

.ace-solarized-light .ace_marker-layer .ace_step {
  background: rgb(255, 255, 0)
}

.ace-solarized-light .ace_marker-layer .ace_bracket {
  margin: -1px 0 0 -1px;
  border: 1px solid rgba(147, 161, 161, 0.50)
}

.ace-solarized-light .ace_marker-layer .ace_active-line {
  background: #EEE8D5
}

.ace-solarized-light .ace_gutter-active-line {
  background-color : #EDE5C1
}

.ace-solarized-light .ace_marker-layer .ace_selected-word {
  border: 1px solid #7f9390
}

.ace-solarized-light .ace_invisible {
  color: rgba(147, 161, 161, 0.50)
}

.ace-solarized-light .ace_keyword,
.ace-solarized-light .ace_meta,
.ace-solarized-light .ace_support.ace_class,
.ace-solarized-light .ace_support.ace_type {
  color: #859900
}

.ace-solarized-light .ace_constant.ace_character,
.ace-solarized-light .ace_constant.ace_other {
  color: #CB4B16
}

.ace-solarized-light .ace_constant.ace_language {
  color: #B58900
}

.ace-solarized-light .ace_constant.ace_numeric {
  color: #D33682
}

.ace-solarized-light .ace_fold {
  background-color: #268BD2;
  border-color: #586E75
}

.ace-solarized-light .ace_entity.ace_name.ace_function,
.ace-solarized-light .ace_entity.ace_name.ace_tag,
.ace-solarized-light .ace_support.ace_function,
.ace-solarized-light .ace_variable,
.ace-solarized-light .ace_variable.ace_language {
  color: #268BD2
}

.ace-solarized-light .ace_storage {
  color: #073642
}

.ace-solarized-light .ace_string {
  color: #2AA198
}

.ace-solarized-light .ace_string.ace_regexp {
  color: #D30102
}

.ace-solarized-light .ace_comment,
.ace-solarized-light .ace_entity.ace_other.ace_attribute-name {
  color: #93A1A1
}

.ace-solarized-light .ace_indent-guide {
  background: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAACCAYAAACZgbYnAAAAEklEQVQImWNgYGBgYHjy8NJ/AAjgA5fzQUmBAAAAAElFTkSuQmCC) right repeat-y
}

.ace-solarized-light .ace_indent-guide-active {
  background: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAACCAYAAACZgbYnAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAIGNIUk0AAHolAACAgwAA+f8AAIDpAAB1MAAA6mAAADqYAAAXb5JfxUYAAAAZSURBVHjaYvj///9/hivKyv8BAAAA//8DACLqBhbvk+/eAAAAAElFTkSuQmCC") right repeat-y;
} 
`});ace.define("ace/theme/solarized_light",["require","exports","module","ace/theme/solarized_light-css","ace/lib/dom"],function(i,g,f){g.isDark=!1,g.cssClass="ace-solarized-light",g.cssText=i("./solarized_light-css");var h=i("../lib/dom");h.importCssString(g.cssText,g.cssClass,!1)});(function(){ace.require(["ace/theme/solarized_light"],function(i){typeof k=="object"&&typeof b=="object"&&k&&(k.exports=i)})})()});export{x as a,z as b};
