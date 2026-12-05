import{_ as t,j as p}from"./main.2.11.3.js";import{A as m}from"./AddNewConnection.D35AYo7S.js";import{t as l}from"./TutorialLink.atSNv4Jz.js";import{A as d}from"./Authorization.D2ZQnfGa.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.Cl09bAnj.js";import"./Note.DCcgeMAv.js";import"./SnackMsg.BDiUTalL.js";import"./ConfirmModal.7lUt-Rgl.js";import"./oauthHelper.CJcUVO6J.js";import"./BackIcn.DlV9GUug.js";import"./Integrations.J8kHJbS4.js";import"./Table.SMhLZ7Q3.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.ztlGoH54.js";function $({flodeskConf:o,setFlodeskConf:e,step:s,setstep:r,isInfo:a}){var i;const n=`
  <small class="d-blk mt-5">
    ${t("Generate an API key in Flodesk:","bit-integrations")}
    <b>${t("Account &gt; Integrations &gt; Flodesk API","bit-integrations")}</b>.
    ${t("Copy the API key and paste it in the username field.","bit-integrations")}
  </small>
  <p><b>${t("API access requires a paid Flodesk plan.","bit-integrations")}</b></p>
  `;return p.jsx(d,{config:o,setConfig:e,step:s,setStep:r,isInfo:a,tutorialTitle:"Flodesk",tutorialLinks:((i=l)==null?void 0:i.flodesk)||{},authDetails:{authType:m.BASIC_AUTH,apiEndpoint:"https://api.flodesk.com/v1/segments",method:"GET",allowEmptyPassword:!0},noteDetails:{note:n}})}export{$ as default};
