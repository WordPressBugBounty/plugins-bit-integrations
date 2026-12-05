import{j as s,_ as t}from"./main.2.11.3.js";import{A as p}from"./AddNewConnection.D35AYo7S.js";import{t as l}from"./TutorialLink.atSNv4Jz.js";import{A as m}from"./Authorization.D2ZQnfGa.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.Cl09bAnj.js";import"./Note.DCcgeMAv.js";import"./SnackMsg.BDiUTalL.js";import"./ConfirmModal.7lUt-Rgl.js";import"./oauthHelper.CJcUVO6J.js";import"./BackIcn.DlV9GUug.js";import"./Integrations.J8kHJbS4.js";import"./Table.SMhLZ7Q3.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.ztlGoH54.js";const h="https://app.maileroo.com",c=`
    <h4>${t("Steps to get your Maileroo Account API key:","bit-integrations")}</h4>
    <ul>
      <li>${t("Open the","bit-integrations")} <a href=${h} target="_blank" rel="noreferrer">${t("Maileroo dashboard","bit-integrations")}</a>.</li>
      <li>${t("Create an <b>Account API key</b>. Give the key the scopes of the actions that you use.","bit-integrations")}</li>
      <li>${t("Copy the key and paste it into the <b>Bearer Token</b> field, then click <b>Authorize</b>.","bit-integrations")}</li>
    </ul>
    <p>${t("A domain sending key does not work here. Email actions get the sending key of the selected domain.","bit-integrations")}</p>
  `;function C({mailerooConf:i,setMailerooConf:e,step:r,setstep:a,isInfo:n}){var o;return s.jsx(m,{config:i,setConfig:e,step:r,setStep:a,isInfo:n,tutorialTitle:"Maileroo",tutorialLinks:((o=l)==null?void 0:o.maileroo)||{},authDetails:{authType:p.BEARER_TOKEN,apiEndpoint:"https://api.maileroo.com/v1/account",method:"GET",headers:{Accept:"application/json"}},noteDetails:{note:c}})}export{C as default};
