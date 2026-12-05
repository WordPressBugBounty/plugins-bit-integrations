import{j as a,_ as t}from"./main.2.11.3.js";import{A as l}from"./AddNewConnection.D35AYo7S.js";import{t as p}from"./TutorialLink.atSNv4Jz.js";import{A as m}from"./Authorization.D2ZQnfGa.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.Cl09bAnj.js";import"./Note.DCcgeMAv.js";import"./SnackMsg.BDiUTalL.js";import"./ConfirmModal.7lUt-Rgl.js";import"./oauthHelper.CJcUVO6J.js";import"./BackIcn.DlV9GUug.js";import"./Integrations.J8kHJbS4.js";import"./Table.SMhLZ7Q3.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.ztlGoH54.js";function x({lineConf:o,setLineConf:e,step:n,setstep:r,isInfo:s}){var i;return a.jsx(m,{config:o,setConfig:e,step:n,setStep:r,isInfo:s,tutorialTitle:"Line",tutorialLinks:((i=p)==null?void 0:i.line)||{},authDetails:{authType:l.BEARER_TOKEN,apiEndpoint:"https://api.line.me/v2/bot/info",method:"GET"},noteDetails:{note:u}})}const u=`<h2>${t("To get your Line access token:","bit-integrations")}</h2>
     <ul>
         <li>${t('Log in to the <a href="https://developers.line.biz/console/" target="_blank">Line Developers Console</a>.',"bit-integrations")}</li>
         <li>${t("Go to your provider and select the channel you want to use.","bit-integrations")}</li>
         <li>${t('Navigate to the "Messaging API" tab.',"bit-integrations")}</li>
         <li>${t('Scroll down to the "Channel access token (long-lived)" section.',"bit-integrations")}</li>
         <li>${t('Click the "issue" button to generate a new token.',"bit-integrations")}</li>
         <li>${t("Copy the generated token — this is your Line access token.","bit-integrations")}</li>
     </ul>`;export{x as default};
