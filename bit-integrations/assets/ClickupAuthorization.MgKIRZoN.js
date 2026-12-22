import{_ as t,j as s}from"./main.2.11.5.js";import{A as l}from"./AddNewConnection.CFsJocwY.js";import{t as m}from"./TutorialLink.spCCdfhl.js";import{A as u}from"./Authorization.Bbw5QwLF.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.7SVMaYl0.js";import"./Note.tSVobCYY.js";import"./SnackMsg.C3_yQe4H.js";import"./ConfirmModal.DOoIM-pM.js";import"./oauthHelper.Bv4SGWiR.js";import"./BackIcn.CBHiEar2.js";import"./Integrations.DKPET1vE.js";import"./Table.CpS-UdJB.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.ByeRtn2Q.js";function P({clickupConf:o,setClickupConf:r,step:e,setStep:p,isInfo:n}){var i;const a=`
    <h4>${t("To get the ClickUp API key","bit-integrations")}</h4>
    <ul>
      <li>${t("Visit","bit-integrations")} <a href="https://app.clickup.com/settings/apps" target="_blank" rel="noreferrer">${t("ClickUp Apps","bit-integrations")}</a> ${t("to get your credentials.","bit-integrations")}</li>
      <li>${t("Open your personal Settings in ClickUp.","bit-integrations")}</li>
      <li>${t("Go to Apps in the left sidebar.","bit-integrations")}</li>
      <li>${t("Generate your API token and copy it.","bit-integrations")}</li>
    </ul>`;return s.jsx(u,{config:o,setConfig:r,step:e,setStep:p,isInfo:n,tutorialTitle:"ClickUp",tutorialLinks:((i=m)==null?void 0:i.clickup)||{},authDetails:{authType:l.API_KEY,apiEndpoint:"https://api.clickup.com/api/v2/user",method:"GET",key:"Authorization",addTo:"header"},noteDetails:{note:a}})}export{P as default};
