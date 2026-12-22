import{j as s,_ as t}from"./main.2.11.5.js";import{A as p}from"./AddNewConnection.CFsJocwY.js";import{t as l}from"./TutorialLink.spCCdfhl.js";import{A as m}from"./Authorization.Bbw5QwLF.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.7SVMaYl0.js";import"./Note.tSVobCYY.js";import"./SnackMsg.C3_yQe4H.js";import"./ConfirmModal.DOoIM-pM.js";import"./oauthHelper.Bv4SGWiR.js";import"./BackIcn.CBHiEar2.js";import"./Integrations.DKPET1vE.js";import"./Table.CpS-UdJB.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.ByeRtn2Q.js";const h="https://app.maileroo.com",c=`
    <h4>${t("Steps to get your Maileroo Account API key:","bit-integrations")}</h4>
    <ul>
      <li>${t("Open the","bit-integrations")} <a href=${h} target="_blank" rel="noreferrer">${t("Maileroo dashboard","bit-integrations")}</a>.</li>
      <li>${t("Create an <b>Account API key</b>. Give the key the scopes of the actions that you use.","bit-integrations")}</li>
      <li>${t("Copy the key and paste it into the <b>Bearer Token</b> field, then click <b>Authorize</b>.","bit-integrations")}</li>
    </ul>
    <p>${t("A domain sending key does not work here. Email actions get the sending key of the selected domain.","bit-integrations")}</p>
  `;function C({mailerooConf:i,setMailerooConf:e,step:r,setstep:a,isInfo:n}){var o;return s.jsx(m,{config:i,setConfig:e,step:r,setStep:a,isInfo:n,tutorialTitle:"Maileroo",tutorialLinks:((o=l)==null?void 0:o.maileroo)||{},authDetails:{authType:p.BEARER_TOKEN,apiEndpoint:"https://api.maileroo.com/v1/account",method:"GET",headers:{Accept:"application/json"}},noteDetails:{note:c}})}export{C as default};
