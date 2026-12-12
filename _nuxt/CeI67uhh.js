//# allFunctionsCalledOnLoad
import{_ as e,a as t,b as n,c as r,d as i,f as a,g as o,i as s,l as c,n as l,p as u,r as d,t as f,u as p,v as m,x as h,y as g}from"#entry";var _={class:`holder`},v=Object.assign(f(a({__name:`Child03`,setup(e,{expose:t}){let n=g(0);function i(){n.value+=1}return t({increment:i}),(e,t)=>(u(),c(`div`,_,[t[0]||=r(`div`,{class:`title`},`Child03.vue`,-1),r(`p`,null,`Count: `+h(n.value),1)]))}}),[[`__scopeId`,`data-v-587bd36d`]]),{__name:`Child03`}),y={id:`top`,class:`lesson-page`},b={class:`page-intro`},x={class:`lesson-content`},S={class:`child-preview`},C=f(a({__name:`03-exposing-childs-values-to-the-parent`,setup(a){let{t:f}=l(),g=e(`child03`);function _(){g.value?.increment()}return d(()=>({title:f(`pages.exposing.title`),meta:[{name:`description`,content:f(`pages.exposing.description`)}]})),(e,a)=>{let l=o(`i18n-t`);return u(),c(`article`,y,[t(s,{class:`back-link`,to:`/`},{default:m(()=>[p(`← `+h(n(f)(`pages.backHome`)),1)]),_:1}),r(`header`,b,[r(`h1`,null,h(n(f)(`pages.exposing.title`)),1),i(l,{keypath:`pages.exposing.description`,tag:`p`,class:`page-description`},{code:m(()=>[...a[0]||=[r(`code`,{class:`inline-code`},`defineExpose`,-1)]]),_:1})]),r(`section`,x,[r(`h2`,null,h(n(f)(`pages.exposing.exampleTitle`)),1),a[1]||=r(`div`,{class:`lesson-example`},[r(`pre`,null,[r(`code`,null,`<!-- Parent.vue -->
<template>
  <button @click="incrementChild">Increment child</button>
  <Child03 ref="child03" />
</template>

<script setup lang="ts">
import { useTemplateRef } from "vue";
import Child03 from "./Child03.vue";

const child03 = useTemplateRef<InstanceType<typeof Child03>>("child03");

function incrementChild() {
  child03.value?.increment();
}
<\/script>

<!-- Child03.vue -->
<template>
  <p>Count: {{ count }}</p>
</template>

<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);

function increment() {
  count.value += 1;
}

defineExpose({ increment });
<\/script>`)])],-1)]),r(`section`,S,[r(`button`,{type:`button`,onClick:_},h(n(f)(`pages.exposing.incrementButton`)),1),i(v,{ref_key:`child03`,ref:g},null,512)])])}}}),[[`__scopeId`,`data-v-8ec56163`]]);export{C as default};