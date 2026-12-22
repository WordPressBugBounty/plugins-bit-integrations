import{_ as t,j as l}from"./main.2.11.5.js";import{A as m}from"./AddNewConnection.CFsJocwY.js";import{t as p}from"./TutorialLink.spCCdfhl.js";import{A as g}from"./Authorization.Bbw5QwLF.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.7SVMaYl0.js";import"./Note.tSVobCYY.js";import"./SnackMsg.C3_yQe4H.js";import"./ConfirmModal.DOoIM-pM.js";import"./oauthHelper.Bv4SGWiR.js";import"./BackIcn.CBHiEar2.js";import"./Integrations.DKPET1vE.js";import"./Table.CpS-UdJB.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.ByeRtn2Q.js";function T({insightlyConf:r,setInsightlyConf:e,step:o,setStep:s,isInfo:n}){var i;const a=`
    <h4>${t("Get Insightly API credentials","bit-integrations")}</h4>
    <ul>
      <li>${t("Visit","bit-integrations")} <a href="https://crm.insightly.com/Users/UserSettings" target="_blank" rel="noreferrer">${t("Insightly User Settings","bit-integrations")}</a> ${t("to get your credentials.","bit-integrations")}</li>
      <li>${t("Open your Insightly account settings.","bit-integrations")}</li>
      <li>${t("Copy your API key and account host (without https://api.).","bit-integrations")}</li>
      <li>${t("Use API key in Username field, leave password empty, then authorize.","bit-integrations")}</li>
    </ul>
    <small class="d-blk mt-3">
      ${t("Example host:","bit-integrations")} <b>name.insightly.com</b>
    </small>
  `;return l.jsx(g,{config:r,setConfig:e,step:o,setStep:s,isInfo:n,tutorialTitle:"Insightly",tutorialLinks:((i=p)==null?void 0:i.insightly)||{},authDetails:{authType:m.BASIC_AUTH,apiEndpoint:"https://api.{api_url}/v3.1/Users",method:"GET",allowEmptyPassword:!0,extraFields:[{name:"api_url",label:t("API URL","bit-integrations"),required:!0,placeholder:t("name.insightly.com","bit-integrations")}]},noteDetails:{note:a}})}export{T as default};
