import{j as s,_ as t}from"./main.2.11.4.js";import{A as p}from"./AddNewConnection.B-Mwgc0F.js";import{t as l}from"./TutorialLink.D8y0XS4F.js";import{A as m}from"./Authorization.BV-DGgND.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.C9G1v9iI.js";import"./Note.B6ILae-G.js";import"./SnackMsg.OauAubmf.js";import"./ConfirmModal.Bz4KtYgl.js";import"./oauthHelper.BYmObZwk.js";import"./BackIcn.BEju_mhR.js";import"./Integrations.DrHsX4dn.js";import"./Table.DP6gyupl.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.Co6H66xM.js";const h="https://app.maileroo.com",c=`
    <h4>${t("Steps to get your Maileroo Account API key:","bit-integrations")}</h4>
    <ul>
      <li>${t("Open the","bit-integrations")} <a href=${h} target="_blank" rel="noreferrer">${t("Maileroo dashboard","bit-integrations")}</a>.</li>
      <li>${t("Create an <b>Account API key</b>. Give the key the scopes of the actions that you use.","bit-integrations")}</li>
      <li>${t("Copy the key and paste it into the <b>Bearer Token</b> field, then click <b>Authorize</b>.","bit-integrations")}</li>
    </ul>
    <p>${t("A domain sending key does not work here. Email actions get the sending key of the selected domain.","bit-integrations")}</p>
  `;function C({mailerooConf:i,setMailerooConf:e,step:r,setstep:a,isInfo:n}){var o;return s.jsx(m,{config:i,setConfig:e,step:r,setStep:a,isInfo:n,tutorialTitle:"Maileroo",tutorialLinks:((o=l)==null?void 0:o.maileroo)||{},authDetails:{authType:p.BEARER_TOKEN,apiEndpoint:"https://api.maileroo.com/v1/account",method:"GET",headers:{Accept:"application/json"}},noteDetails:{note:c}})}export{C as default};
