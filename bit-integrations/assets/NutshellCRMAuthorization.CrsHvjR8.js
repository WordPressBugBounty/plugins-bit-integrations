import{_ as t,j as l}from"./main.2.11.4.js";import{A as p}from"./AddNewConnection.B-Mwgc0F.js";import{t as m}from"./TutorialLink.D8y0XS4F.js";import{A as u}from"./Authorization.BV-DGgND.js";import"./react-router.Cjqp88X1.js";import"./react-vendor.Ba5WlruO.js";import"./connectionApi.C9G1v9iI.js";import"./Note.B6ILae-G.js";import"./SnackMsg.OauAubmf.js";import"./ConfirmModal.Bz4KtYgl.js";import"./oauthHelper.BYmObZwk.js";import"./BackIcn.BEju_mhR.js";import"./Integrations.DrHsX4dn.js";import"./Table.DP6gyupl.js";import"./index.Jn2EQPjM.js";import"./InfoIcn.Co6H66xM.js";function j({nutshellCRMConf:o,setNutshellCRMConf:e,step:r,setStep:s,isInfo:n}){var i;const a=`
    <h4>${t("Get API Token","bit-integrations")}</h4>
    <ul>
      <li>${t("Visit","bit-integrations")} <a href="https://app.nutshell.com/setup/api-key" target="_blank" rel="noreferrer">${t("Nutshell API Key","bit-integrations")}</a> ${t("to get your credentials.","bit-integrations")}</li>
      <li>${t("Go to your Nutshell CRM's user dashboard","bit-integrations")}</li>
      <li>${t('Then select "Settings"',"bit-integrations")}</li>
      <li>${t('Then go to "API Keys → Add API Key"',"bit-integrations")}</li>
      <li>${t("Use User Name as Username and API Token as Password in this form.","bit-integrations")}</li>
    </ul>`;return l.jsx(u,{config:o,setConfig:e,step:r,setStep:s,isInfo:n,tutorialTitle:"Nutshell CRM",tutorialLinks:((i=m)==null?void 0:i.nutshellCRM)||{},authDetails:{authType:p.BASIC_AUTH,apiEndpoint:"https://app.nutshell.com/api/v1/json",method:"POST",headers:{"Content-type":"application/json"},payload:'{"method":"getUser","id":"randomstring"}'},noteDetails:{note:a}})}export{j as default};
