//# allFunctionsCalledOnLoad
import{a as e,b as t,c as n,d as r,f as i,i as a,l as o,n as s,p as c,r as l,t as u,u as d,v as f,x as p}from"#entry";var m={class:`holder`},h=Object.assign(u(i({__name:`Child02`,props:{name:{default:`Guest`}},setup(e){let t=e;return(e,r)=>(c(),o(`div`,m,[r[0]||=n(`div`,{class:`title`},`Child02.vue`,-1),n(`p`,null,`Hi, my name is `+p(t.name),1)]))}}),[[`__scopeId`,`data-v-dcd528e0`]]),{__name:`Child02`}),g={id:`top`,class:`lesson-page`},_={class:`page-intro`},v={class:`page-description`},y={class:`lesson-content`},b={class:`child-preview`},x=i({__name:`02-sending-props-from-parent-to-child`,setup(i){let{t:u}=s();return l(()=>({title:u(`pages.components.title`),meta:[{name:`description`,content:u(`pages.components.description`)}]})),(i,s)=>(c(),o(`article`,g,[e(a,{class:`back-link`,to:`/`},{default:f(()=>[d(`← `+p(t(u)(`pages.backHome`)),1)]),_:1}),n(`header`,_,[n(`h1`,null,p(t(u)(`pages.components.title`)),1),n(`p`,v,p(t(u)(`pages.components.description`)),1)]),n(`section`,y,[s[0]||=n(`div`,{class:`lesson-example`},[n(`pre`,null,[n(`code`,null,`<!-- Parent.vue -->
<template>
  <Child02 :name="myName" />
</template>

<script setup>
import { ref } from 'vue';

const myName = ref('Ada');
<\/script>

<!-- Child02.vue -->
<template>
  <div>Hi, my name is {{ props.name }}</div>
</template>

<script setup>
const props = defineProps({
  name: String,
});
<\/script>`)])],-1),n(`p`,null,p(t(u)(`pages.components.withDefaultsDescription`)),1),s[1]||=n(`div`,{class:`lesson-example`},[n(`pre`,null,[n(`code`,null,`const props = withDefaults(
  defineProps<{
    name?: string;
  }>(),
  {
    name: "Guest",
  },
);`)])],-1),n(`h2`,null,p(t(u)(`pages.components.examplesTitle`)),1)]),n(`section`,b,[n(`p`,null,p(t(u)(`pages.components.previewDescription`)),1),r(h,{name:`A`}),n(`p`,null,p(t(u)(`pages.components.previewBDescription`)),1),r(h,{name:`B`}),n(`p`,null,p(t(u)(`pages.components.previewDefaultDescription`)),1),r(h)])]))}});export{x as default};